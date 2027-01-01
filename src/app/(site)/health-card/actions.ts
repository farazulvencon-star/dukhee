"use server";

import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { isDistrict } from "@/lib/districts";
import { normalizePhone } from "@/lib/phone";

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);

/*
 * হেলথ কার্ডের আবেদন — health_card_applications-এ জমা। সব ঘর বাধ্যতামূলক, "তথ্য সত্য" সম্মতিও।
 * কার্ড দেওয়া হয় যাচাইয়ের পর; এখানে কোনো টাকা নেওয়া হয় না।
 */
export type HealthCardState = {
  status: "idle" | "ok" | "error";
  error?: "forWhom" | "reason" | "family" | "income" | "occupation" | "holder" | "age" | "district" | "address" | "name" | "phone" | "agree" | "busy" | "server";
  values?: Record<string, string>;
};
const FOR = new Set(["self", "parent", "family"]);
const REASONS = new Set(["low_income", "elderly", "disability", "long_illness", "other"]);
const INCOMES = new Set(["lt5k", "5to10k", "10to20k", "gt20k"]);
const toLatin = (s: string) => s.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));

export async function applyHealthCard(_prev: HealthCardState, form: FormData): Promise<HealthCardState> {
  if (String(form.get("website") ?? "")) return { status: "ok" }; // honeypot
  const g = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const values = { forWhom: g("forWhom", 10), reason: g("reason", 14), family: g("family", 3), income: g("income", 10), occupation: g("occupation", 120), holder: g("holder", 120), age: g("age", 20), district: g("district", 60), address: g("address", 200), name: g("name", 120), phone: g("phone", 16) };
  const fail = (error: NonNullable<HealthCardState["error"]>): HealthCardState => ({ status: "error", error, values });
  const family = Number(toLatin(values.family));

  if (!FOR.has(values.forWhom)) return fail("forWhom");
  if (!REASONS.has(values.reason)) return fail("reason");
  if (!Number.isInteger(family) || family < 1 || family > 30) return fail("family");
  if (!INCOMES.has(values.income)) return fail("income");
  if (values.occupation.length < 2) return fail("occupation");
  if (values.holder.length < 2) return fail("holder");
  if (values.age.length < 1) return fail("age");
  if (!isDistrict(values.district)) return fail("district");
  if (values.address.length < 2) return fail("address");
  if (values.name.length < 2) return fail("name");
  const phone = normalizePhone(values.phone);
  if (!phone) return fail("phone");
  if (form.get("agree") !== "yes") return fail("agree");
  if (!dbReady()) return fail("server");

  try {
    const [recent] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM health_card_applications WHERE phone = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)", [phone]);
    if (Number(recent[0]?.c ?? 0) >= 5) return fail("busy");
    await db.query(
      "INSERT INTO health_card_applications (for_whom, reason, family_size, income, occupation, holder_name, holder_age, district, address, contact_name, phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [values.forWhom, values.reason, family, values.income, values.occupation, values.holder, values.age, values.district, values.address, values.name, phone],
    );
    return { status: "ok" };
  } catch (e) {
    console.error("[health-card] application failed:", (e as { code?: string }).code ?? (e as Error).message);
    return fail("server");
  }
}
