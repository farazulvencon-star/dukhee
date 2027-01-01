import type { RowDataPacket } from "mysql2";
import { db } from "./db";
import type { Lang } from "./i18n";

/*
 * মেডিকেল ক্যাম্প — শুধু published/cancelled দেখানো হয় (draft নয়)। সময় বাংলাদেশের সময়ে রাখা, স্ট্রিং হিসেবে পড়া হয়
 * (DATE_FORMAT), যাতে সার্ভারের টাইমজোনে গোলমাল না হয়। "এখন" = ঢাকার এখনকার সময়।
 */
export type Camp = {
  id: number; slug: string; title: string; type: string; district: string; area: string | null; venue: string; address: string | null;
  lat: number | null; lng: number | null; start: string; end: string; organizer: string | null; cancelled: boolean;
};
export type CampFull = Camp & { services: string[]; doctors: string[]; bring: string[]; description: string | null; result: string | null };

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);
const pick = (lang: Lang, bn: unknown, en: unknown) => (lang === "en" && en ? String(en) : bn == null ? null : String(bn));
const lines = (s: string | null) => (s ? s.split(/\r?\n/).map((x) => x.trim()).filter(Boolean) : []);

/** ঢাকার এখনকার সময় "YYYY-MM-DD HH:MM:SS" */
export function dhakaNow(): string {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}:${p.second}`;
}

const COLS = `id, slug, title, title_en, camp_type, district, area, venue, venue_en, address, lat, lng, organizer, organizer_en, status,
  DATE_FORMAT(starts_at, '%Y-%m-%d %H:%i') AS s, DATE_FORMAT(ends_at, '%Y-%m-%d %H:%i') AS e`;

function toCamp(lang: Lang, r: RowDataPacket): Camp {
  return {
    id: Number(r.id), slug: String(r.slug), title: pick(lang, r.title, r.title_en)!, type: String(r.camp_type), district: String(r.district), area: r.area ?? null,
    venue: pick(lang, r.venue, r.venue_en)!, address: r.address ?? null, lat: r.lat == null ? null : Number(r.lat), lng: r.lng == null ? null : Number(r.lng),
    start: String(r.s), end: String(r.e), organizer: pick(lang, r.organizer, r.organizer_en), cancelled: r.status === "cancelled",
  };
}

export async function listCamps(lang: Lang, district: string | null): Promise<{ ok: true; upcoming: Camp[]; past: Camp[]; districts: string[] } | { ok: false }> {
  if (!dbReady()) return { ok: false };
  const now = dhakaNow();
  const w = ["status IN ('published','cancelled')"]; const p: unknown[] = [];
  if (district) { w.push("district = ?"); p.push(district); }
  try {
    const [up] = await db.query<RowDataPacket[]>(`SELECT ${COLS} FROM medical_camps WHERE ${w.join(" AND ")} AND ends_at >= ? ORDER BY starts_at ASC LIMIT 60`, [...p, now]);
    const [past] = await db.query<RowDataPacket[]>(`SELECT ${COLS} FROM medical_camps WHERE ${w.join(" AND ")} AND status = 'published' AND ends_at < ? ORDER BY starts_at DESC LIMIT 12`, [...p, now]);
    const [ds] = await db.query<RowDataPacket[]>("SELECT DISTINCT district FROM medical_camps WHERE status IN ('published','cancelled') ORDER BY district");
    return { ok: true, upcoming: up.map((r) => toCamp(lang, r)), past: past.map((r) => toCamp(lang, r)), districts: ds.map((d) => String(d.district)) };
  } catch (e) {
    console.error("[camps] list failed:", (e as { code?: string }).code ?? (e as Error).message);
    return { ok: false };
  }
}

export async function getCamp(lang: Lang, slug: string): Promise<CampFull | null> {
  if (!dbReady() || !/^[a-z0-9-]{1,120}$/.test(slug)) return null;
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT ${COLS}, services, services_en, doctors, doctors_en, bring, bring_en, description, description_en, result_note, result_note_en
       FROM medical_camps WHERE slug = ? AND status IN ('published','cancelled')`, [slug]);
    const r = rows[0];
    if (!r) return null;
    return {
      ...toCamp(lang, r), services: lines(pick(lang, r.services, r.services_en)), doctors: lines(pick(lang, r.doctors, r.doctors_en)), bring: lines(pick(lang, r.bring, r.bring_en)),
      description: pick(lang, r.description, r.description_en), result: pick(lang, r.result_note, r.result_note_en),
    };
  } catch {
    return null;
  }
}

/** ক্যাম্পের অবস্থা — ঢাকার সময়ের সাথে তুলনা */
export function campState(c: Camp, now = dhakaNow()): "cancelled" | "live" | "upcoming" | "done" {
  if (c.cancelled) return "cancelled";
  const n = now.slice(0, 16);
  if (c.end < n) return "done";
  if (c.start <= n) return "live";
  return "upcoming";
}
