import type { RowDataPacket } from "mysql2";
import { db } from "./db";
import { matchSpecialties, type Specialty } from "./specialties";

/*
 * Doctors: read-only queries for the public pages. Only `published = 1` doctors are shown;
 * ratings come only from reviews an admin approved. All SQL is parameterized.
 * The doctor's phone is never selected — patients reach doctors through the Dukhee team.
 */

export type DoctorCardData = {
  id: number;
  name: string;
  name_bn: string | null;
  specialty: string;
  degrees: string | null;
  designation: string | null;
  bmdc_no: string | null;
  district: string;
  area: string | null;
  fee: number | null;
  verified: boolean;
  gender: "male" | "female" | null;
  photo: string | null;
  experience_years: number | null;
  chamber: string | null;
  hospital: string | null;
  rating: number | null;
  reviews: number;
};

export type DoctorFull = DoctorCardData & {
  visiting_hours: string | null;
  about: string | null;
  about_bn: string | null;
  conditions: string | null;
};

export type Review = { id: number; rating: number; comment: string | null; created_at: string; author: string; visited: boolean };

export type SearchInput = {
  q?: string;
  district?: string | null; // filter to this district
  near?: string | null; // only for ordering: user's location first
  specialty?: string | null;
  gender?: "male" | "female" | null;
  sort?: "best" | "rating" | "experience" | "fee";
};

export type SearchResult =
  | { ok: true; doctors: DoctorCardData[]; matched: Specialty[]; totalPublished: number }
  | { ok: false; matched: Specialty[] };

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);

const SELECT = `
  SELECT d.id, d.name, d.name_bn, d.specialty, d.degrees, d.designation, d.bmdc_no, d.district, d.area,
         d.fee, d.verified, d.gender, d.photo, d.experience_years, d.chamber, h.name AS hospital,
         r.avg_rating AS rating, COALESCE(r.cnt, 0) AS reviews
  FROM doctors d
  LEFT JOIN hospitals h ON h.id = d.hospital_id
  LEFT JOIN (
    SELECT doctor_id, AVG(rating) AS avg_rating, COUNT(*) AS cnt
    FROM reviews WHERE status = 'approved' AND doctor_id IS NOT NULL GROUP BY doctor_id
  ) r ON r.doctor_id = d.id`;

const like = (s: string) => `%${s.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;

function toCard(r: RowDataPacket): DoctorCardData {
  return {
    id: Number(r.id),
    name: r.name,
    name_bn: r.name_bn ?? null,
    specialty: r.specialty,
    degrees: r.degrees ?? null,
    designation: r.designation ?? null,
    bmdc_no: r.bmdc_no ?? null,
    district: r.district,
    area: r.area ?? null,
    fee: r.fee == null ? null : Number(r.fee),
    verified: Boolean(r.verified),
    gender: r.gender ?? null,
    photo: r.photo ?? null,
    experience_years: r.experience_years == null ? null : Number(r.experience_years),
    chamber: r.chamber ?? null,
    hospital: r.hospital ?? null,
    rating: r.rating == null ? null : Number(r.rating),
    reviews: Number(r.reviews ?? 0),
  };
}

export async function searchDoctors(input: SearchInput): Promise<SearchResult> {
  const q = (input.q ?? "").trim().slice(0, 100);
  const matched = q ? matchSpecialties(q) : [];
  if (!dbReady()) return { ok: false, matched };

  const where: string[] = ["d.published = 1"];
  const params: unknown[] = [];

  if (q) {
    const text = ["d.name LIKE ?", "d.name_bn LIKE ?", "d.degrees LIKE ?", "d.designation LIKE ?", "d.conditions LIKE ?", "d.specialty LIKE ?", "h.name LIKE ?", "d.chamber LIKE ?"];
    const p = like(q);
    params.push(p, p, p, p, p, p, p, p);
    if (matched.length) {
      text.push(`d.specialty IN (${matched.map(() => "?").join(",")})`);
      params.push(...matched.map((m) => m.name));
    }
    where.push(`(${text.join(" OR ")})`);
  }
  if (input.specialty) { where.push("d.specialty = ?"); params.push(input.specialty); }
  if (input.district) { where.push("d.district = ?"); params.push(input.district); }
  if (input.gender) { where.push("d.gender = ?"); params.push(input.gender); }

  // ordering: best specialty match → user's district → verified → rating
  const order: string[] = [];
  const orderParams: unknown[] = [];
  if (input.sort === "rating") order.push("(r.avg_rating IS NULL)", "r.avg_rating DESC", "reviews DESC");
  else if (input.sort === "experience") order.push("(d.experience_years IS NULL)", "d.experience_years DESC");
  else if (input.sort === "fee") order.push("(d.fee IS NULL)", "d.fee ASC");
  if (matched[0]) { order.push("(d.specialty = ?) DESC"); orderParams.push(matched[0].name); }
  if (input.near && !input.district) { order.push("(d.district = ?) DESC"); orderParams.push(input.near); }
  order.push("d.verified DESC", "(r.avg_rating IS NULL)", "r.avg_rating DESC", "d.id DESC");

  try {
    const [rows] = await db.query<RowDataPacket[]>(
      `${SELECT} WHERE ${where.join(" AND ")} ORDER BY ${order.join(", ")} LIMIT 60`,
      [...params, ...orderParams],
    );
    const [cnt] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM doctors WHERE published = 1");
    return { ok: true, doctors: rows.map(toCard), matched, totalPublished: Number(cnt[0]?.c ?? 0) };
  } catch (e) {
    console.error("[doctors] search failed:", (e as { code?: string }).code ?? (e as Error).message);
    return { ok: false, matched };
  }
}

export async function getDoctor(id: number): Promise<DoctorFull | null | "error"> {
  if (!Number.isInteger(id) || id <= 0) return null;
  if (!dbReady()) return "error";
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT x.*, d2.visiting_hours, d2.about, d2.about_bn, d2.conditions
       FROM (${SELECT} WHERE d.published = 1 AND d.id = ?) x JOIN doctors d2 ON d2.id = x.id`,
      [id],
    );
    if (!rows[0]) return null;
    const r = rows[0];
    return { ...toCard(r), visiting_hours: r.visiting_hours ?? null, about: r.about ?? null, about_bn: r.about_bn ?? null, conditions: r.conditions ?? null };
  } catch (e) {
    console.error("[doctors] get failed:", (e as { code?: string }).code ?? (e as Error).message);
    return "error";
  }
}

// Approved reviews only. The author is shown as first name + initial (privacy).
export const getReviews = (doctorId: number) => reviewsFor("doctor_id", doctorId);
export const getHospitalReviews = (hospitalId: number) => reviewsFor("hospital_id", hospitalId);

async function reviewsFor(col: "doctor_id" | "hospital_id", id: number): Promise<Review[]> {
  if (!dbReady()) return [];
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT rv.id, rv.rating, rv.comment, rv.created_at, rv.visited_via_dukhee, COALESCE(u.name, rv.reviewer_name) AS name
       FROM reviews rv LEFT JOIN users u ON u.id = rv.user_id
       WHERE rv.${col} = ? AND rv.status = 'approved'
       ORDER BY rv.created_at DESC LIMIT 50`,
      [id],
    );
    return rows.map((r) => {
      const parts = String(r.name ?? "").trim().split(/\s+/);
      const author = parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : parts[0] || "Patient";
      return { id: Number(r.id), rating: Number(r.rating), comment: r.comment ?? null, created_at: new Date(r.created_at).toISOString(), author, visited: Boolean(r.visited_via_dukhee) };
    });
  } catch {
    return [];
  }
}

// Other published doctors of the same specialty (profile page "similar doctors")
export async function similarDoctors(d: DoctorCardData, limit = 3): Promise<DoctorCardData[]> {
  if (!dbReady()) return [];
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      `${SELECT} WHERE d.published = 1 AND d.specialty = ? AND d.id <> ?
       ORDER BY (d.district = ?) DESC, d.verified DESC, d.id DESC LIMIT ?`,
      [d.specialty, d.id, d.district, limit],
    );
    return rows.map(toCard);
  } catch {
    return [];
  }
}

/** এই হাসপাতালে যে ডাক্তাররা বসেন (প্রকাশিত) */
export async function doctorsAtHospital(hospitalId: number, limit = 6): Promise<DoctorCardData[]> {
  if (!dbReady()) return [];
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      `${SELECT} WHERE d.published = 1 AND d.hospital_id = ? ORDER BY d.verified DESC, (r.avg_rating IS NULL), r.avg_rating DESC, d.id DESC LIMIT ?`,
      [hospitalId, limit],
    );
    return rows.map(toCard);
  } catch {
    return [];
  }
}

/** প্রকাশিত ডাক্তারের সংখ্যা (নমুনা প্রোফাইল শুধু তখনই খোলে যখন এটা ০) */
export async function countPublished(): Promise<number | null> {
  if (!dbReady()) return null;
  try {
    const [r] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM doctors WHERE published = 1");
    return Number(r[0]?.c ?? 0);
  } catch {
    return null;
  }
}

/** সিরিয়াল পাতার খোঁজ: জেলা (বাধ্যতামূলক) + উপজেলা/এলাকা + বিভাগ। শুধু published ডাক্তার। */
export async function serialDoctors(district: string, area: string | null, specialty: string | null): Promise<DoctorCardData[] | null> {
  if (!dbReady()) return null;
  const where = ["d.published = 1", "d.district = ?"];
  const params: unknown[] = [district];
  if (area) { where.push("d.area = ?"); params.push(area); }
  if (specialty) { where.push("d.specialty = ?"); params.push(specialty); }
  try {
    const [rows] = await db.query<RowDataPacket[]>(`${SELECT} WHERE ${where.join(" AND ")} ORDER BY d.verified DESC, (r.avg_rating IS NULL), r.avg_rating DESC, d.id DESC LIMIT 30`, params);
    return rows.map(toCard);
  } catch (e) {
    console.error("[doctors] serial search failed:", (e as { code?: string }).code ?? (e as Error).message);
    return null;
  }
}

/** একটা জেলায় যেসব উপজেলা/এলাকা আর বিভাগে published ডাক্তার আছে — খোঁজের বাছাইয়ের জন্য (বানানো তালিকা নয়)। */
export async function serialFilters(district: string): Promise<{ areas: string[]; specialties: string[] }> {
  if (!dbReady()) return { areas: [], specialties: [] };
  try {
    const [a] = await db.query<RowDataPacket[]>("SELECT DISTINCT area FROM doctors WHERE published = 1 AND district = ? AND area IS NOT NULL AND area <> '' ORDER BY area", [district]);
    const [s] = await db.query<RowDataPacket[]>("SELECT DISTINCT specialty FROM doctors WHERE published = 1 AND district = ? ORDER BY specialty", [district]);
    return { areas: a.map((r) => String(r.area)), specialties: s.map((r) => String(r.specialty)) };
  } catch {
    return { areas: [], specialties: [] };
  }
}

/** সিরিয়ালের ফর্মে বাছাই করা ডাক্তার (শুধু published)। */
export async function serialDoctor(id: number): Promise<DoctorCardData | null> {
  if (!dbReady() || !Number.isInteger(id) || id <= 0) return null;
  try {
    const [rows] = await db.query<RowDataPacket[]>(`${SELECT} WHERE d.published = 1 AND d.id = ? LIMIT 1`, [id]);
    return rows[0] ? toCard(rows[0]) : null;
  } catch {
    return null;
  }
}
