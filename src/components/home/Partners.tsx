import { ArrowRight, Handshake } from "lucide-react";
import HealthIcon, { type HealthIconName } from "../icons/HealthIcon";
import Button from "../Button";
import { lp, type Lang } from "@/lib/i18n";

/*
 * "Brands that work with us" — columns of tiles that scroll up and down on their own
 * (keyframes "br-*" in globals.css; still for reduced motion).
 *
 * No partner has signed yet, so we must not show anyone's logo as a partner (that would be
 * a false claim). Until then the tiles show the kinds of partners we are inviting.
 * When a real partner joins, add it to `partners` (logo in public/partners/) — its logo
 * tile then takes the place of a "kind" tile in the columns.
 */

type Partner = { name: string; logo: string; kind: string };
export const partners: Partner[] = [
  // { name: "Example Hospital", logo: "/partners/example.png", kind: "Hospital" },
];

type Kind = { icon: HealthIconName; label: string; bn: string };
const kinds: Kind[] = [
  { icon: "hospital", label: "Hospitals", bn: "হাসপাতাল" },
  { icon: "microscope", label: "Diagnostic labs", bn: "ডায়াগনস্টিক ল্যাব" },
  { icon: "clinic", label: "Clinics", bn: "ক্লিনিক" },
  { icon: "pills", label: "Pharmacies", bn: "ফার্মেসি" },
  { icon: "ambulance", label: "Ambulance services", bn: "অ্যাম্বুলেন্স সেবা" },
  { icon: "nurse", label: "Nursing agencies", bn: "নার্সিং এজেন্সি" },
  { icon: "bloodDrop", label: "Blood banks", bn: "ব্লাড ব্যাংক" },
  { icon: "mobileClinic", label: "Medical camps", bn: "মেডিকেল ক্যাম্প" },
  { icon: "family", label: "NGOs & foundations", bn: "এনজিও ও ফাউন্ডেশন" },
  { icon: "doctor", label: "Doctors' chambers", bn: "ডাক্তারের চেম্বার" },
  { icon: "healthCard", label: "Health companies", bn: "স্বাস্থ্যসেবা প্রতিষ্ঠান" },
  { icon: "elderly", label: "Elder care homes", bn: "বৃদ্ধদের যত্নকেন্দ্র" },
];

type Tile = { type: "partner"; p: Partner } | { type: "kind"; k: Kind };

function columns(n: number): Tile[][] {
  const tiles: Tile[] = [
    ...partners.map((p) => ({ type: "partner", p }) as Tile),
    ...kinds.map((k) => ({ type: "kind", k }) as Tile),
  ];
  const cols: Tile[][] = Array.from({ length: n }, () => []);
  tiles.forEach((t, i) => cols[i % n].push(t));
  return cols;
}

const T = {
  en: {
    eyebrow: "Partners", title: "Brands that work with Dukhee",
    lead: "We are bringing hospitals, labs, pharmacies, ambulance services and health groups together in one place — so patients find trusted care faster.",
    firstB: "Our first partners are joining now.", first: "Their logos will show here as soon as they sign up. Your brand could be one of them.",
    real: "Every partner here works with us on real patient care.", cta: "Become a partner", list: "Kinds of partners",
  },
  bn: {
    eyebrow: "সহযোগী প্রতিষ্ঠান", title: "যাঁরা দূঃখির সাথে কাজ করছেন",
    lead: "হাসপাতাল, ল্যাব, ফার্মেসি, অ্যাম্বুলেন্স সেবা আর স্বাস্থ্য সংগঠনগুলোকে আমরা এক জায়গায় আনছি — যাতে রোগীরা দ্রুত ভরসার চিকিৎসা খুঁজে পান।",
    firstB: "প্রথম সহযোগীরা এখন যুক্ত হচ্ছেন।", first: "যুক্ত হলেই তাঁদের লোগো এখানে দেখা যাবে। আপনার প্রতিষ্ঠানও হতে পারে তাঁদের একজন।",
    real: "এখানের প্রত্যেক সহযোগী রোগীসেবায় সত্যিই আমাদের সাথে কাজ করছেন।", cta: "সহযোগী হোন", list: "সহযোগী প্রতিষ্ঠানের ধরন",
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
            {partners.length === 0 ? (
              <>
                <span className="font-semibold">{t.firstB}</span>{" "}
                <span className="text-muted">{t.first}</span>
              </>
            ) : (
              <span className="text-muted">{t.real}</span>
            )}
          </div>
          <div className="mt-7">
            <Button href={lp(lang, "/join")} size="lg" className="rounded-full" icon={<ArrowRight />}>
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
                  <TileCard key={t.type === "kind" ? t.k.label : t.p.name} t={t} lang={lang} />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function TileCard({ t, lang }: { t: Tile; lang: Lang }) {
  if (t.type === "partner") {
    return (
      <div role="listitem" className="flex h-32 flex-col items-center justify-center gap-2 rounded-card border border-border bg-surface p-4 text-center shadow-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={t.p.logo} alt={t.p.name} className="max-h-14 max-w-full object-contain" loading="lazy" />
        <span className="text-sm text-muted">{t.p.kind}</span>
      </div>
    );
  }
  return (
    <div role="listitem" className="flex h-32 flex-col items-center justify-center gap-2 rounded-card border border-dashed border-border bg-background p-4 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary-ink">
        <HealthIcon name={t.k.icon} className="h-7 w-7" />
      </span>
      <span className="font-heading text-base font-semibold leading-tight">{lang === "bn" ? t.k.bn : t.k.label}</span>
    </div>
  );
}
