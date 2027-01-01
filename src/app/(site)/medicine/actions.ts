"use server";

import type { RowDataPacket, ResultSetHeader } from "mysql2";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getLang } from "@/lib/lang";
import { isDistrict } from "@/lib/districts";
import { normalizePhone } from "@/lib/phone";
import { medicinesByIds, type MedicineCard } from "@/lib/medicines";
import { MAX_LINES, MAX_QTY } from "@/lib/medicineMeta";

/*
 * ওষুধের অর্ডার। দাম, স্টক আর "প্রেসক্রিপশন লাগবে কি না" সবসময় ডাটাবেস থেকে — ব্রাউজারের পাঠানো দাম মানা হয় না।
 * প্রেসক্রিপশনের ওষুধ থাকলে প্রেসক্রিপশনের ছবি বাধ্যতামূলক (JPG/PNG/WebP, ≤৩MB, ফাইলের শুরুর বাইট দেখে যাচাই)।
 * অনলাইন পেমেন্ট নেই — ওষুধ হাতে পেয়ে টাকা। একই নম্বর থেকে ১০ মিনিটে ৩টির বেশি অর্ডার নয়।
 */

/** কার্টের ওষুধগুলোর এখনকার নাম/দাম/স্টক — কার্ট পাতা এটা দিয়ে দেখায় */
export async function cartLookup(ids: number[]): Promise<MedicineCard[] | null> {
  try {
    return await medicinesByIds(await getLang(), Array.isArray(ids) ? ids.map(Number).slice(0, MAX_LINES) : []);
  } catch {
    return null;
  }
}

export type OrderState = {
  status: "idle" | "ok" | "error";
  error?: "empty" | "changed" | "name" | "phone" | "district" | "address" | "rx" | "rxType" | "rxSize" | "busy" | "server";
  orderId?: number;
  total?: number;
  values?: Record<string, string>;
};

function sniffImage(b: Buffer): string | null {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  return null;
}

export async function placeOrder(_prev: OrderState, form: FormData): Promise<OrderState> {
  if (String(form.get("website") ?? "")) return { status: "ok" }; // honeypot
  const g = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const values = { name: g("name", 120), phone: g("phone", 16), district: g("district", 60), address: g("address", 300), note: g("note", 500) };
  const fail = (error: NonNullable<OrderState["error"]>): OrderState => ({ status: "error", error, values });

  // কার্ট: [{id, qty}]
  let lines: { id: number; qty: number }[] = [];
  try {
    const raw = JSON.parse(g("items", 4000)) as unknown;
    if (Array.isArray(raw)) {
      const m = new Map<number, number>();
      for (const x of raw.slice(0, MAX_LINES)) {
        const id = Number((x as { id?: unknown }).id), qty = Math.floor(Number((x as { qty?: unknown }).qty));
        if (Number.isInteger(id) && id > 0 && qty >= 1) m.set(id, Math.min(MAX_QTY, (m.get(id) ?? 0) + qty));
      }
      lines = [...m].map(([id, qty]) => ({ id, qty }));
    }
  } catch { /* খারাপ JSON = খালি কার্ট */ }
  if (lines.length === 0) return fail("empty");
  if (values.name.length < 2) return fail("name");
  const phone = normalizePhone(values.phone);
  if (!phone) return fail("phone");
  if (!isDistrict(values.district)) return fail("district");
  if (values.address.length < 5) return fail("address");
  if (!process.env.DB_NAME || !process.env.DB_USER) return fail("server");

  try {
    const meds = await medicinesByIds("en", lines.map((l) => l.id));
    const byId = new Map(meds.map((m) => [m.id, m]));
    if (lines.some((l) => !byId.get(l.id)?.inStock)) return fail("changed");
    const rxNeeded = lines.some((l) => byId.get(l.id)!.rx);

    let rx: { buf: Buffer; mime: string } | null = null;
    const file = form.get("prescription");
    if (file instanceof File && file.size > 0) {
      if (file.size > 3 * 1024 * 1024) return fail("rxSize");
      const buf = Buffer.from(await file.arrayBuffer());
      const mime = sniffImage(buf);
      if (!mime) return fail("rxType");
      rx = { buf, mime };
    }
    if (rxNeeded && !rx) return fail("rx");

    const [recent] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM medicine_orders WHERE phone = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)", [phone]);
    if (Number(recent[0]?.c ?? 0) >= 3) return fail("busy");

    const rows = lines.map((l) => { const m = byId.get(l.id)!; return { m, qty: l.qty, total: Math.round(m.price * l.qty * 100) / 100 }; });
    const total = Math.round(rows.reduce((s, r) => s + r.total, 0) * 100) / 100;
    const user = await getCurrentUser().catch(() => null);

    const conn = await db.getConnection();
    try {
      await conn.beginTransaction();
      const [res] = await conn.query<ResultSetHeader>(
        "INSERT INTO medicine_orders (user_id, contact_name, phone, district, address, note, items_total, rx_needed, prescription, prescription_mime) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [user?.id ?? null, values.name, phone, values.district, values.address, values.note || null, total, rxNeeded ? 1 : 0, rx?.buf ?? null, rx?.mime ?? null],
      );
      for (const r of rows) {
        const label = [r.m.name, r.m.strength, `(${r.m.pack})`].filter(Boolean).join(" ").slice(0, 200);
        await conn.query("INSERT INTO medicine_order_items (order_id, medicine_id, name, unit_price, qty, line_total) VALUES (?, ?, ?, ?, ?, ?)", [res.insertId, r.m.id, label, r.m.price, r.qty, r.total]);
      }
      await conn.commit();
      return { status: "ok", orderId: res.insertId, total };
    } catch (e) {
      await conn.rollback().catch(() => {});
      throw e;
    } finally {
      conn.release();
    }
  } catch (e) {
    console.error("[medicine] order failed:", (e as { code?: string }).code ?? (e as Error).message);
    return fail("server");
  }
}
