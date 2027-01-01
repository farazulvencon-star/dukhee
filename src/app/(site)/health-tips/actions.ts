"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { isCategory } from "@/lib/articleCategories";

/*
 * স্বাস্থ্য পরামর্শ — ইউজারের কাজ (সবগুলোতে লগইন লাগে, সার্ভারে যাচাই):
 * - submitArticle: লেখক-পরিচয় (নাম, পরিচয়, ছবি) + লেখা → status 'pending'; অ্যাডমিন অনুমোদন দিলে প্রকাশ।
 * - rateArticle: ১-৫ তারকা, একজন একবার (আবার দিলে বদলায়); নিজের লেখায় নয়।
 * - postComment: মন্তব্য সাথে সাথে দেখা যায়; অ্যাডমিন লুকাতে পারবে (status 'hidden')।
 */
const dbReady = () => Boolean(process.env.DB_NAME && process.env.DB_USER);
const MAX_PHOTO = 1_500_000;

function sniffImage(b: Buffer): string | null {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  return null;
}

export type WriteState = {
  status: "idle" | "ok" | "error";
  error?: "login" | "name" | "identity" | "bio" | "photo" | "photoType" | "photoSize" | "category" | "title" | "summary" | "body" | "agree" | "busy" | "server";
  values?: Record<string, string>;
};

export async function submitArticle(_prev: WriteState, form: FormData): Promise<WriteState> {
  const g = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const values = { name: g("name", 120), identity: g("identity", 160), bio: g("bio", 500), category: g("category", 20), title: g("title", 200), summary: g("summary", 400), body: String(form.get("body") ?? "").trim().slice(0, 60000) };
  const fail = (error: NonNullable<WriteState["error"]>): WriteState => ({ status: "error", error, values });

  const user = await getCurrentUser();
  if (!user) return fail("login");
  if (!dbReady()) return fail("server");
  if (values.name.length < 2) return fail("name");
  if (values.identity.length < 3) return fail("identity");

  const file = form.get("photo");
  let photo: { buf: Buffer; mime: string } | null = null;
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_PHOTO) return fail("photoSize");
    const buf = Buffer.from(await file.arrayBuffer());
    const mime = sniffImage(buf);
    if (!mime) return fail("photoType");
    photo = { buf, mime };
  }
  if (!isCategory(values.category)) return fail("category");
  if (values.title.length < 8) return fail("title");
  if (values.summary.length < 20) return fail("summary");
  if (values.body.length < 300) return fail("body");
  if (form.get("agree") !== "yes") return fail("agree");

  try {
    const [prof] = await db.query<RowDataPacket[]>("SELECT (photo IS NOT NULL) AS has_photo FROM author_profiles WHERE user_id = ?", [user.id]);
    if (!photo && !Number(prof[0]?.has_photo ?? 0)) return fail("photo");
    const [recent] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM articles WHERE author_id = ? AND created_at > (NOW() - INTERVAL 1 DAY)", [user.id]);
    if (Number(recent[0]?.c ?? 0) >= 3) return fail("busy");

    if (photo) {
      await db.query(
        `INSERT INTO author_profiles (user_id, display_name, identity, bio, photo, photo_mime) VALUES (?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE display_name = VALUES(display_name), identity = VALUES(identity), bio = VALUES(bio), photo = VALUES(photo), photo_mime = VALUES(photo_mime)`,
        [user.id, values.name, values.identity, values.bio || null, photo.buf, photo.mime]);
    } else {
      await db.query("UPDATE author_profiles SET display_name = ?, identity = ?, bio = ? WHERE user_id = ?", [values.name, values.identity, values.bio || null, user.id]);
    }
    const slug = `lekha-${randomBytes(5).toString("hex")}`;
    await db.query<ResultSetHeader>(
      `INSERT INTO articles (slug, category, title_bn, summary_bn, body_bn, author_name, author_id, status, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?)`,
      [slug, values.category, values.title, values.summary, values.body, values.name, user.id, user.id]);
    revalidatePath("/health-tips/write");
    return { status: "ok" };
  } catch (e) {
    console.error("[articles] submit failed:", (e as { code?: string }).code ?? (e as Error).message);
    return fail("server");
  }
}

export type RateState = { status: "idle" | "ok" | "error"; error?: "login" | "rating" | "own" | "server"; rating?: number };

export async function rateArticle(_prev: RateState, form: FormData): Promise<RateState> {
  const user = await getCurrentUser();
  if (!user) return { status: "error", error: "login" };
  const rating = Number(form.get("rating"));
  const id = Number(form.get("article_id"));
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { status: "error", error: "rating" };
  if (!Number.isInteger(id) || id <= 0 || !dbReady()) return { status: "error", error: "server" };
  try {
    const [a] = await db.query<RowDataPacket[]>("SELECT slug, author_id FROM articles WHERE id = ? AND status = 'published' AND published_at <= NOW()", [id]);
    if (!a[0]) return { status: "error", error: "server" };
    if (Number(a[0].author_id) === user.id) return { status: "error", error: "own" };
    await db.query("INSERT INTO article_ratings (article_id, user_id, rating) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE rating = VALUES(rating)", [id, user.id, rating]);
    revalidatePath(`/health-tips/${a[0].slug}`);
    return { status: "ok", rating };
  } catch (e) {
    console.error("[articles] rate failed:", (e as { code?: string }).code ?? (e as Error).message);
    return { status: "error", error: "server" };
  }
}

export type CommentState = { status: "idle" | "ok" | "error"; error?: "login" | "short" | "busy" | "server"; value?: string; n?: number };

export async function postComment(prev: CommentState, form: FormData): Promise<CommentState> {
  const body = String(form.get("body") ?? "").trim().slice(0, 1000);
  const id = Number(form.get("article_id"));
  const user = await getCurrentUser();
  if (!user) return { status: "error", error: "login", value: body };
  if (body.length < 2) return { status: "error", error: "short", value: body };
  if (!Number.isInteger(id) || id <= 0 || !dbReady()) return { status: "error", error: "server", value: body };
  try {
    const [a] = await db.query<RowDataPacket[]>("SELECT slug FROM articles WHERE id = ? AND status = 'published' AND published_at <= NOW()", [id]);
    if (!a[0]) return { status: "error", error: "server", value: body };
    const [recent] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM article_comments WHERE user_id = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)", [user.id]);
    if (Number(recent[0]?.c ?? 0) >= 5) return { status: "error", error: "busy", value: body };
    await db.query("INSERT INTO article_comments (article_id, user_id, body) VALUES (?, ?, ?)", [id, user.id, body]);
    revalidatePath(`/health-tips/${a[0].slug}`);
    return { status: "ok", n: (prev.n ?? 0) + 1 };
  } catch (e) {
    console.error("[articles] comment failed:", (e as { code?: string }).code ?? (e as Error).message);
    return { status: "error", error: "server", value: body };
  }
}
