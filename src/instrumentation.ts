// সার্ভার চালু হওয়ার সময় একবার চলে: ডাটাবেস মাইগ্রেশন।
// মাইগ্রেশন ব্যর্থ হলেও সাইট চালু থাকবে; অবস্থা /api/health-এ দেখা যাবে।
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { runMigrations } = await import("./lib/migrate");
  try {
    await runMigrations();
  } catch (e) {
    console.error("[migrate] DB connection failed:", (e as { code?: string }).code ?? (e as Error).message);
  }
}
