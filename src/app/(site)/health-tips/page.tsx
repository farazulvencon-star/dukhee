import type { Metadata } from "next";
import Link from "next/link";
import { getLang } from "@/lib/lang";
import { num, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import WriteInvite from "@/components/articles/WriteInvite";
import { ARTICLE_CATEGORIES, categoryLabel, formatDate, isCategory, listArticles, type ArticleCard, type ArticleCategory } from "@/lib/articles";

/*
 * স্বাস্থ্য পরামর্শ (ব্লগ) তালিকা (২০২৭-০১-০১) — নার্স পাতার নকশা, ফন্ট আর কাঠামো (ইউজারের সিদ্ধান্ত):
 * আইকন/ইমোজি নেই; বিভাগের ট্যাব (?cat=), সবচেয়ে নতুন লেখা বড় করে, বাকিগুলো ৩ কলামে, প্রতি পাতায় ৯টি (?page=).
 * লেখা আসে অ্যাডমিন বা লগইন করা যেকোনো ইউজারের কাছ থেকে (/health-tips/write → অনুমোদনের পর প্রকাশ)। লেখা না থাকলে সৎ "শীঘ্রই" বার্তা — বানানো লেখা নয়।
 */
const T = {
  en: {
    metaTitle: "Health Tips", metaDesc: "Simple, reliable health advice from the Dukhee team — mother and child, elderly care, food, common diseases and first aid.",
    eyebrow: "Dukhee Health Tips", title: "Health tips in simple words", sub: "Reliable advice for everyday health — written simply, so everyone in the family can understand.",
    facts: ["Written in simple language", "Checked before publishing", "Free to read"],
    all: "All", latest: "Latest", read: "Read", min: (m: string) => `${m} min read`,
    listT: "All articles", catsL: "Topics",
    emptyT: "Articles are coming soon", emptyS: "Our team is writing the first health tips. Please check back soon.",
    emptyCatT: "No article in this topic yet", emptyCatS: "Try another topic, or see all articles.", seeAll: "See all articles",
    noteT: "Remember", note: ["These tips are general information, not a doctor’s treatment.", "For any serious problem, see a registered doctor.", "In an emergency, call 999 at once."],
    pagesL: "Pages", prev: "Previous page", next: "Next page",
    error: "Articles could not be loaded right now. Please try again a little later.",
  },
  bn: {
    metaTitle: "স্বাস্থ্য পরামর্শ", metaDesc: "দূঃখি টিমের সহজ ভাষায় নির্ভরযোগ্য স্বাস্থ্য পরামর্শ — মা ও শিশু, বয়স্কদের যত্ন, খাবার, সাধারণ রোগ আর প্রাথমিক চিকিৎসা।",
    eyebrow: "দূঃখি স্বাস্থ্য পরামর্শ", title: "সহজ ভাষায় স্বাস্থ্য পরামর্শ", sub: "রোজকার ভালো থাকার নির্ভরযোগ্য কথা — এমন সহজ করে লেখা, যাতে পরিবারের সবাই বুঝতে পারেন।",
    facts: ["সহজ বাংলায় লেখা", "যাচাই করে প্রকাশ", "বিনামূল্যে পড়ুন"],
    all: "সব", latest: "নতুন লেখা", read: "পড়ুন", min: (m: string) => `${m} মিনিটে পড়া`,
    listT: "সব লেখা", catsL: "বিষয়",
    emptyT: "লেখা শীঘ্রই আসছে", emptyS: "আমাদের টিম প্রথম স্বাস্থ্য পরামর্শগুলো লিখছে। কিছুদিন পর আবার দেখুন।",
    emptyCatT: "এই বিষয়ে এখনো লেখা নেই", emptyCatS: "অন্য বিষয় দেখুন, অথবা সব লেখা দেখুন।", seeAll: "সব লেখা দেখুন",
    noteT: "মনে রাখুন", note: ["এই পরামর্শ সাধারণ তথ্য, ডাক্তারের চিকিৎসার বদলে নয়।", "বড় কোনো সমস্যায় রেজিস্টার্ড ডাক্তার দেখান।", "জরুরি অবস্থায় সাথে সাথে ৯৯৯-এ ফোন করুন।"],
    pagesL: "পাতা", prev: "আগের পাতা", next: "পরের পাতা",
    error: "এখন লেখাগুলো আনা গেল না। একটু পরে আবার চেষ্টা করুন।",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.metaTitle, description: t.metaDesc };
}

const W = "mx-auto max-w-6xl px-4";
const PER = 9;
type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

function Meta({ lang, a, t }: { lang: Lang; a: ArticleCard; t: (typeof T)["en"] }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
      <span className="text-primary-ink">{categoryLabel[a.category][lang]}</span>
      <span aria-hidden>·</span>
      <span>{a.author}</span>
      <span aria-hidden>·</span>
      <time dateTime={a.published_at}>{formatDate(lang, a.published_at)}</time>
      <span aria-hidden>·</span>
      <span>{t.min(num(lang, a.minutes))}</span>
    </p>
  );
}

export default async function HealthTipsPage({ searchParams }: { searchParams: SP }) {
  const lang = await getLang();
  const t = T[lang];
  const sp = await searchParams;
  const rawCat = one(sp.cat);
  const cat: ArticleCategory | null = isCategory(rawCat) ? rawCat : null;
  const page = Math.max(1, Number(one(sp.page)) || 1);
  const res = await listArticles(lang, { category: cat, page, perPage: PER });
  const n2 = (i: number) => num(lang, String(i + 1).padStart(2, "0"));
  const href = (c: ArticleCategory | null, p = 1) => {
    const q = new URLSearchParams();
    if (c) q.set("cat", c);
    if (p > 1) q.set("page", String(p));
    const s = q.toString();
    return `/health-tips${s ? `?${s}` : ""}#articles`;
  };

  const items = res.ok ? res.items : [];
  const total = res.ok ? res.total : 0;
  const pages = Math.max(1, Math.ceil(total / PER));
  const cur = Math.min(page, pages);
  const featured = cur === 1 && items.length > 0 ? items[0] : null;
  const rest = featured ? items.slice(1) : items;
  const pill = "inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-[0.95rem] transition";

  return (
    <div>
      {/* ১. মাথা — হালকা টিল আভা, বড় লেখা */}
      <section className="border-b border-border bg-[linear-gradient(180deg,var(--color-primary-soft)_0%,var(--color-surface)_100%)]">
        <div className={`${W} py-14 sm:py-20`}>
          <p className="text-sm tracking-wide text-primary-ink">{t.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-medium leading-tight tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{t.sub}</p>
          <dl className="mt-12 grid gap-6 sm:grid-cols-3">
            {t.facts.map((f, i) => (
              <div key={f} className="border-t border-border pt-4">
                <dt className="font-heading text-sm text-primary-ink">{n2(i)}</dt>
                <dd className="mt-1 text-[0.95rem] text-text/80">{f}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ২. বিষয়ের ট্যাব */}
      <section data-no-reveal id="articles" className="scroll-mt-32 border-b border-border bg-surface">
        <nav aria-label={t.catsL} className={`${W} no-scrollbar flex gap-2 overflow-x-auto py-4`}>
          {[null, ...ARTICLE_CATEGORIES].map((c) => {
            const on = c === cat;
            const count = !res.ok ? null : c ? res.counts[c] ?? 0 : res.all;
            return (
              <Link key={c ?? "all"} href={href(c)} aria-current={on ? "page" : undefined}
                className={cn(pill, on ? "border-primary bg-primary-soft text-primary-ink" : "border-border bg-surface text-text/75 hover:border-primary/50")}>
                {c ? categoryLabel[c][lang] : t.all}
                {count !== null && count > 0 && <span className={cn("ml-2 text-sm", on ? "text-primary-ink/70" : "text-muted")}>{num(lang, count)}</span>}
              </Link>
            );
          })}
        </nav>
      </section>

      <section data-no-reveal className={`${W} py-14`}>
        {!res.ok ? (
          <p role="alert" className="rounded-card border border-border bg-surface px-6 py-10 text-center text-muted">{t.error}</p>
        ) : items.length === 0 ? (
          <div data-reveal className="rounded-card border border-border bg-surface px-6 py-14 text-center">
            <p className="font-heading text-2xl font-medium">{cat ? t.emptyCatT : t.emptyT}</p>
            <p className="mx-auto mt-2 max-w-md text-muted">{cat ? t.emptyCatS : t.emptyS}</p>
            {cat && <Link href={href(null)} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-primary-ink px-7 font-medium text-surface transition hover:bg-text">{t.seeAll}</Link>}
          </div>
        ) : null}
        {res.ok && items.length === 0 ? (
          <WriteInvite lang={lang} className="mt-10" />
        ) : (
          <>
            {/* ৩. সবচেয়ে নতুন লেখা — বড় করে */}
            {featured && (
              <Link data-reveal="rise" href={`/health-tips/${featured.slug}`} className="group block rounded-card border border-border bg-surface p-6 shadow-soft transition hover:border-primary/40 sm:p-10">
                <p className="text-sm tracking-wide text-primary-ink">{t.latest}</p>
                <h2 className="mt-3 max-w-3xl font-heading text-2xl font-medium leading-snug transition group-hover:text-primary-ink sm:text-4xl">{featured.title}</h2>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{featured.summary}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                  <Meta lang={lang} a={featured} t={t} />
                  <span className="inline-flex min-h-11 items-center rounded-full border border-primary-ink/30 px-6 font-medium text-primary-ink transition group-hover:border-primary-ink">{t.read}</span>
                </div>
              </Link>
            )}

            {/* ৪. বাকি লেখা — ৩ কলাম; প্রথম সারির পরে "লিখুন" কার্ড, তারপর বাকিগুলো */}
            {rest.length > 0 && (
              <>
                <h2 data-reveal className={cn("font-heading text-2xl font-medium sm:text-3xl", featured && "mt-14")}>{cat ? categoryLabel[cat][lang] : t.listT}</h2>
                {[rest.slice(0, 3), rest.slice(3)].map((chunk, part) => chunk.length === 0 ? null : (
                  <div key={part}>
                    {part === 1 && <WriteInvite lang={lang} className="mt-14" />}
                    <ul data-stagger className={cn("grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3", part === 0 ? "mt-8" : "mt-14")}>
                  {chunk.map((a, j) => { const i = j + part * 3; return (
                    <li key={a.slug} className="draw-line pt-5">
                      <Link href={`/health-tips/${a.slug}`} className="group block">
                        <p className="font-heading text-sm text-muted">{num(lang, String((cur - 1) * PER + i + (featured ? 2 : 1)).padStart(2, "0"))}</p>
                        <h3 className="mt-2 font-heading text-xl font-medium leading-snug transition group-hover:text-primary-ink">{a.title}</h3>
                        <p className="mt-2 line-clamp-3 text-[0.95rem] leading-relaxed text-muted">{a.summary}</p>
                        <div className="mt-4"><Meta lang={lang} a={a} t={t} /></div>
                      </Link>
                    </li>
                  ); })}
                    </ul>
                  </div>
                ))}
                {rest.length <= 3 && <WriteInvite lang={lang} className="mt-14" />}
              </>
            )}

            {rest.length === 0 && <WriteInvite lang={lang} className="mt-14" />}

            {/* পাতা: ‹ ১ … ৪ ৫ ৬ … ২০ › */}
            {pages > 1 && (() => {
              const nums = [...new Set([1, cur - 1, cur, cur + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((x, y) => x - y);
              const arrow = "grid h-11 w-11 place-items-center rounded-full border border-border bg-surface text-lg";
              return (
                <nav aria-label={t.pagesL} className="mt-14 flex flex-wrap items-center justify-center gap-1.5 text-[0.95rem]">
                  {cur > 1 ? <Link href={href(cat, cur - 1)} aria-label={t.prev} className={cn(arrow, "hover:border-primary/50")}>‹</Link> : <span aria-hidden className={cn(arrow, "text-muted/40")}>‹</span>}
                  {nums.map((n, i) => (
                    <span key={n} className="flex items-center gap-1.5">
                      {i > 0 && n - nums[i - 1] > 1 && <span aria-hidden className="px-1 text-muted">…</span>}
                      <Link href={href(cat, n)} aria-current={n === cur ? "page" : undefined}
                        className={cn("grid h-11 min-w-11 place-items-center rounded-full px-2", n === cur ? "bg-primary-ink font-medium text-surface" : "text-muted hover:bg-primary-soft hover:text-primary-ink")}>
                        {num(lang, n)}
                      </Link>
                    </span>
                  ))}
                  {cur < pages ? <Link href={href(cat, cur + 1)} aria-label={t.next} className={cn(arrow, "hover:border-primary/50")}>›</Link> : <span aria-hidden className={cn(arrow, "text-muted/40")}>›</span>}
                </nav>
              );
            })()}
          </>
        )}
      </section>

      {/* ৫. মনে রাখুন */}
      <section data-no-reveal className="border-t border-border bg-surface">
        <div className={`${W} py-14`}>
          <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{t.noteT}</h2>
          <dl data-stagger className="mt-8 grid gap-6 sm:grid-cols-3">
            {t.note.map((x, i) => (
              <div key={x} className="draw-line pt-4">
                <dt className="font-heading text-sm text-primary-ink">{n2(i)}</dt>
                <dd className="mt-1 text-[0.95rem] leading-relaxed text-text/80">{x}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
