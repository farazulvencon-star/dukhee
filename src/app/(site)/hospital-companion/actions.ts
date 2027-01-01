"use server";

import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { isDistrict } from "@/lib/districts";
import { normalizePhone } from "@/lib/phone";

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);

/*
 * হাসপাতাল সঙ্গী — অনুরোধ companion_requests-এ জমা হয়। সব ঘর বাধ্যতামূলক।
 * দূঃখি টিম ফোন করে সঙ্গী ঠিক করে দেয়। এখানে কোনো টাকা নেওয়া হয় না।
 */
export type CompanionState = {
  status: "idle" | "ok" | "error";
  error?: "help" | "day" | "slot" | "district" | "hospital" | "age" | "needs" | "name" | "phone" | "busy" | "server";
  values?: Record<string, string>;
};
const HELPS = new Set(["full_day", "doctor", "tests", "admitted"]);
const DAYS = new Set(["today", "tomorrow", "week"]);
const SLOTS = new Set(["morning", "afternoon", "any"]);

export async function requestCompanion(_prev: CompanionState, form: FormData): Promise<CompanionState> {
  if (String(form.get("website") ?? "")) return { status: "ok" }; // honeypot
  const g = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const values = { help: g("help", 12), day: g("day", 10), slot: g("slot", 10), district: g("district", 60), hospital: g("hospital", 160), age: g("age", 20), needs: g("needs", 500), name: g("name", 120), phone: g("phone", 16) };
  const fail = (error: NonNullable<CompanionState["error"]>): CompanionState => ({ status: "error", error, values });

  if (!HELPS.has(values.help)) return fail("help");
  if (!DAYS.has(values.day)) return fail("day");
  if (!SLOTS.has(values.slot)) return fail("slot");
  if (!isDistrict(values.district)) return fail("district");
  if (values.hospital.length < 2) return fail("hospital");
  if (values.age.length < 1) return fail("age");
  if (values.needs.length < 2) return fail("needs");
  if (values.name.length < 2) return fail("name");
  const phone = normalizePhone(values.phone);
  if (!phone) return fail("phone");
  if (!dbReady()) return fail("server");

  try {
    const [recent] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM companion_requests WHERE phone = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)", [phone]);
    if (Number(recent[0]?.c ?? 0) >= 5) return fail("busy");
    await db.query(
      "INSERT INTO companion_requests (help, visit_day, time_slot, district, hospital, patient_age, needs, contact_name, phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [values.help, values.day, values.slot, values.district, values.hospital, values.age, values.needs, values.name, phone],
    );
    return { status: "ok" };
  } catch (e) {
    console.error("[companion] request failed:", (e as { code?: string }).code ?? (e as Error).message);
    return fail("server");
  }
}
