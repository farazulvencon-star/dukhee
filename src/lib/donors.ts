import type { RowDataPacket } from "mysql2";
import { db } from "./db";
import { GAP_DAYS, type BloodGroup } from "./blood";

/*
 * রক্তদাতার তালিকা — পাবলিক পাতার জন্য শুধু পড়ার কুয়েরি। ফোন নম্বর কখনো SELECT করা হয় না।
 * নাম দেখানো হয় শুধু প্রথম অংশ + শেষ অংশের প্রথম অক্ষর ("রহিম উ.")। status = 'paused' হলে তালিকায় নেই।
 */
export type Donor = {
  id: number; // users.id — অনুরোধে "এই রক্তদাতা" বোঝাতে
  name: string; // ছোট করা নাম
  blood_group: BloodGroup;
  district: string;
  area: string | null;
  gender: "male" | "female" | null;
  last_donated: string | null; // YYYY-MM-DD
  verified: boolean;
};

export type DonorSearch = { group?: BloodGroup | null; district?: string | null; near?: string | null; availableOnly?: boolean };
export type DonorResult = { ok: true; donors: Donor[]; total: number; available: number } | { ok: false };

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);
const AVAILABLE = `(bd.last_donated IS NULL OR bd.last_donated <= (CURDATE() - INTERVAL ${GAP_DAYS} DAY))`;

export const shortName = (full: string) => {
  const parts = String(full ?? "").trim().split(/\s+/).filter(Boolean);
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : parts[0] || "—";
};

const ymd = (v: unknown) => (v == null ? null : v instanceof Date ? `${v.getFullYear()}-${String(v.getMonth() + 1).padStart(2, "0")}-${String(v.getDate()).padStart(2, "0")}` : String(v).slice(0, 10));

export async function searchDonors(input: DonorSearch): Promise<DonorResult> {
  if (!dbReady()) return { ok: false };
  const where = ["bd.status = 'active'"];
  const params: unknown[] = [];
  if (input.group) { where.push("bd.blood_group = ?"); params.push(input.group); }
  if (input.district) { where.push("bd.district = ?"); params.push(input.district); }
  if (input.availableOnly) where.push(AVAILABLE);
  const order = [`${AVAILABLE} DESC`];
  const orderParams: unknown[] = [];
  if (input.near && !input.district) { order.push("(bd.district = ?) DESC"); orderParams.push(input.near); }
  order.push("bd.verified DESC", "bd.last_donated IS NULL", "bd.last_donated ASC", "bd.created_at DESC");
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT bd.user_id, u.name, bd.blood_group, bd.district, bd.area, bd.gender, bd.last_donated, bd.verified
       FROM blood_donors bd JOIN users u ON u.id = bd.user_id
       WHERE ${where.join(" AND ")} ORDER BY ${order.join(", ")} LIMIT 60`,
      [...params, ...orderParams],
    );
    const [c] = await db.query<RowDataPacket[]>(`SELECT COUNT(*) AS total, COALESCE(SUM(${AVAILABLE}), 0) AS available FROM blood_donors bd WHERE bd.status = 'active'`);
    return {
      ok: true,
      donors: rows.map((r) => ({
        id: Number(r.user_id), name: shortName(r.name), blood_group: r.blood_group, district: r.district, area: r.area ?? null,
        gender: r.gender ?? null, last_donated: ymd(r.last_donated), verified: Boolean(r.verified),
      })),
      total: Number(c[0]?.total ?? 0),
      available: Number(c[0]?.available ?? 0),
    };
  } catch (e) {
    console.error("[donors] search failed:", (e as { code?: string }).code ?? (e as Error).message);
    return { ok: false };
  }
}

export type MyDonor = { blood_group: BloodGroup; district: string; area: string | null; gender: "male" | "female" | null; last_donated: string | null; status: "active" | "paused" };

/** লগইন করা ইউজারের নিজের রক্তদাতা-তথ্য (না থাকলে null) */
export async function getMyDonor(userId: number): Promise<MyDonor | null> {
  if (!dbReady()) return null;
  try {
    const [rows] = await db.query<RowDataPacket[]>("SELECT blood_group, district, area, gender, last_donated, status FROM blood_donors WHERE user_id = ?", [userId]);
    const r = rows[0];
    return r ? { blood_group: r.blood_group, district: r.district, area: r.area ?? null, gender: r.gender ?? null, last_donated: ymd(r.last_donated), status: r.status } : null;
  } catch {
    return null;
  }
}

/** অনুরোধ ফর্মে "আপনি বেছে নিয়েছেন" দেখাতে — শুধু গ্রুপ, জেলা আর ছোট নাম */
export async function getDonorBrief(userId: number): Promise<Pick<Donor, "id" | "name" | "blood_group" | "district"> | null> {
  if (!dbReady() || !Number.isInteger(userId) || userId <= 0) return null;
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      "SELECT bd.user_id, u.name, bd.blood_group, bd.district FROM blood_donors bd JOIN users u ON u.id = bd.user_id WHERE bd.user_id = ? AND bd.status = 'active'",
      [userId],
    );
    const r = rows[0];
    return r ? { id: Number(r.user_id), name: shortName(r.name), blood_group: r.blood_group, district: r.district } : null;
  } catch {
    return null;
  }
}
