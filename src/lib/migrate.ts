import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import mysql from "mysql2/promise";

/**
 * স্বয়ংক্রিয় ডাটাবেস মাইগ্রেশন।
 * - database/migrations/*.sql ফাইলগুলো নামের ক্রমে (001_, 002_ ...) একবার করে চলে।
 * - কোনটা চলেছে তা `schema_migrations` টেবিলে লেখা থাকে; একই ফাইল দুবার চলে না।
 * - DROP / TRUNCATE / DELETE থাকলে ফাইল চলবেই না (ডাটা মোছা নিষেধ)।
 * - একসাথে দুটি সার্ভার চালু হলেও GET_LOCK দিয়ে একটিই মাইগ্রেশন চালায়।
 */

export type MigrationStatus = {
  ok: boolean;
  applied: string[]; // এই চালুতে নতুন যেগুলো চলেছে
  total: number; // মোট কতগুলো চলা আছে
  error?: string; // শুধু ফাইলের নাম/কোড, কোনো সিক্রেট নয়
  finishedAt?: string;
};

const g = globalThis as unknown as { migrationStatus?: MigrationStatus };
export const getMigrationStatus = () => g.migrationStatus;

const DIR = path.join(process.cwd(), "database", "migrations");
const FORBIDDEN = /\b(DROP|TRUNCATE|DELETE\s+FROM|RENAME\s+TABLE)\b/i;

function stripComments(sql: string) {
  return sql
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/^\s*(--|#).*$/gm, " ");
}

export function checkSafe(sql: string): string | null {
  const m = stripComments(sql).match(FORBIDDEN);
  return m ? m[0].toUpperCase() : null;
}

export async function runMigrations(): Promise<MigrationStatus> {
  const status: MigrationStatus = { ok: false, applied: [], total: 0 };
  g.migrationStatus = status;

  if (!process.env.DB_NAME || !process.env.DB_USER) {
    status.error = "DB env ভ্যারিয়েবল সেট করা নেই";
    console.warn("[migrate] বাদ দেওয়া হলো:", status.error);
    return status;
  }

  let files: string[];
  try {
    files = (await readdir(DIR)).filter((f) => /^\d{3,}_[\w-]+\.sql$/.test(f)).sort();
  } catch {
    status.error = "database/migrations ফোল্ডার পাওয়া যায়নি";
    console.warn("[migrate]", status.error);
    return status;
  }

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    charset: "utf8mb4",
    multipleStatements: true, // শুধু এই মাইগ্রেশন কানেকশনে
    connectTimeout: 15000,
  });

  try {
    const [lockRows] = await conn.query("SELECT GET_LOCK('dukhee_migrate', 60) AS l");
    if (Number((lockRows as { l: number }[])[0]?.l) !== 1) throw new Error("মাইগ্রেশন লক পাওয়া যায়নি");

    await conn.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
      filename VARCHAR(190) PRIMARY KEY,
      checksum CHAR(64) NOT NULL,
      applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);

    const [rows] = await conn.query("SELECT filename, checksum FROM schema_migrations");
    const done = new Map((rows as { filename: string; checksum: string }[]).map((r) => [r.filename, r.checksum]));

    for (const file of files) {
      const sql = await readFile(path.join(DIR, file), "utf8");
      const sum = createHash("sha256").update(sql).digest("hex");

      if (done.has(file)) {
        if (done.get(file) !== sum) console.warn(`[migrate] সতর্কতা: ${file} চলার পরে বদলানো হয়েছে — আবার চালানো হবে না। নতুন ফাইল বানাও।`);
        continue;
      }
      const bad = checkSafe(sql);
      if (bad) throw new Error(`${file}: নিষিদ্ধ কমান্ড "${bad}"`);

      console.log(`[migrate] চলছে: ${file}`);
      try {
        await conn.query(sql);
      } catch (e) {
        throw new Error(`${file}: ${(e as { code?: string }).code ?? ""} ${(e as Error).message}`.slice(0, 300));
      }
      await conn.query("INSERT INTO schema_migrations (filename, checksum) VALUES (?, ?)", [file, sum]);
      status.applied.push(file);
    }

    const [cnt] = await conn.query("SELECT COUNT(*) AS c FROM schema_migrations");
    status.total = Number((cnt as { c: number }[])[0]?.c ?? 0);
    status.ok = true;
    console.log(`[migrate] সম্পন্ন। নতুন: ${status.applied.length}, মোট: ${status.total}`);
  } catch (e) {
    status.error = (e as Error).message;
    console.error("[migrate] ব্যর্থ:", status.error);
  } finally {
    status.finishedAt = new Date().toISOString();
    await conn.query("SELECT RELEASE_LOCK('dukhee_migrate')").catch(() => {});
    await conn.end().catch(() => {});
  }
  return status;
}
