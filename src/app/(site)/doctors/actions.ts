"use server";

import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { isDistrict } from "@/lib/districts";
import { normalizePhone } from "@/lib/phone";
import { getCurrentUser } from "@/lib/auth";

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
  const hospitalIdRaw = Number(form.get("hospital_id"));
  const hospitalId = !doctorId && Number.isInteger(hospitalIdRaw) && hospitalIdRaw > 0 ? hospitalIdRaw : null;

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
    if (hospitalId) {
      const [h] = await db.query<RowDataPacket[]>("SELECT id FROM hospitals WHERE id = ? AND published = 1", [hospitalId]);
      if (!h[0]) return fail("server");
    }
    await db.query<ResultSetHeader>(
      "INSERT INTO doctor_requests (doctor_id, hospital_id, patient_name, phone, district, problem, preferred_time) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [doctorId, hospitalId, name, phone, isDistrict(districtRaw) ? districtRaw : null, problem, PREFERRED.has(when) ? when : "any"],
    );
    return { status: "ok" };
  } catch (e) {
    console.error("[doctors] request failed:", (e as { code?: string }).code ?? (e as Error).message);
    return fail("server");
  }
}

/*
 * রিভিউ জমা — অবশ্যই লগইন থাকতে হবে (ইউজারের সিদ্ধান্ত)।
 * তারকা (১–৫) + মতামত + প্রমাণ (ছবি/ভিডিও, ঐচ্ছিক)। সবসময় 'pending' — অ্যাডমিন অনুমোদন দিলে রিভিউ প্রকাশ্য হয়,
 * কিন্তু প্রমাণ কখনো প্রকাশ্য নয়: review_proofs/chunks-এ থাকে, শুধু অ্যাডমিন দেখবে।
 * একই অ্যাকাউন্ট একই ডাক্তারে ৩০ দিনে একবার; ১০ মিনিটে ৩টির বেশি নয়।
 * অ্যাকাউন্টের নম্বরে দূঃখির মাধ্যমে ওই ডাক্তারের সিরিয়াল থাকলে visited_via_dukhee = 1।
 */
export type ReviewState = {
  status: "idle" | "ok" | "error";
  error?: "login" | "rating" | "comment" | "fileType" | "fileSize" | "fileCount" | "duplicate" | "busy" | "server";
  values?: { rating: string; comment: string };
};

const MAX_FILES = 3;
const MAX_IMAGE = 8 * 1024 * 1024;
const MAX_VIDEO = 30 * 1024 * 1024;
const MAX_TOTAL = 40 * 1024 * 1024;
const CHUNK = 512 * 1024;

// ফাইলের ভেতরের প্রথম বাইট দেখে আসল ধরন চেনা (নাম বা ব্রাউজারের কথায় বিশ্বাস নয়)
function sniff(b: Buffer): { kind: "image" | "video"; mime: string } | null {
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { kind: "image", mime: "image/jpeg" };
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { kind: "image", mime: "image/png" };
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return { kind: "image", mime: "image/webp" };
  if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return { kind: "video", mime: "video/webm" };
  if (b.toString("ascii", 4, 8) === "ftyp") {
    const brand = b.toString("ascii", 8, 12);
    if (["heic", "heix", "hevc", "heim", "heis", "mif1", "msf1"].includes(brand)) return { kind: "image", mime: "image/heic" };
    if (brand.startsWith("qt")) return { kind: "video", mime: "video/quicktime" };
    if (brand.startsWith("3g")) return { kind: "video", mime: "video/3gpp" };
    return { kind: "video", mime: "video/mp4" };
  }
  return null;
}

export async function submitReview(_prev: ReviewState, form: FormData): Promise<ReviewState> {
  const rating = Number(form.get("rating"));
  const comment = String(form.get("comment") ?? "").trim().slice(0, 1000);
  // রিভিউ ডাক্তারের জন্য (doctor_id) অথবা হাসপাতালের জন্য (hospital_id) — একটাই
  const hospitalId = Number(form.get("hospital_id"));
  const isHospital = Number.isInteger(hospitalId) && hospitalId > 0;
  const targetId = isHospital ? hospitalId : Number(form.get("doctor_id"));
  const col = isHospital ? "hospital_id" : "doctor_id"; // শুধু এই দুটি স্থির নাম, ইউজারের লেখা নয়
  const values = { rating: String(form.get("rating") ?? ""), comment };
  const fail = (error: NonNullable<ReviewState["error"]>): ReviewState => ({ status: "error", error, values });

  const user = await getCurrentUser();
  if (!user) return fail("login");
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return fail("rating");
  if (comment.length > 0 && comment.length < 5) return fail("comment");
  if (!Number.isInteger(targetId) || targetId <= 0) return fail("server");

  // প্রমাণ ফাইল যাচাই
  const files = form.getAll("proof").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_FILES) return fail("fileCount");
  const proofs: { kind: "image" | "video"; mime: string; name: string; buf: Buffer }[] = [];
  let total = 0;
  for (const f of files) {
    total += f.size;
    if (total > MAX_TOTAL || f.size > MAX_VIDEO) return fail("fileSize");
    const buf = Buffer.from(await f.arrayBuffer());
    const type = sniff(buf);
    if (!type) return fail("fileType");
    if (type.kind === "image" && f.size > MAX_IMAGE) return fail("fileSize");
    proofs.push({ ...type, name: f.name.replace(/[^\p{L}\p{N}._ -]/gu, "").slice(0, 200), buf });
  }

  const conn = await db.getConnection();
  try {
    const [d] = await conn.query<RowDataPacket[]>(`SELECT id FROM ${isHospital ? "hospitals" : "doctors"} WHERE id = ? AND published = 1`, [targetId]);
    if (!d[0]) return fail("server");

    const [recent] = await conn.query<RowDataPacket[]>(
      "SELECT COUNT(*) AS c FROM reviews WHERE user_id = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)",
      [user.id],
    );
    if (Number(recent[0]?.c ?? 0) >= 3) return fail("busy");

    const [dup] = await conn.query<RowDataPacket[]>(
      `SELECT id FROM reviews WHERE user_id = ? AND ${col} = ? AND status <> 'rejected' AND created_at > (NOW() - INTERVAL 30 DAY) LIMIT 1`,
      [user.id, targetId],
    );
    if (dup[0]) return fail("duplicate");

    const [visit] = await conn.query<RowDataPacket[]>(
      `SELECT id FROM doctor_requests WHERE phone = ? AND ${col} = ? AND status IN ('booked','closed') LIMIT 1`,
      [user.phone, targetId],
    );

    await conn.beginTransaction();
    const [res] = await conn.query<ResultSetHeader>(
      `INSERT INTO reviews (user_id, reviewer_name, reviewer_phone, ${col}, rating, comment, visited_via_dukhee, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [user.id, user.name, user.phone, targetId, rating, comment || null, visit[0] ? 1 : 0],
    );
    for (const p of proofs) {
      const [pr] = await conn.query<ResultSetHeader>(
        "INSERT INTO review_proofs (review_id, kind, mime, file_name, size_bytes) VALUES (?, ?, ?, ?, ?)",
        [res.insertId, p.kind, p.mime, p.name || null, p.buf.length],
      );
      for (let i = 0, seq = 0; i < p.buf.length; i += CHUNK, seq++) {
        await conn.query("INSERT INTO review_proof_chunks (proof_id, seq, data) VALUES (?, ?, ?)", [pr.insertId, seq, p.buf.subarray(i, i + CHUNK)]);
      }
    }
    await conn.commit();
    return { status: "ok" };
  } catch (e) {
    try { await conn.rollback(); } catch { /* ignore */ }
    console.error("[doctors] review failed:", (e as { code?: string }).code ?? (e as Error).message);
    return fail("server");
  } finally {
    conn.release();
  }
}
