import type { RowDataPacket } from "mysql2";
import { db } from "./db";
import { matchSpecialties, type Specialty } from "./specialties";

/*
 * হাসপাতাল, ডায়াগনস্টিক সেন্টার ও ক্লিনিক — পাবলিক পাতার জন্য শুধু পড়ার কুয়েরি।
 * শুধু published = 1; রেটিং শুধু অ্যাডমিন-অনুমোদিত রিভিউ থেকে। সব SQL parameterized।
 * হাসপাতালের ফোন নম্বর কখনো SELECT করা হয় না — রোগী দূঃখি টিমের মাধ্যমে যোগাযোগ করেন।
 */

export * from "./services";
import { matchServices, parseServices, type HospitalType, type Service } from "./services";

export type HospitalCardData = {
  id: number;
  name: string;
  name_bn: string | null;
  type: HospitalType;
  district: string;
  area: string | null;
  address: string | null;
  photo: string | null;
  verified: boolean;
  emergency_24h: boolean;
  beds: number | null;
  services: string[];
  doctors: number;
  rating: number | null;
  reviews: number;
};

export type Price = { item: string; item_bn: string | null; price: number; note: string | null };
export type HospitalFull = HospitalCardData & { about: string | null; about_bn: string | null; open_hours: string | null; prices: Price[] };

export type HospitalSearchInput = {
  q?: string;
  district?: string | null;
  near?: string | null;
  type?: HospitalType | null;
  emergency?: boolean;
  sort?: "best" | "rating";
};

export type HospitalSearchResult =
  | { ok: true; hospitals: HospitalCardData[]; services: Service[]; specialties: Specialty[]; totalPublished: number }
  | { ok: false; services: Service[]; specialties: Specialty[] };

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);
const like = (s: string) => `%${s.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;

const SELECT = `
  SELECT h.id, h.name, h.name_bn, h.type, h.district, h.area, h.address, h.photo, h.verified, h.emergency_24h, h.beds, h.services,
         r.avg_rating AS rating, COALESCE(r.cnt, 0) AS reviews, COALESCE(dc.cnt, 0) AS doctors
  FROM hospitals h
  LEFT JOIN (
    SELECT hospital_id, AVG(rating) AS avg_rating, COUNT(*) AS cnt
    FROM reviews WHERE status = 'approved' AND hospital_id IS NOT NULL GROUP BY hospital_id
  ) r ON r.hospital_id = h.id
  LEFT JOIN (
    SELECT hospital_id, COUNT(*) AS cnt FROM doctors WHERE published = 1 AND hospital_id IS NOT NULL GROUP BY hospital_id
  ) dc ON dc.hospital_id = h.id`;

function toCard(r: RowDataPacket): HospitalCardData {
  return {
    id: Number(r.id),
    name: r.name,
    name_bn: r.name_bn ?? null,
    type: r.type,
    district: r.district,
    area: r.area ?? null,
    address: r.address ?? null,
    photo: r.photo ?? null,
    verified: Boolean(r.verified),
    emergency_24h: Boolean(r.emergency_24h),
    beds: r.beds == null ? null : Number(r.beds),
    services: parseServices(r.services),
    doctors: Number(r.doctors ?? 0),
    rating: r.rating == null ? null : Number(r.rating),
    reviews: Number(r.reviews ?? 0),
  };
}

/*
 * স্মার্ট সার্চ: নাম/এলাকা/ঠিকানা, সেবা ("আলট্রা" → ultrasound), খরচের তালিকার টেস্টের নাম,
 * আর রোগের কথা ("বুকে ব্যথা") → যে হাসপাতালে সেই বিভাগের ডাক্তার বসেন।
 */
export async function searchHospitals(input: HospitalSearchInput): Promise<HospitalSearchResult> {
  const q = (input.q ?? "").trim().slice(0, 100);
  const services = q ? matchServices(q).map((m) => m.s) : [];
  const specialties = q ? matchSpecialties(q) : [];
  if (!dbReady()) return { ok: false, services, specialties };

  const where: string[] = ["h.published = 1"];
  const params: unknown[] = [];
  if (q) {
    const p = like(q);
    const text = ["h.name LIKE ?", "h.name_bn LIKE ?", "h.area LIKE ?", "h.address LIKE ?", "h.district LIKE ?", "EXISTS (SELECT 1 FROM hospital_prices hp WHERE hp.hospital_id = h.id AND (hp.item LIKE ? OR hp.item_bn LIKE ?))"];
    params.push(p, p, p, p, p, p, p);
    for (const s of services) { text.push("FIND_IN_SET(?, h.services) > 0"); params.push(s.key); }
    if (specialties.length) {
      text.push(`EXISTS (SELECT 1 FROM doctors d WHERE d.hospital_id = h.id AND d.published = 1 AND d.specialty IN (${specialties.map(() => "?").join(",")}))`);
      params.push(...specialties.map((s) => s.name));
    }
    where.push(`(${text.join(" OR ")})`);
  }
  if (input.type) { where.push("h.type = ?"); params.push(input.type); }
  if (input.emergency) where.push("h.emergency_24h = 1");
  if (input.district) { where.push("h.district = ?"); params.push(input.district); }

  const order: string[] = [];
  const orderParams: unknown[] = [];
  if (input.sort === "rating") order.push("(r.avg_rating IS NULL)", "r.avg_rating DESC", "reviews DESC");
  if (services[0]) { order.push("(FIND_IN_SET(?, h.services) > 0) DESC"); orderParams.push(services[0].key); }
  if (input.near && !input.district) { order.push("(h.district = ?) DESC"); orderParams.push(input.near); }
  order.push("h.verified DESC", "(r.avg_rating IS NULL)", "r.avg_rating DESC", "h.id DESC");

  try {
    const [rows] = await db.query<RowDataPacket[]>(`${SELECT} WHERE ${where.join(" AND ")} ORDER BY ${order.join(", ")} LIMIT 60`, [...params, ...orderParams]);
    const total = await countPublishedHospitals();
    return { ok: true, hospitals: rows.map(toCard), services, specialties, totalPublished: total ?? 0 };
  } catch (e) {
    console.error("[hospitals] search failed:", (e as { code?: string }).code ?? (e as Error).message);
    return { ok: false, services, specialties };
  }
}

export async function getHospital(id: number): Promise<HospitalFull | null | "error"> {
  if (!Number.isInteger(id) || id <= 0) return null;
  if (!dbReady()) return "error";
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT x.*, h2.about, h2.about_bn, h2.open_hours FROM (${SELECT} WHERE h.published = 1 AND h.id = ?) x JOIN hospitals h2 ON h2.id = x.id`,
      [id],
    );
    if (!rows[0]) return null;
    const r = rows[0];
    const [pr] = await db.query<RowDataPacket[]>("SELECT item, item_bn, price, note FROM hospital_prices WHERE hospital_id = ? ORDER BY sort_order, id LIMIT 60", [id]);
    return {
      ...toCard(r), about: r.about ?? null, about_bn: r.about_bn ?? null, open_hours: r.open_hours ?? null,
      prices: pr.map((p) => ({ item: p.item, item_bn: p.item_bn ?? null, price: Number(p.price), note: p.note ?? null })),
    };
  } catch (e) {
    console.error("[hospitals] get failed:", (e as { code?: string }).code ?? (e as Error).message);
    return "error";
  }
}

export async function similarHospitals(h: HospitalCardData, limit = 3): Promise<HospitalCardData[]> {
  if (!dbReady()) return [];
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      `${SELECT} WHERE h.published = 1 AND h.id <> ? ORDER BY (h.district = ?) DESC, (h.type = ?) DESC, h.verified DESC, h.id DESC LIMIT ?`,
      [h.id, h.district, h.type, limit],
    );
    return rows.map(toCard);
  } catch {
    return [];
  }
}

/** প্রকাশিত হাসপাতালের সংখ্যা (নমুনা শুধু তখনই দেখায় যখন এটা ০) */
export async function countPublishedHospitals(): Promise<number | null> {
  if (!dbReady()) return null;
  try {
    const [r] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM hospitals WHERE published = 1");
    return Number(r[0]?.c ?? 0);
  } catch {
    return null;
  }
}
