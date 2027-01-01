import type { RowDataPacket } from "mysql2";
import { db } from "./db";
import type { Lang } from "./i18n";

/*
 * স্বাস্থ্য পরামর্শ (ব্লগ) — পাবলিক পাতার জন্য শুধু পড়ার কুয়েরি; শুধু status='published' আর published_at <= এখন।
 * লেখা অ্যাডমিন প্যানেল থেকে আসবে। ইংরেজি লেখা না থাকলে বাংলাটাই দেখানো হয় (আর উল্টোটাও)।
 */
import { ARTICLE_CATEGORIES, categoryLabel, isCategory, type ArticleCategory } from "./articleCategories";
export { ARTICLE_CATEGORIES, categoryLabel, isCategory, type ArticleCategory };

export type ArticleCard = { slug: string; category: ArticleCategory; title: string; summary: string; published_at: string; minutes: number; author: string };
export type Author = { name: string; identity: string | null; bio: string | null; photoId: number | null };
export type Comment = { id: number; name: string; body: string; created_at: string };
export type Article = ArticleCard & {
  id: number; body: string; reviewed_by: string | null; authorInfo: Author; authorId: number | null;
  rating: { avg: number | null; count: number; mine: number | null }; comments: Comment[];
};

const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);
const LIVE = "a.status = 'published' AND a.published_at IS NOT NULL AND a.published_at <= NOW()";
// পড়তে কত মিনিট — প্রতি মিনিটে ~১৮০ শব্দ
const minutesOf = (body: string) => Math.max(1, Math.round(String(body ?? "").trim().split(/\s+/).length / 180));
const pick = (lang: Lang, bn: string | null, en: string | null) => (lang === "en" ? en || bn : bn || en) ?? "";

type Row = RowDataPacket & { id: number; author_id: number | null; author: string; slug: string; category: ArticleCategory; title_bn: string; title_en: string | null; summary_bn: string; summary_en: string | null; body_bn: string; body_en: string | null; published_at: Date | string; author_name?: string; reviewed_by?: string | null };
const toCard = (lang: Lang, r: Row): ArticleCard => ({
  slug: r.slug, category: r.category,
  title: pick(lang, r.title_bn, r.title_en), summary: pick(lang, r.summary_bn, r.summary_en),
  published_at: new Date(r.published_at).toISOString(),
  minutes: minutesOf(pick(lang, r.body_bn, r.body_en)),
  author: r.author,
});
// লেখকের নাম: ইউজারের লেখক-প্রোফাইল থাকলে সেই নাম, না থাকলে লেখায় রাখা নাম
const COLS = "a.id, a.author_id, a.slug, a.category, a.title_bn, a.title_en, a.summary_bn, a.summary_en, a.body_bn, a.body_en, a.published_at, COALESCE(ap.display_name, a.author_name) AS author";
const FROM = "articles a LEFT JOIN author_profiles ap ON ap.user_id = a.author_id";

export type ArticleList = { ok: true; items: ArticleCard[]; total: number; counts: Partial<Record<ArticleCategory, number>>; all: number } | { ok: false };

export async function listArticles(lang: Lang, opts: { category?: ArticleCategory | null; page?: number; perPage?: number }): Promise<ArticleList> {
  if (!dbReady()) return { ok: false };
  const per = Math.min(30, Math.max(1, opts.perPage ?? 9));
  const page = Math.max(1, Math.floor(opts.page ?? 1));
  const where = opts.category ? `${LIVE} AND a.category = ?` : LIVE;
  const args = opts.category ? [opts.category] : [];
  try {
    const [rows] = await db.query<Row[]>(`SELECT ${COLS} FROM ${FROM} WHERE ${where} ORDER BY a.published_at DESC, a.id DESC LIMIT ? OFFSET ?`, [...args, per, (page - 1) * per]);
    const [cnt] = await db.query<RowDataPacket[]>(`SELECT a.category, COUNT(*) AS c FROM articles a WHERE ${LIVE} GROUP BY a.category`);
    const counts: Partial<Record<ArticleCategory, number>> = {};
    let all = 0;
    for (const c of cnt) { counts[c.category as ArticleCategory] = Number(c.c); all += Number(c.c); }
    return { ok: true, items: rows.map((r) => toCard(lang, r)), total: opts.category ? counts[opts.category] ?? 0 : all, counts, all };
  } catch (e) {
    console.error("[articles] list failed:", (e as { code?: string }).code ?? (e as Error).message);
    return { ok: false };
  }
}

export async function getArticle(lang: Lang, slug: string, viewerId?: number | null): Promise<{ article: Article; related: ArticleCard[] } | null> {
  if (!dbReady() || !/^[a-z0-9-]{1,160}$/.test(slug)) return null;
  try {
    const [rows] = await db.query<Row[]>(
      `SELECT ${COLS}, a.reviewed_by, ap.identity, ap.bio, (ap.photo IS NOT NULL) AS has_photo FROM ${FROM} WHERE a.slug = ? AND ${LIVE} LIMIT 1`, [slug]);
    const r = rows[0];
    if (!r) return null;
    const [rel] = await db.query<Row[]>(`SELECT ${COLS} FROM ${FROM} WHERE ${LIVE} AND a.category = ? AND a.slug <> ? ORDER BY a.published_at DESC LIMIT 3`, [r.category, slug]);
    const [rt] = await db.query<RowDataPacket[]>("SELECT AVG(rating) AS avg, COUNT(*) AS c FROM article_ratings WHERE article_id = ?", [r.id]);
    let mine: number | null = null;
    if (viewerId) {
      const [m] = await db.query<RowDataPacket[]>("SELECT rating FROM article_ratings WHERE article_id = ? AND user_id = ?", [r.id, viewerId]);
      mine = m[0] ? Number(m[0].rating) : null;
    }
    // মন্তব্যকারীর নাম: লেখক-প্রোফাইল থাকলে সেই নাম, নাহলে অ্যাকাউন্টের নাম। ফোন নম্বর কখনো নয়।
    const [cm] = await db.query<RowDataPacket[]>(
      `SELECT c.id, c.body, c.created_at, COALESCE(ap.display_name, u.name) AS name FROM article_comments c
       JOIN users u ON u.id = c.user_id LEFT JOIN author_profiles ap ON ap.user_id = c.user_id
       WHERE c.article_id = ? AND c.status = 'visible' ORDER BY c.created_at DESC, c.id DESC LIMIT 100`, [r.id]);
    const count = Number(rt[0]?.c ?? 0);
    return {
      article: {
        ...toCard(lang, r), id: Number(r.id), authorId: r.author_id ? Number(r.author_id) : null,
        body: pick(lang, r.body_bn, r.body_en), reviewed_by: r.reviewed_by ?? null,
        authorInfo: { name: r.author, identity: r.identity ?? null, bio: r.bio ?? null, photoId: r.author_id && Number(r.has_photo) ? Number(r.author_id) : null },
        rating: { avg: count ? Number(rt[0].avg) : null, count, mine },
        comments: cm.map((c) => ({ id: Number(c.id), name: String(c.name), body: String(c.body), created_at: new Date(c.created_at).toISOString() })),
      },
      related: rel.map((x) => toCard(lang, x)),
    };
  } catch (e) {
    console.error("[articles] get failed:", (e as { code?: string }).code ?? (e as Error).message);
    return null;
  }
}

/** নিজের লেখার অবস্থা (লেখার পাতায় দেখানোর জন্য) */
export type MyArticle = { id: number; slug: string; title: string; status: "draft" | "pending" | "published" | "rejected"; note: string | null; created_at: string };
export async function myArticles(userId: number): Promise<MyArticle[]> {
  if (!dbReady()) return [];
  try {
    const [rows] = await db.query<RowDataPacket[]>("SELECT id, slug, title_bn, status, admin_note, created_at FROM articles WHERE author_id = ? ORDER BY created_at DESC LIMIT 50", [userId]);
    return rows.map((r) => ({ id: Number(r.id), slug: r.slug, title: r.title_bn, status: r.status, note: r.admin_note ?? null, created_at: new Date(r.created_at).toISOString() }));
  } catch {
    return [];
  }
}

export type AuthorProfile = { display_name: string; identity: string; bio: string | null; hasPhoto: boolean };
export async function getAuthorProfile(userId: number): Promise<AuthorProfile | null> {
  if (!dbReady()) return null;
  try {
    const [rows] = await db.query<RowDataPacket[]>("SELECT display_name, identity, bio, (photo IS NOT NULL) AS has_photo FROM author_profiles WHERE user_id = ?", [userId]);
    const r = rows[0];
    return r ? { display_name: r.display_name, identity: r.identity, bio: r.bio ?? null, hasPhoto: Boolean(Number(r.has_photo)) } : null;
  } catch {
    return null;
  }
}

export const formatDate = (lang: Lang, iso: string) =>
  new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
