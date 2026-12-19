"use client";

import { useState } from "react";
import { BadgeCheck, Search, ShieldCheck } from "lucide-react";
import Button from "../Button";
import { lp, type Lang } from "@/lib/i18n";

const T = {
  en: {
    badge: "Trusted care for Bangladesh", h1a: "Healthcare for", h1b: "everyone",
    lead: "Verified doctors, honest reviews and affordable care — all in one place.",
    cta: "Find a Doctor", c1: "BMDC verified", c2: "Approved reviews only", f1: "Verified doctors", f2: "BMDC checked",
  },
  bn: {
    badge: "বাংলাদেশের জন্য বিশ্বস্ত চিকিৎসাসেবা", h1a: "সবার জন্য", h1b: "চিকিৎসাসেবা",
    lead: "যাচাই করা ডাক্তার, সত্যিকারের রোগীর রিভিউ আর কম খরচে চিকিৎসা — গ্রাম থেকে শহর, সব এক জায়গায়।",
    cta: "ডাক্তার খুঁজুন", c1: "BMDC দিয়ে যাচাই করা", c2: "শুধু অনুমোদিত রিভিউ", f1: "যাচাই করা ডাক্তার", f2: "BMDC দিয়ে যাচাই",
  },
};

// Full-width hero: the video covers the whole section, with a light overlay so the
// theme stays light and the text stays readable.
// Video: Mixkit #28149 (free licence) — public/hero.mp4 + hero.webm; animated gradient if both fail.
export default function Hero({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [videoOk, setVideoOk] = useState(true);

  return (
    <section data-no-reveal className="hero-fallback relative isolate overflow-hidden">
      {videoOk && (
        <video
          className="absolute inset-0 -z-10 h-full w-full object-cover"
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
      {/* Light overlay: from the bottom on mobile, from the left on desktop */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-surface via-surface/85 to-surface/20 md:bg-gradient-to-r md:from-surface md:via-surface/80 md:to-surface/0" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-background to-transparent" />

      <div className="mx-auto flex min-h-[560px] max-w-6xl items-end px-4 pb-12 pt-48 sm:min-h-[580px] md:items-center md:py-20">
        <div className="max-w-xl animate-fade-up">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-sm font-semibold text-primary-ink shadow-soft">
            <BadgeCheck className="h-4 w-4" aria-hidden /> {t.badge}
          </span>
          <h1 className="mt-4 text-[2.4rem] font-extrabold leading-[1.08] text-primary-ink sm:text-5xl lg:text-6xl">
            {t.h1a}<br /> {t.h1b}
          </h1>
          <p className="mt-4 max-w-md text-lg text-text/80">
            {t.lead}
          </p>
          <Button href={lp(lang, "/doctors")} size="lg" className="mt-7 rounded-full px-7" icon={<Search />}>
            {t.cta}
          </Button>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem] font-medium text-text/80">
            <li className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-primary-ink" aria-hidden /> {t.c1}</li>
            <li className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-primary-ink" aria-hidden /> {t.c2}</li>
          </ul>
        </div>
      </div>

      <div aria-hidden className="absolute bottom-10 right-6 hidden items-center gap-3 rounded-card bg-surface/95 px-4 py-3 shadow-lift lg:flex xl:right-[max(1.5rem,calc((100vw-72rem)/2))]">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-primary-ink">
          <BadgeCheck className="h-5 w-5" />
        </span>
        <span className="leading-tight">
          <span className="block font-semibold">{t.f1}</span>
          <span className="block text-sm text-muted">{t.f2}</span>
        </span>
      </div>
    </section>
  );
}
