"use server";

import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { isDistrict } from "@/lib/districts";
import { normalizePhone } from "@/lib/phone";
import { isServiceKey, SERVICE_CHOICES, SERVICE_TIMINGS } from "@/lib/serviceConfig";

/*
 * সিরিয়াল/ল্যাব/মা ও শিশু/ফিজিও/ক্যাম্পের অনুরোধ — service_requests-এ জমা। সব ঘর বাধ্যতামূলক, parameterized SQL।
 */
export type ServiceState = {
  status: "idle" | "ok" | "error";
  error?: "choice" | "timing" | "district" | "place" | "info" | "note" | "name" | "phone" | "busy" | "server";
  values?: Record<string, string>;
};
const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);

export async function requestService(_prev: ServiceState, form: FormData): Promise<ServiceState> {
  if (String(form.get("website") ?? "")) return { status: "ok" }; // honeypot
  const g = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const service = g("service", 20);
  const values = { choice: g("choice", 30), timing: g("timing", 20), district: g("district", 60), place: g("place", 200), info: g("info", 60), note: g("note", 500), name: g("name", 120), phone: g("phone", 16) };
  const fail = (error: NonNullable<ServiceState["error"]>): ServiceState => ({ status: "error", error, values });

  if (!isServiceKey(service)) return fail("server");
  if (!SERVICE_CHOICES[service].includes(values.choice)) return fail("choice");
  if (!SERVICE_TIMINGS[service].includes(values.timing)) return fail("timing");
  if (!isDistrict(values.district)) return fail("district");
  if (values.place.length < 2) return fail("place");
  if (values.info.length < 1) return fail("info");
  if (values.note.length < 2) return fail("note");
  if (values.name.length < 2) return fail("name");
  const phone = normalizePhone(values.phone);
  if (!phone) return fail("phone");
  if (!dbReady()) return fail("server");

  // সিরিয়ালে বাছাই করা ডাক্তার — শুধু published ডাক্তার মানা হয়, না মিললে NULL
  let doctorId: number | null = null;
  const rawDoctor = Number(g("doctor_id", 10));
  if (service === "serial" && Number.isInteger(rawDoctor) && rawDoctor > 0) {
    const [d] = await db.query<RowDataPacket[]>("SELECT id FROM doctors WHERE id = ? AND published = 1", [rawDoctor]).catch(() => [[]] as unknown as [RowDataPacket[]]);
    doctorId = d[0] ? Number(d[0].id) : null;
  }

  try {
    const [recent] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM service_requests WHERE phone = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)", [phone]);
    if (Number(recent[0]?.c ?? 0) >= 5) return fail("busy");
    await db.query(
      "INSERT INTO service_requests (service, doctor_id, choice, timing, district, place, info, note, contact_name, phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [service, doctorId, values.choice, values.timing, values.district, values.place, values.info, values.note, values.name, phone],
    );
    return { status: "ok" };
  } catch (e) {
    console.error("[service] request failed:", (e as { code?: string }).code ?? (e as Error).message);
    return fail("server");
  }
}
