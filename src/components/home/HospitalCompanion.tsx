"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock, FileText, MessageCircle, Pill, Route, Stethoscope, Sun, Sunset, TestTube, Ticket } from "lucide-react";
import Button from "../Button";
import { lp, type Lang } from "@/lib/i18n";

/*
 * Hospital companion — for elderly and village people who find hospitals hard.
 * Picture story (14s loop, only while on screen): our companion walks hand in hand with an
 * elderly patient through a hospital day — ticket → tests → reports → doctor → medicine & home.
 * A teal trail grows behind them, each stop fills with a tick and a little burst when they
 * arrive, a speech bubble says what is happening, and a chip shows the day passing.
 * Driven by requestAnimationFrame + getPointAtLength, so it works the same in every browser.
 * With reduced motion (or before JS) it shows the finished day.
 */

const PATH = "M60 120 H360 C440 120 440 290 360 290 H110";
const LOOP = 14000; // ms

// stops: position, label, share of the path, and the bubble text while waiting there
const stops = [
  { x: 60, y: 120, label: "Ticket & serial", icon: Ticket, at: 0, done: "Serial taken", go: "",
    bn: { label: "টিকিট ও সিরিয়াল", done: "সিরিয়াল নেওয়া হলো", go: "" } },
  { x: 210, y: 120, label: "Tests", icon: TestTube, at: 0.1919, done: "Tests done", go: "Going for tests",
    bn: { label: "টেস্ট", done: "টেস্ট হয়ে গেছে", go: "টেস্ট করাতে যাচ্ছি" } },
  { x: 360, y: 120, label: "Reports", icon: FileText, at: 0.3838, done: "Reports collected", go: "Getting the reports",
    bn: { label: "রিপোর্ট", done: "রিপোর্ট হাতে পেলাম", go: "রিপোর্ট আনতে যাচ্ছি" } },
  { x: 330, y: 290, label: "Show the doctor", icon: Stethoscope, at: 0.7185, done: "Doctor has seen them", go: "Going to the doctor",
    bn: { label: "ডাক্তার দেখানো", done: "ডাক্তার দেখে নিলেন", go: "ডাক্তারের কাছে যাচ্ছি" } },
  { x: 110, y: 290, label: "Medicine & home", icon: Pill, at: 1, done: "Going home, all done", go: "Getting medicines",
    bn: { label: "ওষুধ ও বাড়ি", done: "সব শেষ, বাড়ি ফিরছি", go: "ওষুধ কিনতে যাচ্ছি" } },
];
// timeline: [time, share of path] — wait at each stop, then walk to the next
const TIMELINE: [number, number][] = [
  [0, 0], [0.07, 0], [0.19, 0.1919], [0.27, 0.1919], [0.39, 0.3838], [0.47, 0.3838],
  [0.63, 0.7185], [0.71, 0.7185], [0.85, 1], [1, 1],
];

function progressAt(t: number) {
  for (let i = 1; i < TIMELINE.length; i++) {
    const [t1, p1] = TIMELINE[i];
    const [t0, p0] = TIMELINE[i - 1];
    if (t <= t1) return p0 + ((p1 - p0) * (t - t0)) / (t1 - t0 || 1);
  }
  return 1;
}

const helpIcons = [Ticket, Route, FileText, Stethoscope, MessageCircle, Pill];

const T = {
  en: {
    eyebrow: "Hospital companion", title: "We stay with you at the hospital, all day",
    lead: "For elderly people and anyone who finds hospitals hard. Our companion goes with you, does all the running around and explains everything in simple words.",
    help: ["Get the ticket and serial", "Take you to every test and room", "Collect all your reports", "Show the reports to the doctor", "Explain the doctor's advice simply", "Help with medicines and going home"],
    cta: "Book a companion", soon: "Online booking is coming soon",
    scene: "A Dukhee companion walks with an elderly patient from the ticket counter to tests, reports, the doctor, and home",
    morning: "Morning", afternoon: "Afternoon", evening: "Evening",
  },
  bn: {
    eyebrow: "হাসপাতাল সঙ্গী", title: "হাসপাতালে সারাদিন আমরা আপনার পাশে",
    lead: "বয়স্ক মানুষ আর যাঁদের কাছে হাসপাতালের নিয়মকানুন কঠিন লাগে, তাঁদের জন্য। আমাদের সঙ্গী আপনার সাথে যাবেন, সব দৌড়াদৌড়ি নিজেই করবেন আর সহজ ভাষায় সব বুঝিয়ে দেবেন।",
    help: ["টিকিট কাটা আর সিরিয়াল নেওয়া", "প্রতিটি টেস্ট আর রুমে সাথে নিয়ে যাওয়া", "সব রিপোর্ট তুলে আনা", "ডাক্তারকে রিপোর্ট দেখানো", "ডাক্তারের পরামর্শ সহজ করে বুঝিয়ে বলা", "ওষুধ কেনা আর বাড়ি ফেরায় সাহায্য"],
    cta: "সঙ্গী বুক করুন", soon: "অনলাইনে বুকিং শীঘ্রই চালু হবে",
    scene: "দূঃখির সঙ্গী একজন বয়স্ক রোগীকে নিয়ে টিকিট কাউন্টার থেকে টেস্ট, রিপোর্ট, ডাক্তার হয়ে বাড়ি পর্যন্ত যান",
    morning: "সকাল", afternoon: "দুপুর", evening: "সন্ধ্যা",
  },
};
type Tx = (typeof T)["en"];

export default function HospitalCompanion({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section id="hospital-companion" className="scroll-mt-40 bg-surface py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <p className="text-sm font-semibold text-primary-ink">{t.eyebrow}</p>
          <h2 className="mt-2 text-[1.75rem] font-bold leading-tight sm:text-4xl">{t.title}</h2>
          <p className="mt-3 max-w-xl text-lg text-muted">
            {t.lead}
          </p>

          <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {t.help.map((text, i) => {
              const Icon = helpIcons[i];
              return (
              <li key={text} className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary-ink">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="font-medium leading-snug">{text}</span>
              </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button href={lp(lang, "/hospital-companion")} size="lg" className="rounded-full" icon={<ArrowRight />}>
              {t.cta}
            </Button>
            <span className="inline-flex items-center gap-1.5 text-muted">
              <Clock className="h-4 w-4" aria-hidden /> {t.soon}
            </span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[560px] rounded-[24px] border border-border bg-background p-3 sm:p-5">
          <HospitalDay t={t} lang={lang} />
        </div>
      </div>
    </section>
  );
}

type Frame = { p: number; x: number; y: number; flip: boolean; walking: boolean; reached: number; t: number };
const FINAL: Frame = { p: 1, x: 110, y: 290, flip: true, walking: false, reached: stops.length - 1, t: 1 };

function HospitalDay({ t: tx, lang }: { t: Tx; lang: Lang }) {
  const pathRef = useRef<SVGPathElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [f, setF] = useState<Frame>(FINAL);

  useEffect(() => {
    const path = pathRef.current;
    const box = boxRef.current;
    if (!path || !box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const L = path.getTotalLength();
    let raf = 0;
    let start = 0;
    let running = false;

    const tick = (now: number) => {
      if (!start) start = now;
      const t = ((now - start) % LOOP) / LOOP;
      const p = progressAt(t);
      const pt = path.getPointAtLength(p * L);
      const ahead = path.getPointAtLength(Math.min(p + 0.01, 1) * L);
      const prevX = path.getPointAtLength(Math.max(p - 0.01, 0) * L).x;
      const reached = stops.reduce((r, s, i) => (p >= s.at - 0.002 ? i : r), 0);
      const walking = TIMELINE.some(([t1, p1], i) => i > 0 && t < t1 && t > TIMELINE[i - 1][0] && p1 !== TIMELINE[i - 1][1]);
      setF({ p, x: pt.x, y: pt.y, flip: ahead.x < prevX - 0.01 || (p > 0.55 && !walking), walking, reached, t });
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        start = 0;
        raf = requestAnimationFrame(tick);
      } else if (!e.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    }, { threshold: 0.2 });
    io.observe(box);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const fade = f.t > 0.95 ? Math.max(0, 1 - (f.t - 0.95) / 0.05) : f.t < 0.02 ? f.t / 0.02 : 1;
  const current = stops[f.reached];
  const next = stops[Math.min(f.reached + 1, stops.length - 1)];
  const bn = lang === "bn";
  const bubble = f.walking ? (bn ? next.bn.go : next.go) : bn ? current.bn.done : current.done;
  const phase = f.t < 0.4 ? "morning" : f.t < 0.75 ? "afternoon" : "evening";
  const day = tx[phase];

  return (
    <div ref={boxRef} className="relative">
      <svg viewBox="0 0 470 360" className="h-auto w-full" role="img"
        aria-label={tx.scene}>
        {/* route + teal trail that grows behind the walkers */}
        <path ref={pathRef} d={PATH} fill="none" className="stroke-border" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d={PATH} fill="none" className="stroke-primary" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"
          pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - f.p} opacity={0.35 + 0.65 * fade} />
        <path d={PATH} fill="none" className="stroke-surface" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />

        {stops.map(({ x, y, label: en, bn: b, icon: Icon }, i) => {
          const label = lang === "bn" ? b.label : en;
          const done = i <= f.reached;
          const justNow = i === f.reached && !f.walking;
          return (
            <g key={en}>
              {justNow && <circle cx={x} cy={y} r="30" className="hc-burst fill-none stroke-primary" strokeWidth="3" style={{ transformOrigin: `${x}px ${y}px` }} />}
              <circle cx={x} cy={y} r="28" className={`transition-colors duration-500 ${done ? "fill-primary stroke-primary" : "fill-surface stroke-border"}`} strokeWidth="3" />
              {done ? (
                <path d={`M${x - 10} ${y}l7 7 13-14`} fill="none" className="stroke-surface" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <Icon x={x - 12} y={y - 12} width={24} height={24} className="text-primary-ink" aria-hidden />
              )}
              <text x={x} y={y + 52} textAnchor="middle"
                className={`font-heading text-[15px] font-bold transition-colors ${done ? "fill-primary-ink" : "fill-text"}`}>{label}</text>
            </g>
          );
        })}

        {/* the two walkers */}
        <g transform={`translate(${f.x} ${f.y - 20})`} opacity={fade}>
          <g className={f.walking ? "hc-bob" : undefined}>
            <g transform={`scale(${f.flip ? -1.5 : 1.5} 1.5)`}>
              <Walkers walking={f.walking} />
            </g>
          </g>
        </g>
      </svg>

      {/* speech bubble that travels with them */}
      <div
        aria-hidden
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-full transition-opacity duration-300"
        style={{ left: `${Math.min(Math.max((f.x / 470) * 100, 18), 82)}%`, top: `${((f.y - 90) / 360) * 100}%`, opacity: fade }}
      >
        <span className="relative block whitespace-nowrap rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-text shadow-lift sm:text-sm">
          {bubble}
          <span className="absolute left-1/2 top-full -ml-1.5 h-0 w-0 border-x-[6px] border-t-[7px] border-x-transparent border-t-surface" />
        </span>
      </div>

      {/* the day passes */}
      <span className="absolute left-1/2 top-[57%] inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-muted shadow-soft sm:text-sm">
        {phase === "evening" ? <Sunset className="h-4 w-4 text-primary-ink" aria-hidden /> : <Sun className="h-4 w-4 text-primary-ink" aria-hidden />}
        {day}
      </span>
    </div>
  );
}

// Two small figures around (0,0) = the point on the path; drawn facing right
function Walkers({ walking }: { walking: boolean }) {
  return (
    <g>
      <ellipse cx="0" cy="14" rx="24" ry="3.5" className="fill-text/10" />
      {/* elderly patient (behind, left): grey hair, cane */}
      <g transform="translate(-11 0)">
        <path d="M-15 -6 L-18 13" className="stroke-text" strokeWidth="2.2" strokeLinecap="round" />
        <g className={walking ? "hc-step-a" : undefined} style={{ transformOrigin: "-3px -4px" }}>
          <rect x="-5" y="-4" width="4" height="17" rx="2" className="fill-text" />
        </g>
        <g className={walking ? "hc-step-b" : undefined} style={{ transformOrigin: "3px -4px" }}>
          <rect x="1" y="-4" width="4" height="17" rx="2" className="fill-text" />
        </g>
        <rect x="-8" y="-27" width="16" height="25" rx="6" className="fill-border" />
        <path d="M-7 -20 L-15 -7" className="stroke-border" strokeWidth="5" strokeLinecap="round" />
        <circle cx="0" cy="-34" r="7.5" style={{ fill: "var(--avatar-skin-2)" }} />
        <path d="M-7.5 -36c0-5 3.5-8 7.5-8s7.5 3 7.5 8c-2-2.5-4.5-3.5-7.5-3.5s-5.5 1-7.5 3.5z" className="fill-muted/60" />
        <circle cx="3.5" cy="-34.5" r="1.1" style={{ fill: "var(--avatar-hair)" }} />
      </g>
      {/* hands joined */}
      <path d="M-4 -18 Q0 -14 4 -17" fill="none" className="stroke-primary" strokeWidth="4" strokeLinecap="round" />
      {/* companion (front, right): teal uniform, ID badge, file of reports */}
      <g transform="translate(12 0)">
        <g className={walking ? "hc-step-b" : undefined} style={{ transformOrigin: "-3px -4px" }}>
          <rect x="-5" y="-4" width="4" height="17" rx="2" className="fill-text" />
        </g>
        <g className={walking ? "hc-step-a" : undefined} style={{ transformOrigin: "3px -4px" }}>
          <rect x="1" y="-4" width="4" height="17" rx="2" className="fill-text" />
        </g>
        <rect x="-8" y="-29" width="16" height="27" rx="6" className="fill-primary" />
        <rect x="6" y="-22" width="9" height="12" rx="1.5" className="fill-surface stroke-primary-ink" strokeWidth="1.2" />
        <path d="M8 -18.5h5M8 -15.5h5" className="stroke-primary-ink" strokeWidth="1" />
        <rect x="-4" y="-24" width="5" height="6" rx="1" className="fill-surface" />
        <circle cx="0" cy="-36" r="7.5" style={{ fill: "var(--avatar-skin-1)" }} />
        <path d="M-7.5 -37c0-5 3.5-8.5 7.5-8.5s7.5 3.5 7.5 8.5c-2-2.5-4.5-3.5-7.5-3.5s-5.5 1-7.5 3.5z" style={{ fill: "var(--avatar-hair)" }} />
        <circle cx="3.5" cy="-36" r="1.1" style={{ fill: "var(--avatar-hair)" }} />
      </g>
    </g>
  );
}
