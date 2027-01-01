import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

/*
 * লেখকের ছবি — শুধু যার অন্তত একটা লেখা প্রকাশ হয়েছে তার ছবি দেখায় (অনুমোদনের আগে ছবি প্রকাশ্য নয়);
 * নিজের ছবি নিজে সবসময় দেখতে পারেন (লেখার পাতায়)।
 */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0 || !process.env.DB_NAME) return new Response("Not found", { status: 404 });
  try {
    const self = (await getCurrentUser())?.id === id;
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT ap.photo, ap.photo_mime FROM author_profiles ap
       WHERE ap.user_id = ? AND ap.photo IS NOT NULL
         AND (? OR EXISTS (SELECT 1 FROM articles a WHERE a.author_id = ap.user_id AND a.status = 'published' AND a.published_at <= NOW()))`, [id, self ? 1 : 0]);
    const r = rows[0];
    if (!r) return new Response("Not found", { status: 404 });
    return new Response(new Uint8Array(r.photo as Buffer), {
      headers: { "Content-Type": String(r.photo_mime), "Cache-Control": self ? "private, no-store" : "public, max-age=3600", "X-Content-Type-Options": "nosniff" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
