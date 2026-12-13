import { db } from "@/lib/db";
import { getMigrationStatus } from "@/lib/migrate";

export const dynamic = "force-dynamic";

// ডাটাবেস সংযোগ ও মাইগ্রেশনের অবস্থা। কোনো গোপন তথ্য ফেরত দেয় না।
export async function GET() {
  const started = Date.now();
  const m = getMigrationStatus();
  const migrations = m
    ? { ok: m.ok, total: m.total, appliedNow: m.applied, error: m.error ?? null }
    : { ok: false, error: "not run yet" };
  try {
    const [rows] = await db.query(
      "SELECT COUNT(*) AS tables FROM information_schema.tables WHERE table_schema = DATABASE()"
    );
    const tables = Number((rows as { tables: number }[])[0]?.tables ?? 0);
    return Response.json({ ok: true, database: "connected", tables, migrations, ms: Date.now() - started });
  } catch (err) {
    const code = (err as { code?: string }).code ?? "UNKNOWN";
    console.error("[health] DB error:", code);
    return Response.json({ ok: false, database: "error", code, migrations }, { status: 503 });
  }
}
