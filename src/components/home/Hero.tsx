"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Droplet, HeartPulse, Search, ShieldCheck, Star } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    h1a: "Healthcare", h1b: "for everyone.",
    lead: "Verified doctors, honest reviews and blood donors — all in one place.",
    find: "Find a Doctor",
    b1: ["BMDC", "Verified doctors"], b2: ["Real", "Patient reviews"], b3: ["Blood", "Donors via our team"],
    more: "See more",
  },
  bn: {
    h1a: "সুস্থতা", h1b: "হোক সবার।",
    lead: "যাচাই করা ডাক্তার, রোগীর সত্যি রিভিউ আর রক্তদাতা — সব এক জায়গায়।",
    find: "ডাক্তার খুঁজুন",
    b1: ["BMDC", "যাচাই করা ডাক্তার"], b2: ["সত্যি", "রোগীর রিভিউ"], b3: ["রক্ত", "টিমের মাধ্যমে রক্তদাতা"],
    more: "নিচে দেখুন",
  },
};

type Bubble = { href: string; icon: React.ReactNode; big: string; small: string; className: string; blood?: boolean };

// Round, see-through bubble that floats over the video (desktop).
function FloatBubble({ b, delay }: { b: Bubble; delay: string }) {
  return (
    <Link
      href={b.href}
      style={{ animationDelay: delay }}
      className={cn(
        "absolute flex flex-col items-center justify-center rounded-full bg-overlay/45 text-center text-surface shadow-lift backdrop-blur-md transition hover:bg-overlay/60 motion-safe:animate-[trFloat_6s_ease-in-out_infinite]",
        b.className,
      )}
    >
      <span className={cn("grid h-11 w-11 place-items-center rounded-full", b.blood ? "bg-emergency" : "bg-primary")}>{b.icon}</span>
      <span className="mt-2 font-heading text-2xl font-extrabold leading-none xl:text-[1.7rem]">{b.big}</span>
      <span className="mt-1 max-w-[9.5rem] text-[0.95rem] font-medium leading-snug text-surface/90">{b.small}</span>
    </Link>
  );
}

// Full-bleed hero: the video fills the section with a teal tint, round bubbles float on it,
// and a big headline sits where the video fades into the page.
// Video: Mixkit #28149 (free licence) — public/hero.mp4 + hero.webm; animated gradient if both fail.
export default function Hero({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [videoOk, setVideoOk] = useState(true);
  const ic = "h-5 w-5 text-surface";

  const bubbles: Bubble[] = [
    { href: "/doctors", icon: <ShieldCheck className={ic} />, big: t.b1[0], small: t.b1[1], className: "left-[2%] top-0 h-52 w-52" },
    { href: "/doctors", icon: <Star className={ic} />, big: t.b2[0], small: t.b2[1], className: "left-[15%] top-[200px] h-44 w-44" },
    { href: "/blood", icon: <Droplet className={ic} />, big: t.b3[0], small: t.b3[1], className: "right-[15%] top-[220px] h-44 w-44", blood: true },
  ];

  return (
    <section data-no-reveal className="hero-fallback relative isolate overflow-hidden">
      {videoOk && (
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero-poster.jpg"
          aria-hidden
          onError={() => setVideoOk(false)}
        >
          <source src="/hero.mp4" type="video/mp4" />
          {/* fall back only when the last source fails too */}
          <source src="/hero.webm" type="video/webm" onError={() => setVideoOk(false)} />
        </video>
      )}
      {/* Teal tint over the video, then a soft fade into the page at the bottom */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-primary-ink/70 via-primary/45 to-primary/20" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[48%] bg-gradient-to-t from-background via-background/95 to-transparent" />

      {/* Logo tab hanging from the top */}
      <div aria-hidden className="mx-auto flex w-fit items-center gap-3 rounded-b-[1.75rem] bg-primary px-7 py-4 shadow-lift sm:px-12 sm:py-6">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface text-primary-ink sm:h-12 sm:w-12">
          <HeartPulse className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.25} />
        </span>
        <span className="flex flex-col">
          <span className="font-heading text-2xl font-extrabold leading-none tracking-tight text-surface sm:text-[2rem]">Dukhee</span>
          <span lang="bn" className="mt-1 text-sm font-semibold leading-none text-surface/90">দূঃখি</span>
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-4">
        {/* Desktop: bubbles float in their own zone above the headline, so they never cover it */}
        <div className="relative mt-6 hidden h-[380px] lg:block">
        {bubbles.map((b, i) => <FloatBubble key={i} b={b} delay={`${i * -1.7}s`} />)}

        {/* Main call: big round button with soft rings (desktop) */}
        <Link
          href="/doctors"
          className="group absolute right-[2%] top-0 flex h-56 w-56 items-center justify-center"
        >
          <span aria-hidden className="absolute inset-0 rounded-full border-2 border-surface/70 motion-safe:animate-[trRipple_2.6s_ease-out_infinite]" />
          <span aria-hidden className="absolute inset-0 rounded-full border-2 border-surface/50 motion-safe:animate-[trRipple_2.6s_ease-out_1.3s_infinite]" />
          <span className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-overlay/50 text-surface shadow-lift backdrop-blur-md transition group-hover:bg-primary">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-primary transition group-hover:bg-surface">
              <Search className="h-6 w-6 text-surface group-hover:text-primary-ink" />
            </span>
            <span className="mt-3 font-heading text-[1.7rem] font-extrabold leading-tight">{t.find}</span>
          </span>
        </Link>
        </div>

        <div className="flex min-h-[500px] flex-col items-center justify-end pb-10 pt-10 text-center sm:min-h-[560px] lg:min-h-0 lg:pt-2">
          <h1 className="animate-fade-up font-heading font-extrabold uppercase leading-[0.95] tracking-tight text-primary-ink [text-wrap:balance]">
            <span className={cn("block text-[clamp(2.9rem,11vw,4rem)] lg:text-[clamp(4.5rem,6.6vw,7rem)]", lang === "bn" && "lg:mr-[0.3em] lg:inline")}>{t.h1a}</span>
            <span className={cn("block text-[clamp(2.5rem,9.5vw,3.5rem)]", lang === "bn" ? "lg:inline lg:text-[clamp(4.5rem,6.6vw,7rem)]" : "lg:text-[clamp(4rem,6vw,6.25rem)]")}>{t.h1b}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-text/80">{t.lead}</p>

          {/* Mobile and tablet: the same actions as simple buttons */}
          <div className="mt-6 grid w-full max-w-md gap-3 lg:hidden">
            <Link href="/doctors" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-lg font-semibold text-surface shadow-lift transition hover:bg-primary-hover">
              <Search className="h-5 w-5" aria-hidden /> {t.find}
            </Link>
            <ul className="grid grid-cols-3 gap-2">
              {bubbles.map((b, i) => (
                <li key={i}>
                  <Link href={b.href} className="flex h-full min-h-11 flex-col items-center gap-1 rounded-card border border-border bg-surface px-1.5 py-2.5 text-center shadow-soft">
                    <span className={cn("grid h-8 w-8 place-items-center rounded-full", b.blood ? "bg-emergency" : "bg-primary")}>
                      {b.icon}
                    </span>
                    <span className="text-sm font-semibold leading-tight">{b.small}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#main-after-hero"
            aria-label={t.more}
            className="mt-6 hidden h-11 w-11 place-items-center rounded-full border-2 border-primary text-primary-ink transition hover:bg-primary-soft lg:grid motion-safe:animate-[trFloat_2.4s_ease-in-out_infinite]"
          >
            <ChevronDown className="h-5 w-5" aria-hidden />
          </a>
        </div>
      </div>
      <span id="main-after-hero" className="absolute bottom-0" aria-hidden />
    </section>
  );
}
