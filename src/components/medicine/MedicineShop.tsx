import Link from "next/link";
import MedicineCard from "./MedicineCard";
import { listMedicines, MED_PER } from "@/lib/medicines";
import { MED_CATEGORIES, isMedCategory } from "@/lib/medicineMeta";
import { num, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/*
 * ওষুধের দোকান (/medicine-এর মাঝখানে): খোঁজ (?q=), বিভাগ (?cat=), ২৪টি করে পাতা (?page=)।
 * ওষুধ আসে অ্যাডমিন প্যানেল থেকে যোগ করা published ওষুধ থেকে; না থাকলে সৎ খালি অবস্থা — ভুয়া ওষুধ/দাম নয়।
 */
const T = {
  en: { title: "Find your medicine", ph: "Medicine or generic name, e.g. Napa, Paracetamol", search: "Search", all: "All", found: (n: string) => `${n} medicines`,
    empty: "No medicine has been added to the shop yet.", emptyQ: "No medicine matched your search.", emptySub: "You can still write the medicine names below — our team will arrange them.", toForm: "Write the names", prev: "Previous", next: "Next", error: "The medicine list could not be loaded right now." },
  bn: { title: "ওষুধ খুঁজুন", ph: "ওষুধ বা জেনেরিকের নাম, যেমন: নাপা, প্যারাসিটামল", search: "খুঁজুন", all: "সব", found: (n: string) => `${n}টি ওষুধ`,
    empty: "দোকানে এখনো কোনো ওষুধ যোগ করা হয়নি।", emptyQ: "আপনার খোঁজা ওষুধ পাওয়া যায়নি।", emptySub: "তবুও নিচে ওষুধের নাম লিখে পাঠাতে পারেন — আমাদের টিম ব্যবস্থা করবে।", toForm: "নাম লিখে পাঠান", prev: "আগের পাতা", next: "পরের পাতা", error: "এখন ওষুধের তালিকা আনা গেল না।" },
};

export default async function MedicineShop({ lang, q, cat, page }: { lang: Lang; q: string; cat: string; page: number }) {
  const t = T[lang];
  const category = isMedCategory(cat) ? cat : null;
  const res = await listMedicines(lang, { q, category, page });
  const href = (c: string | null, p = 1) => {
    const s = new URLSearchParams(); if (q) s.set("q", q); if (c) s.set("cat", c); if (p > 1) s.set("page", String(p));
    const str = s.toString(); return `/medicine${str ? `?${str}` : ""}#shop`;
  };
  const pages = res.ok ? Math.max(1, Math.ceil(res.total / MED_PER)) : 1;
  const anyAtAll = res.ok && Object.values(res.counts).some((n) => n > 0);

  return (
    <section data-no-reveal id="shop" className="mx-auto max-w-6xl scroll-mt-32 px-4 py-14">
      <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{t.title}</h2>
      <form action="/medicine#shop" className="mt-6 flex gap-2" role="search">
        {category && <input type="hidden" name="cat" value={category} />}
        <input name="q" defaultValue={q} maxLength={80} placeholder={t.ph} aria-label={t.title}
          className="min-h-12 w-full rounded-full border border-border bg-surface px-5 text-base outline-none transition focus:border-primary-ink focus:ring-2 focus:ring-primary/30" />
        <button className="min-h-12 shrink-0 rounded-full bg-primary-ink px-6 font-medium text-surface transition hover:bg-text">{t.search}</button>
      </form>

      {res.ok && anyAtAll && (
        <nav className="-mx-4 mt-5 overflow-x-auto px-4" aria-label={lang === "bn" ? "বিভাগ" : "Categories"}>
          <ul className="flex w-max gap-2">
            {[[null, t.all, Object.values(res.counts).reduce((a, b) => a + b, 0)] as const, ...Object.entries(MED_CATEGORIES).filter(([k]) => res.counts[k]).map(([k, l]) => [k, l[lang], res.counts[k]] as const)].map(([k, label, n]) => (
              <li key={k ?? "all"}>
                <Link href={href(k)} aria-current={category === k ? "page" : undefined}
                  className={cn("inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.95rem] transition", category === k ? "border-primary-ink bg-primary-ink text-surface" : "border-border bg-surface text-text hover:border-primary-ink")}>
                  {label} <span className={category === k ? "text-surface/80" : "text-muted"}>{num(lang, n)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {!res.ok ? (
        <p className="mt-8 text-muted">{t.error}</p>
      ) : res.items.length === 0 ? (
        <div className="mt-8 rounded-card border border-dashed border-border bg-surface px-6 py-8">
          <p className="font-medium">{q || category ? t.emptyQ : t.empty}</p>
          <p className="mt-1 text-muted">{t.emptySub}</p>
          <a href="#request" className="mt-4 inline-flex min-h-11 items-center rounded-full border border-primary-ink/30 px-5 font-medium text-primary-ink hover:border-primary-ink">{t.toForm}</a>
        </div>
      ) : (
        <>
          <p className="mt-6 text-[0.95rem] text-muted">{t.found(num(lang, res.total))}</p>
          <ul data-stagger className="mt-3 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {res.items.map((m) => <MedicineCard key={m.id} m={m} lang={lang} />)}
          </ul>
          {pages > 1 && (
            <div className="mt-8 flex items-center justify-between gap-3">
              {page > 1 ? <Link href={href(category, page - 1)} className="inline-flex min-h-11 items-center rounded-full border border-border px-5 font-medium hover:border-primary-ink">{t.prev}</Link> : <span />}
              <span className="text-muted">{num(lang, page)} / {num(lang, pages)}</span>
              {page < pages ? <Link href={href(category, page + 1)} className="inline-flex min-h-11 items-center rounded-full border border-border px-5 font-medium hover:border-primary-ink">{t.next}</Link> : <span />}
            </div>
          )}
        </>
      )}
    </section>
  );
}
