import { ArrowRight, Handshake } from "lucide-react";
import Button from "../Button";
import type { Lang } from "@/lib/i18n";
import { num } from "@/lib/i18n";
import { partners, type Partner } from "@/content/partners";

/*
 * Partner hospitals — columns of tiles that scroll up and down on their own
 * (keyframes "br-*" in globals.css; still for reduced motion).
 * The list is in src/content/partners.ts (later from the admin panel / database).
 */

function columns(n: number): Partner[][] {
  const cols: Partner[][] = Array.from({ length: n }, () => []);
  partners.forEach((p, i) => cols[i % n].push(p));
  return cols;
}

const T = {
  en: {
    eyebrow: "Partners", title: "Hospitals that work with Dukhee",
    lead: "We are bringing hospitals, labs, pharmacies, ambulance services and health groups together in one place — so patients find trusted care faster.",
    count: " partner hospitals", countNote: "in Dhaka, Chattogram, Sylhet and Rangpur — and more are joining.",
    cta: "Become a partner", list: "Partner hospitals",
  },
  bn: {
    eyebrow: "সহযোগী প্রতিষ্ঠান", title: "যেসব হাসপাতাল দূঃখির সাথে আছে",
    lead: "হাসপাতাল, ল্যাব, ফার্মেসি, অ্যাম্বুলেন্স সেবা আর স্বাস্থ্য সংগঠনগুলোকে আমরা এক জায়গায় আনছি — যাতে রোগীরা দ্রুত ভরসার চিকিৎসা খুঁজে পান।",
    count: "টি সহযোগী হাসপাতাল", countNote: "ঢাকা, চট্টগ্রাম, সিলেট আর রংপুরে — আরও যুক্ত হচ্ছে।",
    cta: "সহযোগী হোন", list: "সহযোগী হাসপাতাল",
  },
};

export default function Partners({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section id="partners" className="scroll-mt-40 border-t border-border bg-surface py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary-ink">
            <Handshake className="h-4 w-4" aria-hidden /> {t.eyebrow}
          </p>
          <h2 className="text-[1.75rem] font-bold leading-tight sm:text-4xl">{t.title}</h2>
          <p className="mt-4 text-lg text-muted">
            {t.lead}
          </p>
          <div className="mt-6 rounded-card border border-border bg-background p-4 text-base">
            <span className="font-heading text-2xl font-extrabold text-primary-ink">{num(lang, partners.length)}</span>
            <span className="font-semibold">{t.count}</span>{" "}
            <span className="text-muted">{t.countNote}</span>
          </div>
          <div className="mt-7">
            <Button href="/join" size="lg" className="rounded-full" icon={<ArrowRight />}>
              {t.cta}
            </Button>
          </div>
        </div>

        <div aria-label={t.list} role="list">
          {/* 2 columns on phones, 3 from sm — each layout holds every tile */}
          <Columns lang={lang} n={2} className="grid grid-cols-2 sm:hidden" />
          <Columns lang={lang} n={3} className="hidden grid-cols-3 sm:grid" />
        </div>
      </div>
    </section>
  );
}

function Columns({ n, className, lang }: { n: number; className: string; lang: Lang }) {
  return (
    <div className={`br-mask relative h-[400px] gap-3 overflow-hidden sm:h-[460px] ${className}`}>
      {columns(n).map((col, c) => (
        <div key={c}>
          {/* the list twice, moved by half its height, so the loop has no seam */}
          <div className={c % 2 === 1 ? "br-col br-col-down" : "br-col"} style={{ animationDuration: `${26 + c * 6}s` }}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex flex-col gap-3 pb-3" aria-hidden={copy === 1 || undefined}>
                {col.map((t) => (
                  <TileCard key={t.name.en} p={t} lang={lang} />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function TileCard({ p, lang }: { p: Partner; lang: Lang }) {
  return (
    <div role="listitem" className="flex h-32 flex-col items-center justify-center gap-2 rounded-card border border-border bg-surface p-4 text-center shadow-soft">
      {p.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.logo} alt={p.name[lang]} className="max-h-14 max-w-full object-contain" loading="lazy" />
      ) : (
        <span className="line-clamp-3 font-heading text-base font-bold leading-tight text-text">{p.name[lang]}</span>
      )}
      <span className="text-sm text-muted">{p.area[lang]}</span>
    </div>
  );
}
