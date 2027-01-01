import type { RowDataPacket } from "mysql2";
import { db } from "./db";
import type { Lang } from "./i18n";

/*
 * স্বাস্থ্য পরামর্শ (ব্লগ) — পাবলিক পাতার জন্য শুধু পড়ার কুয়েরি; শুধু status='published' আর published_at <= এখন।
 * লেখা অ্যাডমিন প্যানেল থেকে আসবে। ইংরেজি লেখা না থাকলে বাংলাটাই দেখানো হয় (আর উল্টোটাও)।
 */
export const ARTICLE_CATEGORIES = ["general", "mother_child", "elderly", "nutrition", "diseases", "first_aid", "mental"] as const;
export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];
export const categoryLabel: Record<ArticleCategory, { en: string; bn: string }> = {
  general: { en: "General health", bn: "সাধারণ স্বাস্থ্য" },
  mother_child: { en: "Mother and child", bn: "মা ও শিশু" },
  elderly: { en: "Elderly care", bn: "বয়স্কদের যত্ন" },
  nutrition: { en: "Food and nutrition", bn: "খাবার ও পুষ্টি" },
  diseases: { en: "Common diseases", bn: "সাধারণ রোগ" },
  first_aid: { en: "First aid", bn: "প্রাথমিক চিকিৎসা" },
  mental: { en: "Mind and stress", bn: "মন ও দুশ্চিন্তা" },
};
export const isCategory = (v: unknown): v is ArticleCategory => ARTICLE_CATEGORIES.includes(v as ArticleCategory);

export type ArticleCard = { slug: string; category: ArticleCategory; title: string; summary: string; published_at: string; minutes: number };
export type Article = ArticleCard & { body: string; author_name: string; reviewed_by: string | null };

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);
const LIVE = "status = 'published' AND published_at IS NOT NULL AND published_at <= NOW()";
// পড়তে কত মিনিট — প্রতি মিনিটে ~১৮০ শব্দ
const minutesOf = (body: string) => Math.max(1, Math.round(String(body ?? "").trim().split(/\s+/).length / 180));
const pick = (lang: Lang, bn: string | null, en: string | null) => (lang === "en" ? en || bn : bn || en) ?? "";

type Row = RowDataPacket & { slug: string; category: ArticleCategory; title_bn: string; title_en: string | null; summary_bn: string; summary_en: string | null; body_bn: string; body_en: string | null; published_at: Date | string; author_name?: string; reviewed_by?: string | null };
const toCard = (lang: Lang, r: Row): ArticleCard => ({
  slug: r.slug, category: r.category,
  title: pick(lang, r.title_bn, r.title_en), summary: pick(lang, r.summary_bn, r.summary_en),
  published_at: new Date(r.published_at).toISOString(),
  minutes: minutesOf(pick(lang, r.body_bn, r.body_en)),
});
const COLS = "slug, category, title_bn, title_en, summary_bn, summary_en, body_bn, body_en, published_at";

export type ArticleList = { ok: true; items: ArticleCard[]; total: number; counts: Partial<Record<ArticleCategory, number>>; all: number } | { ok: false };

export async function listArticles(lang: Lang, opts: { category?: ArticleCategory | null; page?: number; perPage?: number }): Promise<ArticleList> {
  if (!dbReady()) return { ok: false };
  const per = Math.min(30, Math.max(1, opts.perPage ?? 9));
  const page = Math.max(1, Math.floor(opts.page ?? 1));
  const where = opts.category ? `${LIVE} AND category = ?` : LIVE;
  const args = opts.category ? [opts.category] : [];
  try {
    const [rows] = await db.query<Row[]>(`SELECT ${COLS} FROM articles WHERE ${where} ORDER BY published_at DESC, id DESC LIMIT ? OFFSET ?`, [...args, per, (page - 1) * per]);
    const [cnt] = await db.query<RowDataPacket[]>(`SELECT category, COUNT(*) AS c FROM articles WHERE ${LIVE} GROUP BY category`);
    const counts: Partial<Record<ArticleCategory, number>> = {};
    let all = 0;
    for (const c of cnt) { counts[c.category as ArticleCategory] = Number(c.c); all += Number(c.c); }
    return { ok: true, items: rows.map((r) => toCard(lang, r)), total: opts.category ? counts[opts.category] ?? 0 : all, counts, all };
  } catch (e) {
    console.error("[articles] list failed:", (e as { code?: string }).code ?? (e as Error).message);
    return { ok: false };
  }
}

export async function getArticle(lang: Lang, slug: string): Promise<{ article: Article; related: ArticleCard[] } | null> {
  if (!dbReady() || !/^[a-z0-9-]{1,160}$/.test(slug)) return null;
  try {
    const [rows] = await db.query<Row[]>(`SELECT ${COLS}, author_name, reviewed_by FROM articles WHERE slug = ? AND ${LIVE} LIMIT 1`, [slug]);
    const r = rows[0];
    if (!r) return null;
    const [rel] = await db.query<Row[]>(`SELECT ${COLS} FROM articles WHERE ${LIVE} AND category = ? AND slug <> ? ORDER BY published_at DESC LIMIT 3`, [r.category, slug]);
    return {
      article: { ...toCard(lang, r), body: pick(lang, r.body_bn, r.body_en), author_name: r.author_name ?? "", reviewed_by: r.reviewed_by ?? null },
      related: rel.map((x) => toCard(lang, x)),
    };
  } catch (e) {
    console.error("[articles] get failed:", (e as { code?: string }).code ?? (e as Error).message);
    return null;
  }
}

export const formatDate = (lang: Lang, iso: string) =>
  new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
