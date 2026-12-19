"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import FounderAvatar from "./FounderAvatar";
import { num, type Lang } from "@/lib/i18n";

// "From our founders" — a quote carousel over a soft looping video.
// Video: Mixkit #34372 (free licence) — public/founders-bg.mp4 + .webm, poster .jpg.
// TODO: when the owners send their names, photos and own words, replace `who` and
// add `photo` (e.g. /founders/name.jpg). Until then the words are signed by the team,
// with no invented names or faces.
type Word = { text: string; who: string; role: string; photo?: string };

const WORDS: Record<Lang, Word[]> = {
  en: [
    {
      text: "We started Dukhee because too many families in our villages travel far, spend a lot and still don't know which doctor to trust. We want that to change.",
      who: "Dukhee founders",
      role: "Why we started",
    },
    {
      text: "Every doctor on Dukhee is checked with BMDC, and every review is read by a person before it goes live. Trust has to be earned — we will not show anything fake.",
      who: "Dukhee founders",
      role: "Our promise",
    },
    {
      text: "Our Health Card is for people who need help the most. Good care should not depend on how much money you have or how far you live from the city.",
      who: "Dukhee founders",
      role: "For every village",
    },
  ],
  bn: [
    {
      text: "আমাদের গ্রামের অনেক পরিবার চিকিৎসার জন্য দূরে যায়, অনেক টাকা খরচ করে — তবু জানে না কোন ডাক্তারের ওপর ভরসা করবে। এই অবস্থা বদলাতেই আমরা দূঃখি শুরু করেছি।",
      who: "দূঃখির প্রতিষ্ঠাতারা",
      role: "কেন শুরু করলাম",
    },
    {
      text: "দূঃখির প্রত্যেক ডাক্তারকে BMDC দিয়ে যাচাই করা হয়, আর প্রতিটি রিভিউ প্রকাশের আগে একজন মানুষ পড়ে দেখেন। ভরসা অর্জন করতে হয় — তাই আমরা ভুয়া কিছু দেখাব না।",
      who: "দূঃখির প্রতিষ্ঠাতারা",
      role: "আমাদের কথা",
    },
    {
      text: "আমাদের হেলথ কার্ড তাঁদের জন্য, যাঁদের সাহায্য সবচেয়ে বেশি দরকার। ভালো চিকিৎসা কারো টাকার পরিমাণ বা শহর থেকে দূরত্বের ওপর নির্ভর করা উচিত নয়।",
      who: "দূঃখির প্রতিষ্ঠাতারা",
      role: "প্রতিটি গ্রামের জন্য",
    },
  ],
};

const T = {
  en: { aria: "Words from our founders", eyebrow: "From our founders", title: "Why we built Dukhee", prev: "Previous message", next: "Next message", msg: "Message " },
  bn: { aria: "প্রতিষ্ঠাতাদের কথা", eyebrow: "প্রতিষ্ঠাতাদের কথা", title: "কেন আমরা দূঃখি গড়েছি", prev: "আগের কথা", next: "পরের কথা", msg: "কথা " },
};

const INTERVAL = 7000;

export default function FounderWords({ lang }: { lang: Lang }) {
  const t = T[lang];
  const words = WORDS[lang];
  const [i, setI] = useState(0);
  const [videoOk, setVideoOk] = useState(true);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || words.length < 2) return;
    const n = words.length;
    const tm = setTimeout(() => setI((k) => (k + 1) % n), INTERVAL);
    return () => clearTimeout(tm);
  }, [i, inView, paused, words.length]);

  const go = (d: number) => setI((n) => (n + d + words.length) % words.length);
  const w = words[i];

  return (
    <section
      ref={ref}
      id="founders"
      aria-roledescription="carousel"
      aria-label={t.aria}
      className="founders-fallback relative isolate overflow-hidden py-16 sm:py-24"
    >
      {videoOk && (
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/founders-bg.jpg"
          aria-hidden
          onError={() => setVideoOk(false)}
        >
          <source src="/founders-bg.webm" type="video/webm" />
          <source src="/founders-bg.mp4" type="video/mp4" onError={() => setVideoOk(false)} />
        </video>
      )}
      {/* Light wash keeps the theme light and the text readable */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-background/90 via-primary-soft/80 to-background/90" />
      {/* Floating plus signs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {PLUSES.map((p, k) => (
          <span
            key={k}
            className="fw-plus absolute text-primary"
            style={{ left: p.x, top: p.y, width: p.s, height: p.s, opacity: p.o, ["--d" as string]: `${p.d}s`, ["--t" as string]: `${p.t}s` }}
          >
            <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor">
              <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" />
            </svg>
          </span>
        ))}
      </div>

      <div className="mx-auto max-w-4xl px-4 text-center">
        <p className="text-sm font-semibold text-primary-ink">{t.eyebrow}</p>
        <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">{t.title}</h2>

        <div
          className="relative mt-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div key={i} className="fw-in mx-auto max-w-2xl" aria-live="polite">
            <span className="mx-auto grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-surface text-primary-ink shadow-lift ring-4 ring-surface">
              {w.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={w.photo} alt={w.who} className="h-full w-full object-cover" />
              ) : (
                <FounderAvatar variant={(i % 3) as 0 | 1 | 2} />
              )}
            </span>
            <Quote className="mx-auto mt-6 h-8 w-8 text-primary" aria-hidden />
            <blockquote className="mt-3 text-lg leading-relaxed text-text sm:text-xl">“{w.text}”</blockquote>
            <p className="mt-5 font-bold text-text">{w.who}</p>
            <p className="text-muted">{w.role}</p>
          </div>

          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t.prev}
            className="absolute left-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-border bg-surface text-text shadow-soft transition hover:border-primary hover:text-primary-ink sm:grid lg:-left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t.next}
            className="absolute right-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-border bg-surface text-text shadow-soft transition hover:border-primary hover:text-primary-ink sm:grid lg:-right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-1">
          <button type="button" onClick={() => go(-1)} aria-label={t.prev} className="grid h-11 w-11 place-items-center rounded-full text-text sm:hidden">
            <ChevronLeft className="h-5 w-5" />
          </button>
          {words.map((_, k) => (
            <button
              key={k}
              type="button"
              onClick={() => setI(k)}
              aria-label={t.msg + num(lang, k + 1)}
              aria-current={k === i}
              className="grid h-11 w-8 place-items-center"
            >
              <span className={`block h-2 rounded-full transition-all duration-300 ${k === i ? "w-6 bg-primary" : "w-2 bg-primary/30"}`} />
            </button>
          ))}
          <button type="button" onClick={() => go(1)} aria-label={t.next} className="grid h-11 w-11 place-items-center rounded-full text-text sm:hidden">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

// Fixed positions so server and client render the same
const PLUSES = [
  { x: "4%", y: "12%", s: 34, o: 0.16, d: 0, t: 9 },
  { x: "14%", y: "62%", s: 56, o: 0.12, d: 1.5, t: 11 },
  { x: "9%", y: "84%", s: 22, o: 0.2, d: 3, t: 8 },
  { x: "24%", y: "26%", s: 18, o: 0.18, d: 2, t: 10 },
  { x: "70%", y: "10%", s: 26, o: 0.18, d: 0.8, t: 9 },
  { x: "84%", y: "30%", s: 60, o: 0.11, d: 2.4, t: 12 },
  { x: "92%", y: "70%", s: 30, o: 0.16, d: 1.2, t: 10 },
  { x: "76%", y: "82%", s: 20, o: 0.2, d: 3.4, t: 8 },
  { x: "48%", y: "90%", s: 16, o: 0.16, d: 0.4, t: 9 },
  { x: "56%", y: "4%", s: 14, o: 0.18, d: 2.8, t: 11 },
];
