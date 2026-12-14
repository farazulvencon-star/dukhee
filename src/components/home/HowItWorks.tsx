"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Search, BadgeCheck, CalendarCheck, HeartPulse, MapPin, Star, UserRound, ReceiptText, Clock, Check, type LucideIcon } from "lucide-react";
import SectionTitle from "../SectionTitle";
import { cn } from "@/lib/cn";

/*
 * How it works — shown step by step on a phone, so people who rarely use apps can follow.
 * The phone plays 1 → 2 → 3 by itself once the section is on screen (pauses on hover/touch),
 * and each step can be tapped. Screens are SAMPLE designs (no real doctor data); labelled below the phone.
 * Keyframes: globals.css "How it works phone" (.hw-*).
 */

const STEP_MS = 5200;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Search, title: "Search", text: "Type the doctor type or your problem, and choose your district." },
  { icon: BadgeCheck, title: "Check", text: "See the Verified badge, BMDC number, fee and approved reviews." },
  { icon: CalendarCheck, title: "Book", text: "Pick a day and time. Your serial is booked — no waiting in line." },
];

function Typing({ text, start = 300 }: { text: string; start?: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => { i++; setN(i); if (i < text.length) t = setTimeout(tick, 90); };
    t = setTimeout(tick, start);
    return () => clearTimeout(t);
  }, [text, start]);
  return (
    <span>
      {text.slice(0, n)}
      <span className="hw-caret ml-px inline-block h-3.5 w-px translate-y-0.5 bg-primary" />
    </span>
  );
}

function Tap({ className, delay }: { className: string; delay: number }) {
  return <span aria-hidden className={cn("hw-tap pointer-events-none absolute h-9 w-9 rounded-full bg-primary/30 ring-2 ring-primary/40", className)} style={d(delay)} />;
}

function ScreenSearch() {
  return (
    <div className="relative flex h-full flex-col gap-2.5 p-3">
      <div className="flex items-center gap-2 rounded-full border border-primary bg-surface px-3 py-2 text-[13px] shadow-soft">
        <Search className="h-4 w-4 text-primary" aria-hidden />
        <Typing text="Heart doctor" />
      </div>
      <div className="hw-in flex gap-1.5" style={d(1.5)}>
        <span className="flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-surface"><MapPin className="h-3 w-3" aria-hidden /> Your district</span>
        <span className="rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] text-muted">Cardiology</span>
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} className={cn("hw-in flex items-center gap-2.5 rounded-xl border bg-surface p-2.5", i === 0 ? "border-primary/50" : "border-border")} style={d(1.9 + i * 0.2)}>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary-soft text-primary"><UserRound className="h-5 w-5" aria-hidden /></span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1 text-[12px] font-bold">Doctor {i + 1} <BadgeCheck className="h-3.5 w-3.5 text-primary" aria-hidden /></span>
            <span className="block text-[11px] text-muted">Cardiologist</span>
          </span>
          <span className="h-2 w-8 rounded-full bg-border" />
        </div>
      ))}
      <Tap className="left-[46%] top-[42%]" delay={3.2} />
    </div>
  );
}

function ScreenCheck() {
  return (
    <div className="relative flex h-full flex-col gap-2.5 p-3">
      <div className="hw-in flex flex-col items-center rounded-2xl bg-surface p-3 text-center shadow-soft" style={d(0.1)}>
        <span className="grid h-14 w-14 place-items-center rounded-full bg-primary-soft text-primary"><UserRound className="h-7 w-7" aria-hidden /></span>
        <span className="mt-1.5 text-[14px] font-bold">Doctor name</span>
        <span className="hw-pop mt-1 inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-surface" style={d(0.8)}>
          <BadgeCheck className="h-3.5 w-3.5" aria-hidden /> Verified
        </span>
        <span className="mt-1 font-mono text-[10px] text-muted">BMDC: A-•••••</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="hw-in rounded-xl bg-surface p-2 shadow-soft" style={d(1.2)}>
          <span className="flex items-center gap-1 text-[10px] text-muted"><ReceiptText className="h-3 w-3" aria-hidden /> Fee</span>
          <span className="mt-1 block text-[13px] font-bold text-primary">৳ ···</span>
        </div>
        <div className="hw-in rounded-xl bg-surface p-2 shadow-soft" style={d(1.4)}>
          <span className="flex items-center gap-1 text-[10px] text-muted"><Clock className="h-3 w-3" aria-hidden /> Chamber</span>
          <span className="mt-1 block h-2.5 w-14 rounded-full bg-border" />
        </div>
      </div>
      <div className="hw-in rounded-xl bg-surface p-2.5 shadow-soft" style={d(1.7)}>
        <span className="flex gap-0.5">
          {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="hw-pop h-4 w-4 fill-rating text-rating" style={d(2 + i * 0.12)} aria-hidden />)}
        </span>
        <span className="mt-1 block text-[10px] text-muted">Approved reviews</span>
        <span className="mt-1 block h-2 w-full rounded-full bg-border" />
        <span className="mt-1 block h-2 w-3/4 rounded-full bg-border" />
      </div>
      <span className="hw-in mt-auto rounded-full bg-primary py-2 text-center text-[12px] font-bold text-surface" style={d(2.4)}>Book serial</span>
      <Tap className="bottom-[2%] left-[42%]" delay={3.6} />
    </div>
  );
}

function ScreenBook() {
  const days = ["Sat", "Sun", "Mon", "Tue", "Wed"];
  const times = ["10:00", "11:30", "4:00", "5:30", "7:00", "8:30"];
  return (
    <div className="relative flex h-full flex-col gap-2.5 p-3">
      <span className="text-[12px] font-bold">Choose a day</span>
      <div className="flex gap-1.5">
        {days.map((day, i) => (
          <span key={day} className={cn("hw-in flex flex-1 flex-col items-center rounded-xl py-1.5 text-[10px]", i === 2 ? "hw-select bg-primary text-surface" : "bg-surface text-muted shadow-soft")} style={d(0.1 + i * 0.08)}>
            {day}<span className="text-[13px] font-bold">{i + 6}</span>
          </span>
        ))}
      </div>
      <span className="text-[12px] font-bold">Choose a time</span>
      <div className="grid grid-cols-3 gap-1.5">
        {times.map((t, i) => (
          <span key={t} className={cn("hw-in rounded-lg py-1.5 text-center text-[11px] font-semibold", i === 3 ? "hw-select bg-primary text-surface" : "bg-surface text-text shadow-soft")} style={d(0.6 + i * 0.06)}>{t}</span>
        ))}
      </div>
      <span className="hw-in mt-auto rounded-full bg-primary py-2 text-center text-[12px] font-bold text-surface" style={d(1.2)}>Confirm serial</span>
      <Tap className="bottom-[2%] left-[42%]" delay={2} />
      {/* success */}
      <div className="hw-success absolute inset-0 flex flex-col items-center justify-center bg-surface/95 p-4 text-center" style={d(2.5)}>
        <span className="hw-pop grid h-16 w-16 place-items-center rounded-full bg-primary text-surface shadow-lift" style={d(2.7)}><Check className="h-9 w-9" strokeWidth={3} aria-hidden /></span>
        <span className="mt-3 text-[15px] font-bold">Serial booked!</span>
        <span className="mt-1 text-[11px] text-muted">Mon · 5:30 PM</span>
      </div>
    </div>
  );
}

const screens = [ScreenSearch, ScreenCheck, ScreenBook];

export default function HowItWorks() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // start playing when the phone scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setRunning(true); return; }
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running || paused) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [step, running, paused]);

  const Screen = screens[step];

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <SectionTitle eyebrow="Three simple steps" title="How it works" subtitle="Watch how easy it is — on your phone." />
      <div
        ref={ref}
        className="grid items-center gap-8 md:grid-cols-[minmax(0,30rem)_auto] md:justify-center md:gap-12 lg:gap-20"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* steps */}
        <ol className="order-2 grid gap-3 md:order-1">
          {steps.map(({ icon: Icon, title, text }, i) => {
            const active = i === step;
            return (
              <li key={title}>
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  aria-current={active ? "step" : undefined}
                  className={cn(
                    "relative flex w-full items-start gap-4 overflow-hidden rounded-[20px] border p-4 text-left transition duration-300 sm:p-5",
                    active ? "border-primary/40 bg-surface shadow-lift" : "border-transparent bg-transparent hover:bg-surface/70",
                  )}
                >
                  <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-lg font-extrabold transition-colors duration-300", active ? "bg-primary text-surface" : "bg-primary-soft text-primary")}>
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 text-lg font-bold"><Icon className="h-5 w-5 text-primary" aria-hidden /> {title}</span>
                    <span className={cn("mt-1 block transition-colors", active ? "text-text" : "text-muted")}>{text}</span>
                  </span>
                  {/* time left on this step */}
                  {active && running && !paused && (
                    <span key={step} aria-hidden className="hw-progress absolute inset-x-0 bottom-0 h-1 origin-left bg-primary" style={{ animationDuration: `${STEP_MS}ms` }} />
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        {/* phone */}
        <div className="order-1 flex flex-col items-center md:order-2">
          <div className="relative h-[500px] w-[250px] rounded-[40px] border-[10px] border-text bg-text shadow-lift">
            <span aria-hidden className="absolute left-1/2 top-1.5 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-text" />
            <div className="relative h-full w-full overflow-hidden rounded-[30px] bg-background">
              {/* app bar */}
              <div className="flex items-center justify-between bg-surface px-3 pb-2 pt-6">
                <span className="flex items-center gap-1.5 font-heading text-[13px] font-extrabold text-primary">
                  <span className="grid h-5 w-5 place-items-center rounded-md bg-primary text-surface"><HeartPulse className="h-3 w-3" aria-hidden /></span>
                  Dukhee
                </span>
                <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold text-primary">Step {step + 1} of 3</span>
              </div>
              <div key={step} className="hw-screen h-[calc(100%-52px)]">
                <Screen />
              </div>
            </div>
          </div>
          <p className="mt-3 text-sm text-muted">Sample screens — the app is coming soon.</p>
        </div>
      </div>
    </section>
  );
}
