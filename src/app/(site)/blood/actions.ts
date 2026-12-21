"use server";

import { revalidatePath } from "next/cache";
import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { isBloodGroup } from "@/lib/blood";
import { isDistrict } from "@/lib/districts";
import { normalizePhone } from "@/lib/phone";
import { getCurrentUser } from "@/lib/auth";

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);
const code = (e: unknown) => (e as { code?: string }).code ?? (e as Error).message;

/*
 * রক্ত লাগবে — অনুরোধ blood_requests-এ জমা হয়। কেউ রক্তদাতার নম্বর পান না;
 * দূঃখি টিম রক্তদাতাকে ফোন করে, রাজি হলে দুজনের যোগাযোগ করিয়ে দেয়।
 */
export type BloodRequestState = {
  status: "idle" | "ok" | "error";
  error?: "name" | "phone" | "group" | "busy" | "server";
  values?: Record<string, string>;
};
const NEEDED = new Set(["now", "today", "tomorrow", "week"]);

export async function requestBlood(_prev: BloodRequestState, form: FormData): Promise<BloodRequestState> {
  if (String(form.get("website") ?? "")) return { status: "ok" }; // honeypot
  const g = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const values = { name: g("name", 120), phone: g("phone", 16), group: g("group", 3), district: g("district", 60), hospital: g("hospital", 160), units: g("units", 2), needed: g("needed", 10), note: g("note", 500), donor: g("donor", 10) };
  const fail = (error: NonNullable<BloodRequestState["error"]>): BloodRequestState => ({ status: "error", error, values });

  const phone = normalizePhone(values.phone);
  if (values.name.length < 2) return fail("name");
  if (!phone) return fail("phone");
  if (!isBloodGroup(values.group)) return fail("group");
  if (!dbReady()) return fail("server");
  const units = Math.min(10, Math.max(1, Number(values.units) || 1));
  const donorRaw = Number(values.donor);

  try {
    const [recent] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM blood_requests WHERE phone = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)", [phone]);
    if (Number(recent[0]?.c ?? 0) >= 5) return fail("busy");
    let donorId: number | null = null;
    if (Number.isInteger(donorRaw) && donorRaw > 0) {
      const [d] = await db.query<RowDataPacket[]>("SELECT user_id FROM blood_donors WHERE user_id = ? AND status = 'active'", [donorRaw]);
      donorId = d[0] ? donorRaw : null;
    }
    await db.query(
      "INSERT INTO blood_requests (donor_user_id, blood_group, district, hospital, units, needed, note, contact_name, phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [donorId, values.group, isDistrict(values.district) ? values.district : null, values.hospital || null, units, NEEDED.has(values.needed) ? values.needed : "today", values.note || null, values.name, phone],
    );
    return { status: "ok" };
  } catch (e) {
    console.error("[blood] request failed:", code(e));
    return fail("server");
  }
}

/*
 * রক্তদাতা হিসেবে নাম লেখানো / তথ্য বদলানো — লগইন লাগে (নম্বর অ্যাকাউন্ট থেকে, কখনো দেখানো হয় না)।
 * সম্মতি ছাড়া জমা হয় না।
 */
export type DonorState = {
  status: "idle" | "ok" | "error";
  error?: "login" | "group" | "district" | "date" | "consent" | "server";
  values?: Record<string, string>;
};

export async function saveDonor(_prev: DonorState, form: FormData): Promise<DonorState> {
  const g = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const values = { group: g("group", 3), district: g("district", 60), area: g("area", 80), gender: g("gender", 6), last: g("last", 10), never: g("never", 2), consent: g("consent", 2) };
  const fail = (error: NonNullable<DonorState["error"]>): DonorState => ({ status: "error", error, values });

  const user = await getCurrentUser();
  if (!user) return fail("login");
  if (!isBloodGroup(values.group)) return fail("group");
  if (!isDistrict(values.district)) return fail("district");
  let last: string | null = null;
  if (values.never !== "1") {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.last)) return fail("date");
    const d = new Date(`${values.last}T00:00:00Z`);
    if (Number.isNaN(d.getTime()) || d.getTime() > Date.now() + 86_400_000 || d.getUTCFullYear() < 1970) return fail("date");
    last = values.last;
  }
  if (values.consent !== "1") return fail("consent");

  try {
    await db.query(
      `INSERT INTO blood_donors (user_id, blood_group, district, area, gender, last_donated, status) VALUES (?, ?, ?, ?, ?, ?, 'active')
       ON DUPLICATE KEY UPDATE blood_group = VALUES(blood_group), district = VALUES(district), area = VALUES(area), gender = VALUES(gender), last_donated = VALUES(last_donated), status = 'active'`,
      [user.id, values.group, values.district, values.area || null, values.gender === "male" || values.gender === "female" ? values.gender : null, last],
    );
    // পাতা রিফ্রেশ করি না — করলে ফর্ম নতুন করে বসে "ধন্যবাদ" বার্তা হারিয়ে যেত (পাতাগুলো এমনিতেই প্রতিবার নতুন তথ্য আনে)
    return { status: "ok" };
  } catch (e) {
    console.error("[blood] save donor failed:", code(e));
    return fail("server");
  }
}

/** "আজ রক্ত দিয়েছি" অথবা তালিকা থেকে সাময়িক সরানো/ফেরানো */
export async function updateDonor(form: FormData): Promise<void> {
  const user = await getCurrentUser();
  if (!user || !dbReady()) return;
  const what = String(form.get("what") ?? "");
  try {
    if (what === "donated") await db.query("UPDATE blood_donors SET last_donated = CURDATE() WHERE user_id = ?", [user.id]);
    else if (what === "pause") await db.query("UPDATE blood_donors SET status = 'paused' WHERE user_id = ?", [user.id]);
    else if (what === "resume") await db.query("UPDATE blood_donors SET status = 'active' WHERE user_id = ?", [user.id]);
  } catch (e) {
    console.error("[blood] update donor failed:", code(e));
  }
  revalidatePath("/blood");
  revalidatePath("/blood/register");
}
