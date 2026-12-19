"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Check, Phone } from "lucide-react";
import HealthIcon, { type HealthIconName } from "../icons/HealthIcon";
import Button from "../Button";
import { EMERGENCY_TEL } from "@/lib/nav";
import { cn } from "@/lib/cn";
import { lp, type Lang } from "@/lib/i18n";

/*
 * Doctors · Hospitals · Ambulance — one section that explains what Dukhee does in each.
 * Three big tabs; the panels change on their own every 7s while the section is on screen
 * (a line under the active tab shows the time), and a tap jumps to any of them.
 * Each panel has a small animated picture (keyframes "cf-*" in globals.css) that replays
 * whenever the panel opens. The pictures are samples, not real data.
 */

type Key = "doctors" | "hospitals" | "ambulance";
type Option = {
  key: Key;
  icon: HealthIconName;
  tab: string;
  short: string;
  title: string;
  points: string[];
  href: string;
  cta: string;
  emergency?: boolean;
};

const optionsEn: Option[] = [
  {
    key: "doctors",
    icon: "stethoscope",
    tab: "Doctors",
    short: "Find the right doctor",
    title: "Find a doctor you can trust",
    points: [
      "Search by specialty, symptom, district or name",
      "Every doctor is checked with BMDC before showing as verified",
      "See chamber times and fees before you go",
      "Read reviews from real patients, approved by our team",
    ],
    href: "/doctors",
    cta: "Find a doctor",
  },
  {
    key: "hospitals",
    icon: "hospital",
    tab: "Hospitals & Labs",
    short: "Hospitals, clinics, tests",
    title: "Choose the right hospital or lab",
    points: [
      "Find hospitals, clinics and diagnostic labs near you",
      "See their departments, doctors and services",
      "Compare test costs before you pay",
      "Read honest, checked reviews from patients",
    ],
    href: "/hospitals",
    cta: "Find a hospital",
  },
  {
    key: "ambulance",
    icon: "ambulance",
    tab: "Ambulance",
    short: "Help in an emergency",
    title: "Get an ambulance fast",
    points: [
      "In an emergency, call 999 at once — it's free",
      "Find ambulances near you: regular, AC and ICU",
      "We help you get the patient to the right hospital",
      "Clear costs, agreed before the trip",
    ],
    href: "/ambulance",
    cta: "Find an ambulance",
    emergency: true,
  },
];

// Bengali: same order, keys, icons and links as above
const bnText: Pick<Option, "tab" | "short" | "title" | "points" | "cta">[] = [
  {
    tab: "ডাক্তার", short: "সঠিক ডাক্তার খুঁজুন", title: "ভরসা করার মতো ডাক্তার খুঁজুন",
    points: [
      "বিভাগ, রোগের লক্ষণ, জেলা বা নাম দিয়ে খুঁজুন",
      "যাচাই চিহ্ন দেওয়ার আগে প্রত্যেক ডাক্তারের BMDC নিবন্ধন দেখা হয়",
      "যাওয়ার আগেই চেম্বারের সময় আর ফি জেনে নিন",
      "সত্যিকারের রোগীদের রিভিউ পড়ুন — আমাদের টিম যাচাই করে দেয়",
    ],
    cta: "ডাক্তার খুঁজুন",
  },
  {
    tab: "হাসপাতাল ও ল্যাব", short: "হাসপাতাল, ক্লিনিক, টেস্ট", title: "সঠিক হাসপাতাল বা ল্যাব বেছে নিন",
    points: [
      "আপনার কাছের হাসপাতাল, ক্লিনিক আর ডায়াগনস্টিক সেন্টার খুঁজুন",
      "কোন বিভাগ, কোন ডাক্তার আর কী কী সেবা আছে দেখুন",
      "টাকা দেওয়ার আগেই টেস্টের খরচ তুলনা করুন",
      "রোগীদের সৎ, যাচাই করা রিভিউ পড়ুন",
    ],
    cta: "হাসপাতাল খুঁজুন",
  },
  {
    tab: "অ্যাম্বুলেন্স", short: "জরুরি সময়ের সাহায্য", title: "দ্রুত অ্যাম্বুলেন্স পান",
    points: [
      "জরুরি অবস্থায় সাথে সাথে ৯৯৯-এ ফোন করুন — কল ফ্রি",
      "কাছের অ্যাম্বুলেন্স খুঁজুন: সাধারণ, এসি আর আইসিইউ",
      "রোগীকে ঠিক হাসপাতালে পৌঁছাতে আমরা সাহায্য করি",
      "ভাড়া পরিষ্কার — রওনা দেওয়ার আগেই ঠিক হয়ে যায়",
    ],
    cta: "অ্যাম্বুলেন্স খুঁজুন",
  },
];
const optionsFor = (lang: Lang): Option[] =>
  lang === "bn" ? optionsEn.map((o, k) => ({ ...o, ...bnText[k] })) : optionsEn;

const T = {
  en: {
    eyebrow: "Doctors · Hospitals · Ambulance", title: "The right care, when you need it",
    sub: "Pick what you need — here is how Dukhee helps with each.", tabs: "Choose a service", call: "Call 999",
    sample: "Sample picture — the service is launching step by step.", book: "Book serial", tests: "Tests ৳", phone: "999",
  },
  bn: {
    eyebrow: "ডাক্তার · হাসপাতাল · অ্যাম্বুলেন্স", title: "দরকারের সময় সঠিক চিকিৎসা",
    sub: "কী লাগবে বেছে নিন — প্রতিটিতে দূঃখি কীভাবে পাশে থাকে দেখুন।", tabs: "সেবা বেছে নিন", call: "৯৯৯-এ কল করুন",
    sample: "নমুনা ছবি — সেবাগুলো ধাপে ধাপে চালু হচ্ছে।", book: "সিরিয়াল দিন", tests: "টেস্ট ৳", phone: "৯৯৯",
  },
};
type Tx = (typeof T)["en"];

const STEP = 7000;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function CareFinder({ lang }: { lang: Lang }) {
  const tx = T[lang];
  const options = optionsFor(lang);
  const [i, setI] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setI((n) => (n + 1) % optionsEn.length), STEP);
    return () => clearTimeout(t);
  }, [i, inView]);

  const o = options[i];

  return (
    <section ref={ref} id="care-finder" className="scroll-mt-40 bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <p className="mb-2 text-sm font-semibold text-primary-ink">{tx.eyebrow}</p>
          <h2 className="text-[1.75rem] font-bold leading-tight sm:text-4xl">{tx.title}</h2>
          <p className="mt-3 text-lg text-muted">{tx.sub}</p>
        </div>

        {/* tabs */}
        <div role="tablist" aria-label={tx.tabs} className="grid grid-cols-3 gap-2 sm:gap-4">
          {options.map((t, k) => {
            const active = k === i;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                id={`cf-tab-${t.key}`}
                aria-selected={active}
                aria-controls="cf-panel"
                onClick={() => setI(k)}
                className={cn(
                  "group relative flex flex-col items-center gap-2 overflow-hidden rounded-card border p-3 text-center transition sm:flex-row sm:gap-4 sm:p-4 sm:text-left",
                  active
                    ? t.emergency ? "border-emergency bg-emergency-soft shadow-soft" : "border-primary bg-primary-soft shadow-soft"
                    : "border-border bg-surface hover:border-primary/50",
                )}
              >
                <span
                  className={cn(
                    "grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition sm:h-14 sm:w-14",
                    active
                      ? t.emergency ? "bg-emergency text-surface" : "bg-primary text-surface"
                      : t.emergency ? "bg-emergency-soft text-emergency" : "bg-primary-soft text-primary-ink",
                  )}
                >
                  <HealthIcon name={t.icon} className="h-7 w-7 sm:h-8 sm:w-8" />
                </span>
                <span className="min-w-0">
                  <span className="block font-heading text-base font-bold leading-tight sm:text-lg">{t.tab}</span>
                  <span className="hidden text-sm text-muted sm:block">{t.short}</span>
                </span>
                {active && inView && (
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-surface/60">
                    <span
                      key={i}
                      className={cn("cf-progress block h-full", t.emergency ? "bg-emergency" : "bg-primary")}
                      style={{ animationDuration: `${STEP}ms` }}
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* panel */}
        <div
          id="cf-panel"
          role="tabpanel"
          aria-labelledby={`cf-tab-${o.key}`}
          className="mt-4 grid items-center gap-8 rounded-[24px] border border-border bg-surface p-5 sm:mt-6 sm:p-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12"
        >
          <div key={`txt-${o.key}`} className="cf-in">
            <h3 className="text-2xl font-bold leading-tight sm:text-3xl">{o.title}</h3>
            <ul className="mt-5 space-y-3">
              {o.points.map((p, k) => (
                <li key={p} className="cf-point flex items-start gap-3 text-lg" style={d(0.15 + k * 0.12)}>
                  <span className={cn("mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full", o.emergency ? "bg-emergency-soft text-emergency" : "bg-primary-soft text-primary-ink")}>
                    <Check className="h-4 w-4" aria-hidden />
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              {o.emergency && (
                <Button href={EMERGENCY_TEL} variant="emergency" size="lg" className="rounded-full" icon={<Phone />}>
                  {tx.call}
                </Button>
              )}
              <Button href={lp(lang, o.href)} variant={o.emergency ? "outline" : "primary"} size="lg" className="rounded-full" icon={<ArrowRight />}>
                {o.cta}
              </Button>
            </div>
          </div>

          <div key={`pic-${o.key}`} className="cf-in mx-auto w-full max-w-[460px]">
            {o.key === "doctors" && <DoctorPicture t={tx} />}
            {o.key === "hospitals" && <HospitalPicture t={tx} />}
            {o.key === "ambulance" && <AmbulancePicture t={tx} />}
            <p className="mt-2 text-center text-sm text-muted">{tx.sample}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- pictures ---------- */

function star(cx: number, cy: number, r: number) {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const rad = k % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * k - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}

// A doctor's profile: card slides up, BMDC badge stamps on, stars fill, "Book serial" gets tapped
function DoctorPicture({ t }: { t: Tx }) {
  return (
    <svg viewBox="0 0 360 260" className="h-auto w-full" aria-hidden>
      <circle cx="180" cy="130" r="118" className="fill-primary-soft" />
      <g className="cf-rise" style={d(0.1)}>
        <rect x="44" y="40" width="272" height="182" rx="20" className="fill-surface stroke-border" strokeWidth="2" />
        {/* avatar */}
        <circle cx="96" cy="94" r="30" className="fill-primary-soft" />
        <circle cx="96" cy="86" r="11" style={{ fill: "var(--avatar-skin-1)" }} />
        <path d="M76 116c3-12 11-17 20-17s17 5 20 17" className="fill-surface stroke-primary" strokeWidth="2" />
        <path d="M88 103l8 9 8-9" fill="none" className="stroke-primary-ink" strokeWidth="2" />
        {/* name + specialty lines */}
        <rect x="140" y="70" width="120" height="12" rx="6" className="fill-text/80" />
        <rect x="140" y="92" width="86" height="9" rx="4.5" className="fill-muted/40" />
        {/* stars */}
        {[0, 1, 2, 3, 4].map((k) => (
          <polygon key={k} points={star(148 + k * 20, 120, 8)} className="cf-pop fill-rating" style={{ ...d(0.9 + k * 0.12), transformOrigin: `${148 + k * 20}px 120px` }} />
        ))}
        {/* book serial button */}
        <rect x="66" y="160" width="228" height="40" rx="20" className="fill-primary-soft" />
        <rect x="66" y="160" width="228" height="40" rx="20" className="cf-fill fill-primary" style={{ ...d(1.8), transformOrigin: "66px 180px" }} />
        <text x="180" y="185" textAnchor="middle" className="fill-surface font-heading text-[15px] font-bold">{t.book}</text>
        <circle cx="236" cy="180" r="14" className="cf-tap fill-surface/70" style={{ ...d(1.6), transformOrigin: "236px 180px" }} />
      </g>
      {/* BMDC stamp */}
      <g className="cf-stamp" style={{ ...d(0.6), transformOrigin: "282px 56px" }}>
        <rect x="236" y="40" width="96" height="32" rx="16" className="fill-green" />
        <path d="M250 56l5 5 9-10" fill="none" className="stroke-surface" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="298" y="61" textAnchor="middle" className="fill-surface font-heading text-[13px] font-bold">BMDC</text>
      </g>
    </svg>
  );
}

// A map: pins drop in (hospital, lab, clinic), one is picked and its info card slides up
function HospitalPicture({ t }: { t: Tx }) {
  const pins = [
    { x: 92, y: 92, t: 0.3 },
    { x: 250, y: 74, t: 0.5 },
    { x: 198, y: 150, t: 0.7, main: true },
  ];
  return (
    <svg viewBox="0 0 360 260" className="h-auto w-full" aria-hidden>
      <rect x="20" y="16" width="320" height="228" rx="22" className="fill-primary-soft" />
      {/* roads */}
      <path d="M20 120 C120 100 220 160 340 128" className="stroke-surface" strokeWidth="14" fill="none" />
      <path d="M150 16 C140 100 170 170 160 244" className="stroke-surface" strokeWidth="12" fill="none" />
      <path d="M260 16 L300 244" className="stroke-surface" strokeWidth="8" fill="none" />
      {/* blocks */}
      <rect x="44" y="150" width="60" height="40" rx="8" className="fill-surface/60" />
      <rect x="196" y="190" width="54" height="34" rx="8" className="fill-surface/60" />
      <rect x="40" y="34" width="70" height="36" rx="8" className="fill-surface/60" />
      {pins.map(({ x, y, t, main }) => (
        <g key={x} className="cf-drop" style={{ ...d(t), transformOrigin: `${x}px ${y + 22}px` }}>
          {main && <circle cx={x} cy={y + 22} r="16" className="cf-ping fill-none stroke-primary" strokeWidth="3" style={{ ...d(1.1), transformOrigin: `${x}px ${y + 22}px` }} />}
          <path d={`M${x} ${y + 24}c-13-15-20-25-20-34a20 20 0 0 1 40 0c0 9-7 19-20 34z`} className={main ? "fill-primary" : "fill-primary-ink/70"} />
          <circle cx={x} cy={y - 10} r="11" className="fill-surface" />
          <path d={`M${x} ${y - 16}v12M${x - 6} ${y - 10}h12`} className={main ? "stroke-primary" : "stroke-primary-ink"} strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      {/* info card */}
      <g className="cf-rise" style={d(1.3)}>
        <rect x="190" y="168" width="140" height="66" rx="14" className="fill-surface stroke-border" strokeWidth="2" />
        <rect x="204" y="182" width="78" height="10" rx="5" className="fill-text/80" />
        <rect x="204" y="200" width="56" height="8" rx="4" className="fill-muted/40" />
        <rect x="204" y="214" width="44" height="12" rx="6" className="fill-green-soft" />
        <text x="226" y="223.5" textAnchor="middle" className="fill-green-strong text-[9px] font-bold">{t.tests}</text>
        {[0, 1, 2, 3, 4].map((k) => (
          <polygon key={k} points={star(262 + k * 12, 220, 5)} className="fill-rating" />
        ))}
      </g>
    </svg>
  );
}

// A road: phone rings 999, the ambulance drives in with a flashing light and reaches the hospital
function AmbulancePicture({ t }: { t: Tx }) {
  return (
    <svg viewBox="0 0 360 260" className="h-auto w-full" aria-hidden>
      <circle cx="180" cy="130" r="118" className="fill-emergency-soft" />
      {/* hospital */}
      <rect x="250" y="88" width="84" height="110" rx="8" className="fill-surface stroke-border" strokeWidth="2" />
      <rect x="276" y="104" width="32" height="32" rx="8" className="fill-primary" />
      <path d="M292 110v20M282 120h20" className="stroke-surface" strokeWidth="4" strokeLinecap="round" />
      <rect x="270" y="160" width="20" height="38" rx="3" className="fill-primary-soft" />
      <rect x="298" y="152" width="22" height="18" rx="3" className="fill-primary-soft" />
      {/* road */}
      <rect x="10" y="198" width="340" height="20" rx="10" className="fill-text/10" />
      <path d="M24 208h312" className="stroke-surface" strokeWidth="2.5" strokeDasharray="14 12" />
      {/* ambulance */}
      <g className="cf-drive" style={d(0.4)}>
        <g transform="translate(104 140)">
          <rect x="0" y="12" width="96" height="46" rx="8" className="fill-surface stroke-border" strokeWidth="2" />
          <path d="M96 24h22l14 18v16H96z" className="fill-surface stroke-border" strokeWidth="2" strokeLinejoin="round" />
          <path d="M100 28h16l9 12h-25z" className="fill-primary-soft" />
          <rect x="0" y="40" width="132" height="6" className="fill-emergency" />
          <path d="M40 20v16M32 28h16" className="stroke-emergency" strokeWidth="5" strokeLinecap="round" />
          <rect x="30" y="2" width="20" height="10" rx="3" className="cf-blink fill-emergency" />
          <circle cx="26" cy="60" r="10" className="fill-text" />
          <circle cx="26" cy="60" r="4" className="fill-surface" />
          <circle cx="106" cy="60" r="10" className="fill-text" />
          <circle cx="106" cy="60" r="4" className="fill-surface" />
        </g>
      </g>
      {/* phone calling 999 */}
      <g className="cf-rise" style={d(0.1)}>
        <rect x="34" y="34" width="104" height="44" rx="22" className="fill-surface stroke-emergency/30" strokeWidth="2" />
        <circle cx="58" cy="56" r="14" className="cf-ring-pulse fill-emergency" style={{ transformOrigin: "58px 56px" }} />
        <path d="M52 51c1 5 5 9 10 10l3-3 4 2-1 4c-9 0-16-7-16-16l4-1 2 4z" className="fill-surface" />
        <text x="100" y="62" textAnchor="middle" className="fill-emergency font-heading text-[18px] font-extrabold">{t.phone}</text>
      </g>
      {/* arrived tick */}
      <g className="cf-stamp" style={{ ...d(2.4), transformOrigin: "292px 72px" }}>
        <circle cx="292" cy="72" r="16" className="fill-green" />
        <path d="M284 72l5 5 10-11" fill="none" className="stroke-surface" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
