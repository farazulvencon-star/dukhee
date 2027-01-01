import type { RowDataPacket } from "mysql2";
import { db } from "./db";
import type { Lang } from "./i18n";

/*
 * ওষুধের দোকান — শুধু published ওষুধ দেখানো হয়। সব SQL parameterized। ওষুধ যোগ/বদল হবে অ্যাডমিন প্যানেল থেকে।
 */
export type MedicineCard = {
  id: number; slug: string; name: string; generic: string; company: string; form: string; strength: string | null;
  pack: string; category: string; price: number; mrp: number | null; rx: boolean; inStock: boolean; hasPhoto: boolean;
};
export type MedicineFull = MedicineCard & { description: string | null; usage: string | null; warnings: string | null };

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);
const like = (s: string) => `%${s.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
const pick = (lang: Lang, bn: unknown, en: unknown) => (lang === "bn" && bn ? String(bn) : en == null ? null : String(en));

const COLS = `id, slug, name, name_bn, generic, generic_bn, company, form, strength, pack, pack_en, category, price, mrp, rx_required, in_stock, (photo IS NOT NULL) AS has_photo`;

function toCard(lang: Lang, r: RowDataPacket): MedicineCard {
  return {
    id: Number(r.id), slug: String(r.slug), name: pick(lang, r.name_bn, r.name)!, generic: pick(lang, r.generic_bn, r.generic)!, company: String(r.company),
    form: String(r.form), strength: r.strength ?? null, pack: (lang === "en" && r.pack_en ? r.pack_en : r.pack) as string, category: String(r.category),
    price: Number(r.price), mrp: r.mrp == null ? null : Number(r.mrp), rx: Boolean(r.rx_required), inStock: Boolean(r.in_stock), hasPhoto: Boolean(r.has_photo),
  };
}

export const MED_PER = 24;

export async function listMedicines(lang: Lang, opts: { q?: string; category?: string | null; page?: number }):
  Promise<{ ok: true; items: MedicineCard[]; total: number; counts: Record<string, number> } | { ok: false }> {
  if (!dbReady()) return { ok: false };
  const where = ["published = 1"];
  const params: unknown[] = [];
  const q = (opts.q ?? "").trim().slice(0, 80);
  if (q) { const p = like(q); where.push("(name LIKE ? OR name_bn LIKE ? OR generic LIKE ? OR generic_bn LIKE ? OR company LIKE ?)"); params.push(p, p, p, p, p); }
  const base = [...where]; const baseParams = [...params];
  if (opts.category) { where.push("category = ?"); params.push(opts.category); }
  const page = Math.max(1, Math.floor(opts.page ?? 1));
  try {
    const [rows] = await db.query<RowDataPacket[]>(`SELECT ${COLS} FROM medicines WHERE ${where.join(" AND ")} ORDER BY in_stock DESC, name ASC LIMIT ? OFFSET ?`, [...params, MED_PER, (page - 1) * MED_PER]);
    const [cnt] = await db.query<RowDataPacket[]>(`SELECT COUNT(*) AS c FROM medicines WHERE ${where.join(" AND ")}`, params);
    const [cats] = await db.query<RowDataPacket[]>(`SELECT category, COUNT(*) AS c FROM medicines WHERE ${base.join(" AND ")} GROUP BY category`, baseParams);
    return { ok: true, items: rows.map((r) => toCard(lang, r)), total: Number(cnt[0]?.c ?? 0), counts: Object.fromEntries(cats.map((c) => [String(c.category), Number(c.c)])) };
  } catch (e) {
    console.error("[medicines] list failed:", (e as { code?: string }).code ?? (e as Error).message);
    return { ok: false };
  }
}

export async function getMedicine(lang: Lang, slug: string): Promise<MedicineFull | null> {
  if (!dbReady() || !/^[a-z0-9-]{1,120}$/.test(slug)) return null;
  try {
    const [rows] = await db.query<RowDataPacket[]>(`SELECT ${COLS}, description, description_bn, usage_info, usage_info_bn, warnings, warnings_bn FROM medicines WHERE slug = ? AND published = 1`, [slug]);
    const r = rows[0];
    if (!r) return null;
    return { ...toCard(lang, r), description: pick(lang, r.description_bn, r.description), usage: pick(lang, r.usage_info_bn, r.usage_info), warnings: pick(lang, r.warnings_bn, r.warnings) };
  } catch {
    return null;
  }
}

/** একই বিভাগের আরো কয়েকটা (বিস্তারিত পাতার নিচে) */
export async function relatedMedicines(lang: Lang, m: MedicineCard, limit = 4): Promise<MedicineCard[]> {
  if (!dbReady()) return [];
  try {
    const [rows] = await db.query<RowDataPacket[]>(`SELECT ${COLS} FROM medicines WHERE published = 1 AND id <> ? AND (generic = ? OR category = ?) ORDER BY (generic = ?) DESC, in_stock DESC, name LIMIT ?`, [m.id, m.generic, m.category, m.generic, limit]);
    return rows.map((r) => toCard(lang, r));
  } catch {
    return [];
  }
}

/** কার্টের ওষুধগুলোর এখনকার তথ্য (id দিয়ে) */
export async function medicinesByIds(lang: Lang, ids: number[]): Promise<MedicineCard[]> {
  const clean = [...new Set(ids.filter((i) => Number.isInteger(i) && i > 0))].slice(0, 50);
  if (!dbReady() || clean.length === 0) return [];
  const [rows] = await db.query<RowDataPacket[]>(`SELECT ${COLS} FROM medicines WHERE published = 1 AND id IN (${clean.map(() => "?").join(",")})`, clean);
  return rows.map((r) => toCard(lang, r));
}
