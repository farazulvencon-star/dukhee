import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";

// ওষুধের ছবি — শুধু published ওষুধের
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0 || !process.env.DB_NAME) return new Response("Not found", { status: 404 });
  try {
    const [rows] = await db.query<RowDataPacket[]>("SELECT photo, photo_mime FROM medicines WHERE id = ? AND published = 1 AND photo IS NOT NULL", [id]);
    const r = rows[0];
    if (!r) return new Response("Not found", { status: 404 });
    return new Response(new Uint8Array(r.photo as Buffer), { headers: { "Content-Type": String(r.photo_mime), "Cache-Control": "public, max-age=3600", "X-Content-Type-Options": "nosniff" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
