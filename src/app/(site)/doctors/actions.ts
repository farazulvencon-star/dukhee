"use server";

import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { isDistrict } from "@/lib/districts";

/*
 * "Contact through Dukhee": patients never get a doctor's number. They leave a request
 * here; the Dukhee team calls them back and arranges the serial. Parameterized SQL only.
 */

export type RequestState = {
  status: "idle" | "ok" | "error";
  error?: "name" | "phone" | "server" | "busy";
  // what the person typed, so the form can show it again after an error
  values?: { name: string; phone: string; problem: string; when: string };
};

const PREFERRED = new Set(["today", "tomorrow", "week", "any"]);

function normalizePhone(raw: string): string | null {
  // Bangla digits (০-৯) are fine too
  const ascii = raw.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
  const digits = ascii.replace(/[\s\-()]/g, "").replace(/^\+?88/, "");
  return /^01[3-9]\d{8}$/.test(digits) ? digits : null;
}

export async function requestDoctor(_prev: RequestState, form: FormData): Promise<RequestState> {
  // honeypot: real people never fill this hidden field
  if (String(form.get("website") ?? "")) return { status: "ok" };

  const name = String(form.get("name") ?? "").trim().slice(0, 120);
  const phone = normalizePhone(String(form.get("phone") ?? ""));
  const problem = String(form.get("problem") ?? "").trim().slice(0, 500) || null;
  const when = String(form.get("when") ?? "any");
  const districtRaw = String(form.get("district") ?? "");
  const doctorIdRaw = Number(form.get("doctor_id"));
  const doctorId = Number.isInteger(doctorIdRaw) && doctorIdRaw > 0 ? doctorIdRaw : null;

  const values = { name, phone: String(form.get("phone") ?? "").slice(0, 16), problem: problem ?? "", when };
  const fail = (error: NonNullable<RequestState["error"]>): RequestState => ({ status: "error", error, values });

  if (name.length < 2) return fail("name");
  if (!phone) return fail("phone");
  if (!process.env.DB_NAME || !process.env.DB_USER) return fail("server");

  try {
    // the same phone may not send more than 5 requests in 10 minutes
    const [recent] = await db.query<RowDataPacket[]>(
      "SELECT COUNT(*) AS c FROM doctor_requests WHERE phone = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)",
      [phone],
    );
    if (Number(recent[0]?.c ?? 0) >= 5) return fail("busy");

    if (doctorId) {
      const [d] = await db.query<RowDataPacket[]>("SELECT id FROM doctors WHERE id = ? AND published = 1", [doctorId]);
      if (!d[0]) return fail("server");
    }
    await db.query<ResultSetHeader>(
      "INSERT INTO doctor_requests (doctor_id, patient_name, phone, district, problem, preferred_time) VALUES (?, ?, ?, ?, ?, ?)",
      [doctorId, name, phone, isDistrict(districtRaw) ? districtRaw : null, problem, PREFERRED.has(when) ? when : "any"],
    );
    return { status: "ok" };
  } catch (e) {
    console.error("[doctors] request failed:", (e as { code?: string }).code ?? (e as Error).message);
    return fail("server");
  }
}

/*
 * রিভিউ জমা: নাম + মোবাইল + তারকা (১–৫) + মতামত। সবসময় 'pending' — টিম অনুমোদন দিলে দেখা যায়।
 * একই নম্বর একই ডাক্তারের জন্য ৩০ দিনে একবার; ১০ মিনিটে সর্বোচ্চ ৩টি রিভিউ।
 * নম্বরটি দিয়ে দূঃখির মাধ্যমে এই ডাক্তারের সিরিয়াল হয়ে থাকলে visited_via_dukhee = 1।
 */
export type ReviewState = {
  status: "idle" | "ok" | "error";
  error?: "rating" | "name" | "phone" | "comment" | "duplicate" | "busy" | "server";
  values?: { rating: string; name: string; phone: string; comment: string };
};

export async function submitReview(_prev: ReviewState, form: FormData): Promise<ReviewState> {
  if (String(form.get("website") ?? "")) return { status: "ok" };

  const rating = Number(form.get("rating"));
  const name = String(form.get("name") ?? "").trim().slice(0, 120);
  const phone = normalizePhone(String(form.get("phone") ?? ""));
  const comment = String(form.get("comment") ?? "").trim().slice(0, 1000);
  const doctorId = Number(form.get("doctor_id"));

  const values = { rating: String(form.get("rating") ?? ""), name, phone: String(form.get("phone") ?? "").slice(0, 16), comment };
  const fail = (error: NonNullable<ReviewState["error"]>): ReviewState => ({ status: "error", error, values });

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return fail("rating");
  if (comment.length > 0 && comment.length < 5) return fail("comment");
  if (name.length < 2) return fail("name");
  if (!phone) return fail("phone");
  if (!Number.isInteger(doctorId) || doctorId <= 0) return fail("server");
  if (!process.env.DB_NAME || !process.env.DB_USER) return fail("server");

  try {
    const [d] = await db.query<RowDataPacket[]>("SELECT id FROM doctors WHERE id = ? AND published = 1", [doctorId]);
    if (!d[0]) return fail("server");

    const [recent] = await db.query<RowDataPacket[]>(
      "SELECT COUNT(*) AS c FROM reviews WHERE reviewer_phone = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)",
      [phone],
    );
    if (Number(recent[0]?.c ?? 0) >= 3) return fail("busy");

    const [dup] = await db.query<RowDataPacket[]>(
      "SELECT id FROM reviews WHERE reviewer_phone = ? AND doctor_id = ? AND status <> 'rejected' AND created_at > (NOW() - INTERVAL 30 DAY) LIMIT 1",
      [phone, doctorId],
    );
    if (dup[0]) return fail("duplicate");

    const [visit] = await db.query<RowDataPacket[]>(
      "SELECT id FROM doctor_requests WHERE phone = ? AND doctor_id = ? AND status IN ('booked','closed') LIMIT 1",
      [phone, doctorId],
    );

    await db.query<ResultSetHeader>(
      "INSERT INTO reviews (user_id, reviewer_name, reviewer_phone, doctor_id, rating, comment, visited_via_dukhee, status) VALUES (NULL, ?, ?, ?, ?, ?, ?, 'pending')",
      [name, phone, doctorId, rating, comment || null, visit[0] ? 1 : 0],
    );
    return { status: "ok" };
  } catch (e) {
    console.error("[doctors] review failed:", (e as { code?: string }).code ?? (e as Error).message);
    return fail("server");
  }
}
