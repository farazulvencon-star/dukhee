"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Droplet, HeartPulse, Search, ShieldCheck, Star, UserRound } from "lucide-react";
import MobileMenu from "../MobileMenu";
import LangSwitch from "../LangSwitch";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    h1a: "Healthcare for", h1b: "everyone.",
    find: "Find a Doctor", login: "Login", home: "Dukhee — Home", more: "See more",
    b1: ["BMDC", "Verified doctors"], b2: ["Real", "Patient reviews"], b3: ["Blood", "Donors via our team"],
  },
  bn: {
    h1a: "সুস্থতা হোক", h1b: "সবার।",
    find: "ডাক্তার খুঁজুন", login: "লগ ইন", home: "দূঃখি — হোম", more: "নিচে দেখুন",
    b1: ["BMDC", "যাচাই করা ডাক্তার"], b2: ["সত্যি", "রোগীর রিভিউ"], b3: ["রক্ত", "টিমের মাধ্যমে রক্তদাতা"],
  },
};

type Bubble = { href: string; icon: typeof ShieldCheck; big: string; small: string; pos: string; blood?: boolean };

// A round, see-through bubble that floats over the video.
function FloatBubble({ b, delay }: { b: Bubble; delay: string }) {
  const Icon = b.icon;
  return (
    <Link
      href={b.href}
      style={{ animationDelay: delay }}
      className={cn(
        "absolute flex flex-col items-center justify-center rounded-full bg-overlay/40 p-3 text-center text-surface shadow-lift backdrop-blur-md transition-colors hover:bg-overlay/60 motion-safe:animate-[trFloat_6s_ease-in-out_infinite]",
        b.pos,
      )}
    >
      <span className={cn("grid h-9 w-9 place-items-center rounded-full lg:h-12 lg:w-12", b.blood ? "bg-emergency" : "bg-primary")}>
        <Icon className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden />
      </span>
      <span className="mt-2 hidden font-heading text-[2rem] font-extrabold leading-none sm:block">{b.big}</span>
      <span className="mt-1.5 text-sm font-semibold leading-tight sm:text-base sm:font-medium sm:text-surface/90 lg:max-w-[10rem] lg:text-lg">{b.small}</span>
    </Link>
  );
}

/*
 * Home hero (user, 2026-12-26: "like guardianlife.com.bd's hero, no header"):
 * full-screen video with a teal tint, its own top bar (menu · hanging logo tab · language + login),
 * round bubbles floating on both sides, a huge headline where the video fades into the page.
 * The site header stays hidden on the home page until the hero is scrolled past (globals.css, .hero-past).
 * Video: Mixkit #28149 (free licence) — public/hero.mp4 + hero.webm; animated gradient if both fail.
 */
export default function Hero({ lang, userName = null }: { lang: Lang; userName?: string | null }) {
  const t = T[lang];
  const [videoOk, setVideoOk] = useState(true);
  const ref = useRef<HTMLElement>(null);

  // Show the site header once the hero has scrolled away
  useEffect(() => {
    const root = document.documentElement;
    const onScroll = () => {
      const h = ref.current?.offsetHeight ?? 0;
      root.classList.toggle("hero-past", window.scrollY > h - 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); root.classList.remove("hero-past"); };
  }, []);

  const bubbles: Bubble[] = [
    { href: "/doctors", icon: ShieldCheck, big: t.b1[0], small: t.b1[1], pos: "left-[-0.5rem] top-[24%] h-36 w-36 sm:left-[1%] sm:h-52 sm:w-52 lg:top-[20%] lg:h-56 lg:w-56" },
    { href: "/doctors", icon: Star, big: t.b2[0], small: t.b2[1], pos: "left-[22%] top-[44%] h-28 w-28 sm:left-[6%] sm:top-[48%] sm:h-44 sm:w-44 lg:top-[45%] lg:h-48 lg:w-48" },
    { href: "/blood", icon: Droplet, big: t.b3[0], small: t.b3[1], pos: "right-[-0.5rem] top-[47%] h-32 w-32 sm:right-[1%] sm:top-[50%] sm:h-44 sm:w-44 lg:top-[47%] lg:h-44 lg:w-44", blood: true },
  ];

  return (
    <section
      id="hero"
      ref={ref}
      data-no-reveal
      className="hero-fallback relative h-[100svh] min-h-[620px] overflow-hidden sm:min-h-[700px]"
    >
      {videoOk && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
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
      {/* Teal tint over the whole video, lighter towards the bottom, then it fades into the page */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-primary-ink/75 via-primary/50 to-primary/25" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-background via-background/85 to-transparent" />

      {/* Top bar: menu · logo tab · language + login */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-1.5 px-2 sm:px-8 lg:px-20">
        <div className="flex h-16 items-center sm:h-28 lg:h-36">
          <MobileMenu lang={lang} userName={userName} className="" light />
        </div>

        <Link
          href="/"
          aria-label={t.home}
          className="flex h-16 shrink-0 items-center gap-2 rounded-b-[1.25rem] bg-primary px-3.5 shadow-lift transition-colors hover:bg-primary-hover sm:h-28 sm:gap-3 sm:rounded-b-[2rem] sm:px-8 md:absolute md:left-1/2 md:-translate-x-1/2 lg:h-36 lg:rounded-b-[2.5rem] lg:px-20"
        >
          <span aria-hidden className="grid h-9 w-9 place-items-center rounded-xl bg-surface text-primary-ink sm:h-14 sm:w-14 sm:rounded-2xl">
            <HeartPulse className="h-6 w-6 sm:h-8 sm:w-8" strokeWidth={2.25} />
          </span>
          <span className="flex flex-col">
            <span className="font-heading text-[1.3rem] font-extrabold uppercase leading-none tracking-tight text-surface sm:text-[2.4rem]">Dukhee</span>
            <span lang="bn" className="mt-1 hidden text-base font-semibold leading-none text-surface/90 sm:block">দূঃখি</span>
          </span>
        </Link>

        <div className="flex h-16 items-center gap-3 sm:h-28 lg:h-36">
          <LangSwitch lang={lang} />
          {userName ? (
            <Link href="/account" className="hidden min-h-12 max-w-[12rem] items-center gap-2 rounded-full border-2 border-surface px-6 text-lg font-semibold text-surface transition-colors hover:bg-surface hover:text-primary-ink lg:flex">
              <UserRound className="h-5 w-5 shrink-0" aria-hidden /> <span className="truncate">{userName}</span>
            </Link>
          ) : (
            <Link href="/login" className="hidden min-h-12 items-center whitespace-nowrap rounded-full border-2 border-surface px-8 text-lg font-semibold text-surface transition-colors hover:bg-surface hover:text-primary-ink lg:flex">
              {t.login}
            </Link>
          )}
        </div>
      </div>

      {/* Bubbles */}
      {bubbles.map((b, i) => <FloatBubble key={i} b={b} delay={`${i * -1.7}s`} />)}

      {/* The main call: a big round button with rings, like a beacon */}
      <Link
        href="/doctors"
        className="group absolute right-[2%] top-[17%] grid h-40 w-40 place-items-center sm:right-[3%] sm:top-[18%] sm:h-56 sm:w-56 lg:right-[5%] lg:top-[17%] lg:h-56 lg:w-56"
      >
        <span aria-hidden className="absolute -inset-5 rounded-full border-2 border-surface/60 sm:-inset-7" />
        <span aria-hidden className="absolute -inset-10 rounded-full border border-surface/40 motion-safe:animate-[trRipple_3s_ease-out_infinite] sm:-inset-14" />
        <span className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-overlay/45 p-3 text-center text-surface shadow-lift backdrop-blur-md transition-colors group-hover:bg-primary">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-primary transition-colors group-hover:bg-surface sm:h-14 sm:w-14">
            <Search className="h-6 w-6 text-surface transition-colors group-hover:text-primary-ink sm:h-7 sm:w-7" aria-hidden />
          </span>
          <span className="mt-2 font-heading text-xl font-extrabold leading-tight sm:mt-3 sm:text-[1.9rem]">{t.find}</span>
        </span>
      </Link>

      {/* Big headline where the video fades out */}
      <div className="absolute inset-x-0 bottom-16 px-3 text-center sm:bottom-20">
        <h1 className="animate-fade-up font-heading font-extrabold uppercase leading-[0.92] tracking-tight text-primary-ink">
          <span className={cn("block whitespace-nowrap", lang === "bn" ? "text-[clamp(3.1rem,12vw,6.5rem)] lg:mr-[0.3em] lg:inline lg:text-[clamp(5rem,7.4vw,8.5rem)]" : "text-[clamp(2.6rem,9.2vw,8.25rem)]")}>{t.h1a}</span>
          <span className={cn("block", lang === "bn" ? "text-[clamp(3.1rem,12vw,6.5rem)] lg:inline lg:text-[clamp(5rem,7.4vw,8.5rem)]" : "text-[clamp(2.6rem,9.2vw,8.25rem)]")}>{t.h1b}</span>
        </h1>
      </div>

      <a
        href="#after-hero"
        aria-label={t.more}
        className="absolute bottom-3 left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border-2 border-primary text-primary-ink transition-colors hover:bg-primary-soft sm:bottom-5"
      >
        <ChevronDown className="h-6 w-6 motion-safe:animate-[trFloat_2.4s_ease-in-out_infinite]" aria-hidden />
      </a>
      <span id="after-hero" aria-hidden className="absolute bottom-0" />
    </section>
  );
}
