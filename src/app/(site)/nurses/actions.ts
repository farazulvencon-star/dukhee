"use server";

import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { isDistrict } from "@/lib/districts";
import { normalizePhone } from "@/lib/phone";

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);

/*
 * নার্স ও হোম কেয়ার — অনুরোধ nurse_requests-এ জমা হয়। সব ঘর বাধ্যতামূলক।
 * দূঃখি টিম ফোন করে উপযুক্ত নার্স/কেয়ারগিভার খুঁজে দেয়। এখানে কোনো টাকা নেওয়া হয় না।
 */
export type NurseState = {
  status: "idle" | "ok" | "error";
  error?: "service" | "duration" | "start" | "district" | "address" | "age" | "condition" | "name" | "phone" | "busy" | "server";
  values?: Record<string, string>;
};
const SERVICES = new Set(["elderly", "postop", "injection", "bedridden", "mother_baby", "attendant"]);
const DURATIONS = new Set(["hours", "12h", "24h", "long"]);
const STARTS = new Set(["today", "tomorrow", "week"]);
const GENDERS = new Set(["female", "male", "any"]);

export async function requestNurse(_prev: NurseState, form: FormData): Promise<NurseState> {
  if (String(form.get("website") ?? "")) return { status: "ok" }; // honeypot
  const g = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const values = { service: g("service", 20), duration: g("duration", 10), start: g("start", 10), gender: g("gender", 10), district: g("district", 60), address: g("address", 200), age: g("age", 20), condition: g("condition", 500), name: g("name", 120), phone: g("phone", 16) };
  const fail = (error: NonNullable<NurseState["error"]>): NurseState => ({ status: "error", error, values });

  if (!SERVICES.has(values.service)) return fail("service");
  if (!DURATIONS.has(values.duration)) return fail("duration");
  if (!STARTS.has(values.start)) return fail("start");
  if (!isDistrict(values.district)) return fail("district");
  if (values.address.length < 2) return fail("address");
  if (values.age.length < 1) return fail("age");
  if (values.condition.length < 2) return fail("condition");
  if (values.name.length < 2) return fail("name");
  const phone = normalizePhone(values.phone);
  if (!phone) return fail("phone");
  if (!dbReady()) return fail("server");

  try {
    const [recent] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM nurse_requests WHERE phone = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)", [phone]);
    if (Number(recent[0]?.c ?? 0) >= 5) return fail("busy");
    await db.query(
      "INSERT INTO nurse_requests (service, duration, start_when, carer_gender, district, address, patient_age, patient_condition, contact_name, phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [values.service, values.duration, values.start, GENDERS.has(values.gender) ? values.gender : "any", values.district, values.address, values.age, values.condition, values.name, phone],
    );
    return { status: "ok" };
  } catch (e) {
    console.error("[nurses] request failed:", (e as { code?: string }).code ?? (e as Error).message);
    return fail("server");
  }
}

/*
 * হাসপাতাল/ক্লিনিকের জন্য নার্স — hospital_nurse_requests-এ জমা। সব ঘর বাধ্যতামূলক।
 */
export type HospitalNurseState = {
  status: "idle" | "ok" | "error";
  error?: "org" | "district" | "ward" | "nurses" | "term" | "name" | "designation" | "phone" | "note" | "busy" | "server";
  values?: Record<string, string>;
};
const WARDS = new Set(["general", "icu", "ot", "emergency", "night", "other"]);
const TERMS = new Set(["days", "monthly", "regular"]);

export async function requestHospitalNurses(_prev: HospitalNurseState, form: FormData): Promise<HospitalNurseState> {
  if (String(form.get("website") ?? "")) return { status: "ok" }; // honeypot
  const g = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const values = { org: g("org", 160), district: g("district", 60), ward: g("ward", 12), nurses: g("nurses", 4), term: g("term", 10), name: g("name", 120), designation: g("designation", 80), phone: g("phone", 16), note: g("note", 500) };
  const fail = (error: NonNullable<HospitalNurseState["error"]>): HospitalNurseState => ({ status: "error", error, values });
  const count = Number(values.nurses.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d))));

  if (values.org.length < 2) return fail("org");
  if (!isDistrict(values.district)) return fail("district");
  if (!WARDS.has(values.ward)) return fail("ward");
  if (!Number.isInteger(count) || count < 1 || count > 200) return fail("nurses");
  if (!TERMS.has(values.term)) return fail("term");
  if (values.name.length < 2) return fail("name");
  if (values.designation.length < 2) return fail("designation");
  const phone = normalizePhone(values.phone);
  if (!phone) return fail("phone");
  if (values.note.length < 2) return fail("note");
  if (!dbReady()) return fail("server");

  try {
    const [recent] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM hospital_nurse_requests WHERE phone = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)", [phone]);
    if (Number(recent[0]?.c ?? 0) >= 5) return fail("busy");
    await db.query(
      "INSERT INTO hospital_nurse_requests (org_name, district, ward, nurses, term, contact_name, designation, phone, note) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [values.org, values.district, values.ward, count, values.term, values.name, values.designation, phone, values.note],
    );
    return { status: "ok" };
  } catch (e) {
    console.error("[nurses] hospital request failed:", (e as { code?: string }).code ?? (e as Error).message);
    return fail("server");
  }
}
