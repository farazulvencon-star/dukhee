import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLang } from "@/lib/lang";
import { num } from "@/lib/i18n";
import { categoryLabel, formatDate, getArticle } from "@/lib/articles";
import ArticleBody from "@/components/articles/ArticleBody";
import { CommentForm, RateBox, ShareBox } from "@/components/articles/ArticleActions";
import { getCurrentUser } from "@/lib/auth";

/*
 * একটা স্বাস্থ্য পরামর্শ পড়ার পাতা — নার্স পাতার ফন্ট/কাঠামো; পড়ার জন্য সরু কলাম (max-w-3xl), আইকন নেই।
 * লেখক, যাচাইকারী ডাক্তার (থাকলে), তারিখ; নিচে "এটা চিকিৎসা নয়" কথা আর একই বিষয়ের আরো লেখা।
 */
const T = {
  en: {
    back: "Health Tips", min: (m: string) => `${m} min read`, by: "Written by", reviewed: "Checked by",
    noteT: "Please note", note: "This is general information, not treatment. For any serious problem see a registered doctor. In an emergency call 999.",
    moreT: "More on this topic", all: "See all articles", aboutT: "About the writer",
    commentsT: "Comments", noComments: "No comments yet. Be the first to write.", write: "Write for Health Tips",
  },
  bn: {
    back: "স্বাস্থ্য পরামর্শ", min: (m: string) => `${m} মিনিটে পড়া`, by: "লিখেছেন", reviewed: "দেখে দিয়েছেন",
    noteT: "মনে রাখুন", note: "এটা সাধারণ তথ্য, চিকিৎসা নয়। বড় কোনো সমস্যায় রেজিস্টার্ড ডাক্তার দেখান। জরুরি অবস্থায় ৯৯৯-এ ফোন করুন।",
    moreT: "এই বিষয়ে আরো লেখা", all: "সব লেখা দেখুন", aboutT: "লেখক সম্পর্কে",
    commentsT: "মন্তব্য", noComments: "এখনো কোনো মন্তব্য নেই। প্রথম মন্তব্যটা আপনিই লিখুন।", write: "আপনিও লিখুন",
  },
};
type P = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const lang = await getLang();
  const r = await getArticle(lang, (await params).slug);
  return r ? { title: r.article.title, description: r.article.summary } : { title: T[lang].back };
}

const W = "mx-auto max-w-6xl px-4";

export default async function ArticlePage({ params }: { params: P }) {
  const lang = await getLang();
  const t = T[lang];
  const slug = (await params).slug;
  const user = await getCurrentUser();
  const r = await getArticle(lang, slug, user?.id);
  if (!r) notFound();
  const loginHref = `/login?next=${encodeURIComponent(`/health-tips/${slug}`)}`;
  const { article: a, related } = r;

  return (
    <div>
      {/* ১. মাথা */}
      <section className="border-b border-border bg-[linear-gradient(180deg,var(--color-primary-soft)_0%,var(--color-surface)_100%)]">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
          <p className="text-sm">
            <Link href="/health-tips" className="text-muted transition hover:text-primary-ink">{t.back}</Link>
            <span aria-hidden className="mx-2 text-muted">/</span>
            <Link href={`/health-tips?cat=${a.category}#articles`} className="text-primary-ink">{categoryLabel[a.category][lang]}</Link>
          </p>
          <h1 className="mt-4 font-heading text-3xl font-medium leading-tight tracking-tight sm:text-5xl">{a.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{a.summary}</p>
          <dl className="mt-8 grid gap-4 border-t border-border pt-5 text-[0.95rem] sm:grid-cols-3">
            <div><dt className="text-sm text-muted">{t.by}</dt><dd className="mt-0.5">{a.author}</dd></div>
            {a.reviewed_by && <div><dt className="text-sm text-muted">{t.reviewed}</dt><dd className="mt-0.5">{a.reviewed_by}</dd></div>}
            <div><dt className="text-sm text-muted"><time dateTime={a.published_at}>{formatDate(lang, a.published_at)}</time></dt><dd className="mt-0.5">{t.min(num(lang, a.minutes))}</dd></div>
          </dl>
        </div>
      </section>

      {/* ২. লেখা */}
      <section data-no-reveal className="mx-auto max-w-3xl px-4 py-12">
        <article data-reveal><ArticleBody body={a.body} /></article>
        <div data-reveal className="mt-12 rounded-card bg-primary-soft px-6 py-5">
          <p className="font-medium">{t.noteT}</p>
          <p className="mt-1 text-[0.95rem] leading-relaxed text-text/80">{t.note}</p>
        </div>

        {/* লেখক */}
        <div data-reveal className="mt-12 flex gap-5 border-t border-border pt-8">
          {a.authorInfo.photoId ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/api/author-photo/${a.authorInfo.photoId}`} alt="" className="h-20 w-20 shrink-0 rounded-full border border-border object-cover" />
          ) : (
            <span aria-hidden className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-primary-soft font-heading text-2xl text-primary-ink">{a.author.trim().charAt(0)}</span>
          )}
          <div className="min-w-0">
            <p className="text-sm text-muted">{t.aboutT}</p>
            <p className="mt-0.5 font-heading text-lg font-medium">{a.author}</p>
            {a.authorInfo.identity && <p className="text-[0.95rem] text-primary-ink">{a.authorInfo.identity}</p>}
            {a.authorInfo.bio && <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{a.authorInfo.bio}</p>}
          </div>
        </div>

        {/* রেটিং + শেয়ার */}
        <div data-reveal className="mt-10 grid gap-8 border-t border-border pt-8 sm:grid-cols-2">
          <RateBox lang={lang} articleId={a.id} avg={a.rating.avg} count={a.rating.count} mine={a.rating.mine} loggedIn={Boolean(user)} loginHref={loginHref} />
          <ShareBox lang={lang} title={a.title} />
        </div>

        {/* মন্তব্য */}
        <div id="comments" className="mt-10 scroll-mt-32 border-t border-border pt-8">
          <h2 data-reveal className="font-heading text-2xl font-medium">{t.commentsT}{a.comments.length > 0 && <span className="ml-2 text-lg text-muted">{num(lang, a.comments.length)}</span>}</h2>
          <div data-reveal className="mt-5"><CommentForm lang={lang} articleId={a.id} loggedIn={Boolean(user)} loginHref={`${loginHref}%23comments`} /></div>
          {a.comments.length === 0 ? (
            <p data-reveal className="mt-6 text-muted">{t.noComments}</p>
          ) : (
            <ul data-stagger className="mt-8 divide-y divide-border border-y border-border">
              {a.comments.map((c) => (
                <li key={c.id} className="py-5">
                  <p className="flex flex-wrap items-baseline gap-x-2"><span className="font-medium">{c.name}</span><time dateTime={c.created_at} className="text-sm text-muted">{formatDate(lang, c.created_at)}</time></p>
                  <p className="mt-1.5 whitespace-pre-line leading-relaxed text-text/85">{c.body}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* ৩. একই বিষয়ের আরো লেখা */}
      <section data-no-reveal className="border-t border-border bg-surface">
        <div className={`${W} py-14`}>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-heading text-2xl font-medium sm:text-3xl">{t.moreT}</h2>
            <div className="flex flex-wrap gap-4">
              <Link href="/health-tips/write" className="inline-flex min-h-11 items-center text-primary-ink hover:underline">{t.write}</Link>
              <Link href="/health-tips#articles" className="inline-flex min-h-11 items-center text-primary-ink hover:underline">{t.all}</Link>
            </div>
          </div>
          {related.length > 0 && (
            <ul data-stagger className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((x) => (
                <li key={x.slug} className="draw-line pt-5">
                  <Link href={`/health-tips/${x.slug}`} className="group block">
                    <h3 className="font-heading text-xl font-medium leading-snug transition group-hover:text-primary-ink">{x.title}</h3>
                    <p className="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-muted">{x.summary}</p>
                    <p className="mt-3 text-sm text-muted">{formatDate(lang, x.published_at)} · {t.min(num(lang, x.minutes))}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
