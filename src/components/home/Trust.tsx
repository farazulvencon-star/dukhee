import type { CSSProperties, ReactNode } from "react";
import SectionTitle from "../SectionTitle";
import HealthIcon from "../icons/HealthIcon";
import { num, type Lang } from "@/lib/i18n";

/*
 * Why trust Dukhee — explained with pictures (for people in rural Bangladesh), very little text.
 * Each promise is a small hand-made SVG scene that animates when it scrolls into view
 * (ScrollReveal adds .is-visible to each <li>; keyframes live in globals.css under "Trust scenes").
 * Without JS or with reduced motion the scenes simply show their final picture.
 */

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

function starPoints(cx: number, cy: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function Check({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <path
      d={`M${cx - 8 * s} ${cy}l${5.5 * s} ${5.5 * s}l${10.5 * s} -${11 * s}`}
      fill="none"
      className="tr-draw stroke-surface"
      strokeWidth={3.5 * s}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
    />
  );
}

/* 1 — Verified doctor: BMDC card + doctor, then a "verified" stamp lands */
function SceneVerified() {
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden>
      <circle cx="120" cy="96" r="70" className="fill-primary-soft" />
      <g className="tr-rise" style={d(0.1)}>
        <g transform="rotate(-7 120 80)">
          <rect x="52" y="40" width="136" height="86" rx="12" className="fill-surface stroke-border" strokeWidth="2" />
          <rect x="52" y="40" width="136" height="20" rx="12" className="fill-primary" />
          <text x="64" y="55" className="fill-surface" fontSize="11" fontWeight="700" letterSpacing="1.5">BMDC</text>
          <rect x="120" y="76" width="52" height="7" rx="3.5" className="fill-border" />
          <rect x="120" y="91" width="40" height="7" rx="3.5" className="fill-border" />
          <rect x="120" y="106" width="46" height="7" rx="3.5" className="fill-border" />
        </g>
      </g>
      <g className="tr-rise" style={d(0.3)}>
        <circle cx="90" cy="98" r="30" className="fill-surface stroke-border" strokeWidth="2" />
        <HealthIcon name="doctor" x={66} y={74} width={48} height={48} className="text-primary-ink" />
      </g>
      <circle cx="170" cy="132" r="24" className="tr-ripple fill-none stroke-primary" strokeWidth="3" />
      <g className="tr-stamp" style={d(0.75)}>
        <circle cx="170" cy="132" r="24" className="fill-primary" />
        <circle cx="170" cy="132" r="19" className="fill-none stroke-surface/60" strokeWidth="1.5" strokeDasharray="3 3" />
        <g style={d(1.15)}><Check cx={170} cy={132} /></g>
      </g>
    </svg>
  );
}

/* 2 — Honest reviews: a phone with a review, stars fill one by one, then an "approved" tick pops */
function SceneReviews() {
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden>
      <circle cx="120" cy="96" r="70" className="fill-primary-soft" />
      <g className="tr-rise" style={d(0.1)}>
        <rect x="78" y="18" width="84" height="150" rx="16" className="fill-surface stroke-text" strokeWidth="3" />
        <rect x="106" y="25" width="28" height="5" rx="2.5" className="fill-border" />
        <circle cx="100" cy="56" r="10" className="fill-primary-soft" />
        <rect x="116" y="50" width="34" height="6" rx="3" className="fill-border" />
        <rect x="116" y="60" width="24" height="5" rx="2.5" className="fill-border" />
        <rect x="90" y="110" width="60" height="6" rx="3" className="fill-border" />
        <rect x="90" y="122" width="50" height="6" rx="3" className="fill-border" />
        <rect x="90" y="134" width="56" height="6" rx="3" className="fill-border" />
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <polygon key={i} points={starPoints(94 + i * 13, 88, 7)} className="tr-pop fill-rating" style={d(0.45 + i * 0.12)} />
      ))}
      <g className="tr-pop" style={d(1.2)}>
        <g className="tr-float">
          <circle cx="172" cy="46" r="20" className="fill-primary" />
          <path d="M162 46l6 6 11-12" fill="none" className="stroke-surface" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M160 62l-6 10 14-6z" className="fill-primary" />
        </g>
      </g>
    </svg>
  );
}

/* 3 — Clear costs: a receipt prints out, then a Taka coin drops and bounces */
function SceneCosts() {
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden>
      <circle cx="120" cy="96" r="70" className="fill-primary-soft" />
      <g className="tr-print" style={d(0.1)}>
        <path d="M70 26h100v128l-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8z" className="fill-surface stroke-border" strokeWidth="2" strokeLinejoin="round" />
        <HealthIcon name="stethoscope" x={82} y={38} width={22} height={22} className="text-primary-ink" />
        <rect x="110" y="44" width="46" height="7" rx="3.5" className="fill-border" />
        <rect x="82" y="72" width="44" height="6" rx="3" className="fill-border" />
        <rect x="138" y="72" width="20" height="6" rx="3" className="fill-primary/40" />
        <rect x="82" y="88" width="36" height="6" rx="3" className="fill-border" />
        <rect x="138" y="88" width="20" height="6" rx="3" className="fill-primary/40" />
        <line x1="82" y1="106" x2="158" y2="106" className="stroke-border" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="82" y="116" width="30" height="8" rx="4" className="fill-text/70" />
        <rect x="130" y="114" width="28" height="12" rx="6" className="fill-primary" />
      </g>
      <g className="tr-drop" style={d(0.8)}>
        <circle cx="178" cy="134" r="22" className="fill-rating" />
        <circle cx="178" cy="134" r="17" className="fill-none stroke-surface/70" strokeWidth="2" />
        <text x="178" y="146" textAnchor="middle" className="fill-surface" fontSize="34" fontWeight="700" fontFamily="system-ui, sans-serif">৳</text>
      </g>
    </svg>
  );
}

/* 4 — Privacy: the phone number turns into dots and a lock clicks shut */
function ScenePrivacy() {
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden>
      <circle cx="120" cy="96" r="70" className="fill-primary-soft" />
      <g className="tr-rise" style={d(0.1)}>
        <rect x="56" y="18" width="84" height="150" rx="16" className="fill-surface stroke-text" strokeWidth="3" />
        <rect x="84" y="25" width="28" height="5" rx="2.5" className="fill-border" />
        <circle cx="98" cy="64" r="16" className="fill-primary-soft" />
        <HealthIcon name="family" x={86} y={52} width={24} height={24} className="text-primary-ink" />
        <rect x="76" y="90" width="44" height="6" rx="3" className="fill-border" />
        <rect x="68" y="108" width="60" height="22" rx="11" className="fill-background stroke-border" strokeWidth="1.5" />
      </g>
      <g className="tr-fadeout" style={d(0.6)}>
        <text x="98" y="123" textAnchor="middle" className="fill-text" fontSize="10" fontWeight="700" fontFamily="monospace">01XXX-XXXXXX</text>
      </g>
      <g className="tr-fadein" style={d(1.0)}>
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={82 + i * 8} cy={119} r={3} className="fill-text" />
        ))}
      </g>
      <g className="tr-rise" style={d(0.35)}>
        <path d="M164 104v-12a16 16 0 0 1 32 0v12" fill="none" className="tr-shackle stroke-primary" strokeWidth="7" strokeLinecap="round" style={d(1.1)} />
        <rect x="154" y="102" width="52" height="42" rx="10" className="fill-primary" />
        <circle cx="180" cy="119" r="5" className="fill-surface" />
        <rect x="178" y="121" width="4" height="10" rx="2" className="fill-surface" />
      </g>
      <circle cx="180" cy="122" r="30" className="tr-ripple fill-none stroke-primary" strokeWidth="2.5" style={d(1.4)} />
    </svg>
  );
}

const scenes: ReactNode[] = [<SceneVerified key="v" />, <SceneReviews key="r" />, <SceneCosts key="c" />, <ScenePrivacy key="p" />];

const T = {
  en: {
    eyebrow: "Why Dukhee", title: "Why you can trust Dukhee", sub: "Four promises we keep — easy to see.",
    items: [
      { title: "Real doctors", text: "Every doctor's BMDC registration is checked." },
      { title: "Honest reviews", text: "Only real patients review. We check each one." },
      { title: "Clear costs", text: "See the fee before you go. No surprises." },
      { title: "Your number is safe", text: "We never show your phone number without permission." },
    ],
  },
  bn: {
    eyebrow: "কেন দূঃখি", title: "কেন দূঃখির ওপর ভরসা করবেন", sub: "আমাদের চারটি কথা — যা আমরা সবসময় রাখি।",
    items: [
      { title: "আসল ডাক্তার", text: "প্রত্যেক ডাক্তারের BMDC নিবন্ধন আমরা যাচাই করি।" },
      { title: "সৎ রিভিউ", text: "শুধু সত্যিকারের রোগীরাই রিভিউ দেন। প্রতিটি আমরা দেখে নিই।" },
      { title: "খরচ আগেই জানুন", text: "যাওয়ার আগেই ফি দেখে নিন। পরে কোনো চমক নেই।" },
      { title: "আপনার নম্বর নিরাপদ", text: "অনুমতি ছাড়া আপনার ফোন নম্বর কখনো দেখানো হয় না।" },
    ],
  },
};

export default function Trust({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
      <SectionTitle eyebrow={t.eyebrow} title={t.title} subtitle={t.sub} className="mb-8 sm:mb-10" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.items.map(({ title, text }, i) => (
          <li key={i} className="group">
            <div className="h-full rounded-[24px] border border-border bg-surface p-3 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-background">
                <span className="absolute left-3 top-3 z-10 grid h-7 w-7 place-items-center rounded-full bg-surface text-sm font-bold text-primary-ink shadow-soft">{num(lang, i + 1)}</span>
                <div className="transition-transform duration-500 group-hover:scale-105">{scenes[i]}</div>
              </div>
              <div className="px-2 pb-2 pt-4 text-center">
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
