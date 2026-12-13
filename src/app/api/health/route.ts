import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

// ডাটাবেস সংযোগ যাচাই। কোনো গোপন তথ্য ফেরত দেয় না।
export async function GET() {
  const started = Date.now();
  try {
    const [rows] = await db.query(
      "SELECT COUNT(*) AS tables FROM information_schema.tables WHERE table_schema = DATABASE()"
    );
    const tables = Number((rows as { tables: number }[])[0]?.tables ?? 0);
    return Response.json({ ok: true, database: "connected", tables, ms: Date.now() - started });
  } catch (err) {
    const code = (err as { code?: string }).code ?? "UNKNOWN";
    console.error("[health] DB error:", code);
    return Response.json({ ok: false, database: "error", code }, { status: 503 });
  }
}
