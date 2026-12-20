"use server";

import { redirect } from "next/navigation";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { checkPassword, createSession, destroySession, hashPassword, safeNext } from "@/lib/auth";
import { normalizePhone } from "@/lib/phone";

export type AuthState = {
  error?: "name" | "phone" | "password" | "confirm" | "exists" | "wrong" | "busy" | "server";
  values?: { name?: string; phone?: string };
};

const ready = () => Boolean(process.env.DB_NAME && process.env.DB_USER && process.env.AUTH_SECRET);

export async function register(_prev: AuthState, form: FormData): Promise<AuthState> {
  const name = String(form.get("name") ?? "").trim().slice(0, 120);
  const phoneRaw = String(form.get("phone") ?? "").slice(0, 16);
  const phone = normalizePhone(phoneRaw);
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  const next = safeNext(form.get("next"));
  const values = { name, phone: phoneRaw };

  if (name.length < 2) return { error: "name", values };
  if (!phone) return { error: "phone", values };
  if (password.length < 8 || password.length > 72) return { error: "password", values };
  if (password !== confirm) return { error: "confirm", values };
  if (!ready()) return { error: "server", values };

  try {
    const [exists] = await db.query<RowDataPacket[]>("SELECT id FROM users WHERE phone = ? LIMIT 1", [phone]);
    if (exists[0]) return { error: "exists", values };
    const [res] = await db.query<ResultSetHeader>(
      "INSERT INTO users (name, phone, password_hash, role) VALUES (?, ?, ?, 'patient')",
      [name, phone, await hashPassword(password)],
    );
    await createSession(res.insertId);
  } catch (e) {
    if ((e as { code?: string }).code === "ER_DUP_ENTRY") return { error: "exists", values };
    console.error("[auth] register failed:", (e as { code?: string }).code ?? (e as Error).message);
    return { error: "server", values };
  }
  redirect(next);
}

export async function login(_prev: AuthState, form: FormData): Promise<AuthState> {
  const phoneRaw = String(form.get("phone") ?? "").slice(0, 16);
  const phone = normalizePhone(phoneRaw);
  const password = String(form.get("password") ?? "");
  const next = safeNext(form.get("next"));
  const values = { phone: phoneRaw };

  if (!phone) return { error: "phone", values };
  if (!password) return { error: "wrong", values };
  if (!ready()) return { error: "server", values };

  try {
    // ১৫ মিনিটে ৮ বার ভুল হলে কিছুক্ষণ বন্ধ
    const [fails] = await db.query<RowDataPacket[]>(
      "SELECT COUNT(*) AS c FROM login_attempts WHERE phone = ? AND ok = 0 AND created_at > (NOW() - INTERVAL 15 MINUTE)",
      [phone],
    );
    if (Number(fails[0]?.c ?? 0) >= 8) return { error: "busy", values };

    const [rows] = await db.query<RowDataPacket[]>("SELECT id, password_hash FROM users WHERE phone = ? LIMIT 1", [phone]);
    const u = rows[0];
    const ok = u ? await checkPassword(password, String(u.password_hash)) : false;
    await db.query("INSERT INTO login_attempts (phone, ok) VALUES (?, ?)", [phone, ok ? 1 : 0]);
    if (!u || !ok) return { error: "wrong", values };
    await createSession(Number(u.id));
  } catch (e) {
    console.error("[auth] login failed:", (e as { code?: string }).code ?? (e as Error).message);
    return { error: "server", values };
  }
  redirect(next);
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/");
}
