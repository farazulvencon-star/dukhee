"use server";

import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { isDistrict } from "@/lib/districts";
import { normalizePhone } from "@/lib/phone";

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);

/*
 * অ্যাম্বুলেন্স লাগবে — অনুরোধ ambulance_requests-এ জমা হয়।
 * দূঃখি টিম ফোন করে কাছের অ্যাম্বুলেন্স খুঁজে দেয়। এখানে কোনো টাকা নেওয়া হয় না।
 */
export type AmbulanceState = {
  status: "idle" | "ok" | "error";
  error?: "district" | "pickup" | "destination" | "note" | "name" | "phone" | "busy" | "server";
  values?: Record<string, string>;
};
const KINDS = new Set(["regular", "ac", "icu", "unsure"]);
const NEEDED = new Set(["now", "today", "later"]);

export async function requestAmbulance(_prev: AmbulanceState, form: FormData): Promise<AmbulanceState> {
  if (String(form.get("website") ?? "")) return { status: "ok" }; // honeypot
  const g = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const values = { name: g("name", 120), phone: g("phone", 16), kind: g("kind", 10), needed: g("needed", 10), district: g("district", 60), pickup: g("pickup", 160), destination: g("destination", 160), note: g("note", 500) };
  const fail = (error: NonNullable<AmbulanceState["error"]>): AmbulanceState => ({ status: "error", error, values });

  const phone = normalizePhone(values.phone);
  // সব ঘর পূরণ করতে হবে (ইউজারের সিদ্ধান্ত)
  if (!isDistrict(values.district)) return fail("district");
  if (values.pickup.length < 2) return fail("pickup");
  if (values.destination.length < 2) return fail("destination");
  if (values.name.length < 2) return fail("name");
  if (!phone) return fail("phone");
  if (values.note.length < 2) return fail("note");
  if (!dbReady()) return fail("server");

  try {
    const [recent] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM ambulance_requests WHERE phone = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)", [phone]);
    if (Number(recent[0]?.c ?? 0) >= 5) return fail("busy");
    await db.query(
      "INSERT INTO ambulance_requests (kind, needed, district, pickup, destination, note, contact_name, phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [KINDS.has(values.kind) ? values.kind : "unsure", NEEDED.has(values.needed) ? values.needed : "now", values.district, values.pickup, values.destination, values.note, values.name, phone],
    );
    return { status: "ok" };
  } catch (e) {
    console.error("[ambulance] request failed:", (e as { code?: string }).code ?? (e as Error).message);
    return fail("server");
  }
}
