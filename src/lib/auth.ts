import { createHmac, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { db } from "./db";

/*
 * নিজস্ব লগইন — বাইরের কোনো অথ সার্ভিস নয়।
 * - পাসওয়ার্ড bcrypt (cost 12) হ্যাশ।
 * - লগইনে ৩২ বাইটের এলোমেলো টোকেন httpOnly কুকিতে; ডাটাবেসে শুধু HMAC-SHA256(AUTH_SECRET, টোকেন)।
 * - ভূমিকা (role) সবসময় সার্ভারে ডাটাবেস থেকে পড়া হয়, কুকি থেকে নয়।
 */

export const SESSION_COOKIE = "dk_session";
const SESSION_DAYS = 30;

export type User = { id: number; name: string; phone: string; role: "patient" | "doctor" | "hospital" | "nurse" | "admin" };

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);

function tokenHash(token: string): string {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) throw new Error("AUTH_SECRET is missing or too short");
  return createHmac("sha256", secret).update(token).digest("hex");
}

export const hashPassword = (pw: string) => bcrypt.hash(pw, 12);
export const checkPassword = (pw: string, hash: string) => bcrypt.compare(pw, hash);

export async function createSession(userId: number): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  await db.query<ResultSetHeader>(
    "INSERT INTO sessions (user_id, token_hash, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL ? DAY))",
    [userId, tokenHash(token), SESSION_DAYS],
  );
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

/** বর্তমানে লগইন করা মানুষ (না থাকলে null)। প্রতিবার ডাটাবেস দেখে। */
export async function getCurrentUser(): Promise<User | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || token.length > 100 || !dbReady() || !process.env.AUTH_SECRET) return null;
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT u.id, u.name, u.phone, u.role FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > NOW() LIMIT 1`,
      [tokenHash(token)],
    );
    const r = rows[0];
    return r ? { id: Number(r.id), name: r.name, phone: r.phone, role: r.role } : null;
  } catch {
    return null;
  }
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token && dbReady() && process.env.AUTH_SECRET) {
    try { await db.query("UPDATE sessions SET expires_at = NOW() WHERE token_hash = ?", [tokenHash(token)]); } catch { /* ignore */ }
  }
  jar.delete(SESSION_COOKIE);
}

/** লগইনের পরে কোথায় যাবে — শুধু নিজের সাইটের পথ (খোলা redirect নয়) */
export function safeNext(raw: unknown): string {
  const s = typeof raw === "string" ? raw : "";
  return s.startsWith("/") && !s.startsWith("//") && !s.startsWith("/\\") && s.length < 300 ? s : "/";
}
