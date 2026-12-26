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

type Bubble = { href: string; icon: typeof ShieldCheck; big: string; small: string; blood?: boolean };

// One size for every info bubble, tied to the screen height so they always fit (no overlap on short laptops).
const BUBBLE = "h-[clamp(7.25rem,17svh,9rem)] w-[clamp(7.25rem,17svh,9rem)] lg:h-[clamp(9rem,21svh,11.5rem)] lg:w-[clamp(9rem,21svh,11.5rem)]";

// A round, see-through bubble that floats over the video.
function FloatBubble({ b, delay, className }: { b: Bubble; delay: string; className?: string }) {
  const Icon = b.icon;
  return (
    <Link
      href={b.href}
      style={{ animationDelay: delay }}
      className={cn(
        "flex shrink-0 flex-col items-center justify-center rounded-full bg-overlay/40 px-3 text-center text-surface shadow-lift ring-1 ring-surface/15 backdrop-blur-md transition-[background-color,transform] hover:scale-[1.04] hover:bg-overlay/55 motion-safe:animate-[trFloat_6s_ease-in-out_infinite]",
        BUBBLE,
        className,
      )}
    >
      <span className={cn("grid h-9 w-9 place-items-center rounded-full lg:h-11 lg:w-11", b.blood ? "bg-emergency" : "bg-primary")}>
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span className="mt-1.5 hidden font-heading text-[clamp(1.3rem,2.8svh,1.75rem)] font-bold leading-none lg:block">{b.big}</span>
      <span className="mt-1.5 max-w-[85%] text-sm font-medium leading-snug text-surface/95 lg:text-base">{b.small}</span>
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
    { href: "/doctors", icon: ShieldCheck, big: t.b1[0], small: t.b1[1] },
    { href: "/doctors", icon: Star, big: t.b2[0], small: t.b2[1] },
    { href: "/blood", icon: Droplet, big: t.b3[0], small: t.b3[1], blood: true },
  ];

  return (
    <section
      id="hero"
      ref={ref}
      data-no-reveal
      className="hero-fallback relative h-[100svh] min-h-[600px] overflow-hidden"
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

      {/* Layout: top bar · bubbles (flex-1) · headline — rows, so nothing can overlap at any screen size */}
      <div className="relative flex h-full flex-col">
        {/* Top bar: menu · hanging logo tab · language + login */}
        <div className="relative flex shrink-0 items-start justify-between gap-2 px-3 sm:px-6 lg:px-12 xl:px-16">
          <div className="flex h-16 items-center sm:h-20 lg:h-24">
            <MobileMenu lang={lang} userName={userName} className="" light />
          </div>

          <Link
            href="/"
            aria-label={t.home}
            className="flex h-16 shrink-0 items-center gap-2.5 rounded-b-[1.25rem] bg-primary px-4 shadow-lift transition-colors hover:bg-primary-hover sm:h-20 sm:rounded-b-[1.75rem] sm:px-8 md:absolute md:left-1/2 md:-translate-x-1/2 lg:h-24 lg:gap-3 lg:rounded-b-[2rem] lg:px-11"
          >
            <span aria-hidden className="grid h-9 w-9 place-items-center rounded-xl bg-surface text-primary-ink sm:h-11 sm:w-11 lg:h-12 lg:w-12">
              <HeartPulse className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7" strokeWidth={2.25} />
            </span>
            <span className="flex flex-col">
              <span className="font-heading text-[1.3rem] font-extrabold uppercase leading-none tracking-tight text-surface sm:text-[1.6rem] lg:text-[1.85rem]">Dukhee</span>
              <span lang="bn" className="mt-1 hidden text-sm font-semibold leading-none text-surface/90 sm:block">দূঃখি</span>
            </span>
          </Link>

          <div className="flex h-16 items-center gap-3 sm:h-20 lg:h-24">
            <LangSwitch lang={lang} />
            {userName ? (
              <Link href="/account" className="hidden min-h-11 max-w-[12rem] items-center gap-2 rounded-full border-2 border-surface/90 px-5 font-semibold text-surface transition-colors hover:bg-surface hover:text-primary-ink lg:flex">
                <UserRound className="h-5 w-5 shrink-0" aria-hidden /> <span className="truncate">{userName}</span>
              </Link>
            ) : (
              <Link href="/login" className="hidden min-h-11 items-center whitespace-nowrap rounded-full border-2 border-surface/90 px-7 font-semibold text-surface transition-colors hover:bg-surface hover:text-primary-ink lg:flex">
                {t.login}
              </Link>
            )}
          </div>
        </div>

        {/* Bubbles: left pair and right pair, staggered; the middle stays open for the video */}
        <div className="mx-auto grid w-full max-w-[90rem] flex-1 grid-cols-2 items-center gap-3 px-3 py-4 sm:px-8 lg:grid-cols-[auto_1fr_auto] lg:px-12 xl:px-16">
          <div className="flex flex-col items-start gap-[clamp(0.75rem,3svh,2rem)]">
            <FloatBubble b={bubbles[0]} delay="0s" />
            <FloatBubble b={bubbles[1]} delay="-2s" className="ml-[22%] lg:ml-[clamp(4rem,8vw,9rem)]" />
          </div>
          <div aria-hidden className="hidden lg:block" />
          <div className="flex flex-col items-end gap-[clamp(0.75rem,3svh,2rem)]">
            {/* The main call: a larger round button with a soft ring */}
            <Link
              href="/doctors"
              className="group relative grid h-[clamp(8.5rem,20svh,10.5rem)] w-[clamp(8.5rem,20svh,10.5rem)] shrink-0 place-items-center lg:mr-0 lg:h-[clamp(10.5rem,25svh,13.5rem)] lg:w-[clamp(10.5rem,25svh,13.5rem)]"
            >
              <span aria-hidden className="absolute -inset-2.5 rounded-full border-2 border-surface/55 lg:-inset-3.5" />
              <span aria-hidden className="absolute -inset-2.5 rounded-full border border-surface/50 motion-safe:animate-[trRipple_3s_ease-out_infinite] lg:-inset-3.5" />
              <span className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-primary/90 px-3 text-center text-surface shadow-lift backdrop-blur-md transition-[background-color,transform] group-hover:scale-[1.04] group-hover:bg-primary-hover">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-surface lg:h-12 lg:w-12">
                  <Search className="h-5 w-5 text-primary-ink lg:h-6 lg:w-6" aria-hidden />
                </span>
                <span className="mt-2 font-heading text-lg font-bold leading-tight lg:text-[clamp(1.35rem,2.9svh,1.75rem)]">{t.find}</span>
              </span>
            </Link>
            <FloatBubble b={bubbles[2]} delay="-4s" className="mr-[18%] lg:mr-[clamp(5rem,10vw,11rem)]" />
          </div>
        </div>

        {/* Headline where the video fades out */}
        <div className="shrink-0 px-3 pb-[4.5rem] text-center sm:pb-20">
          <h1 className={cn(
            "animate-fade-up font-heading font-extrabold uppercase tracking-tight text-primary-ink [text-wrap:balance]",
            lang === "bn"
              ? "text-[clamp(2.6rem,min(9vw,11svh),6.25rem)] leading-[1.15]"
              : "text-[clamp(2.4rem,min(7.6vw,10svh),6.75rem)] leading-[0.95]",
          )}>
            {t.h1a} <br className={lang === "bn" ? "lg:hidden" : ""} />{t.h1b}
          </h1>
        </div>
      </div>

      <a
        href="#after-hero"
        aria-label={t.more}
        className="absolute bottom-3 left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border-2 border-primary/70 bg-surface/70 text-primary-ink transition-colors hover:bg-primary-soft sm:bottom-5"
      >
        <ChevronDown className="h-5 w-5 motion-safe:animate-[trFloat_2.4s_ease-in-out_infinite]" aria-hidden />
      </a>
      <span id="after-hero" aria-hidden className="absolute bottom-0" />
    </section>
  );
}
