"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { HeartPulse, Search } from "lucide-react";
import MobileMenu from "../MobileMenu";
import LangSwitch from "../LangSwitch";
import HeroScene from "./HeroScene";
import { mainNav } from "@/lib/nav";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    h1a: "Hospital to hospital,", h1b: "never alone again.",
    lead: "Verified doctors, honest reviews — and our team by your side.",
    find: "Find a Doctor", login: "Log In", account: "My Account", home: "Dukhee — Home", nav: "Main menu",
  },
  bn: {
    h1a: "হাসপাতালে হাসপাতালে", h1b: "আর একা ছুটতে হবে না",
    lead: "যাচাই করা ডাক্তার, সত্যি রিভিউ — আর সবসময় পাশে আমাদের টিম।",
    find: "ডাক্তার খুঁজুন", login: "লগ ইন", account: "আমার অ্যাকাউন্ট", home: "দূঃখি — হোম", nav: "মূল মেনু",
  },
};

/*
 * Home hero (user, 2026-12-26: "light, like lemonade.com, with a background showing helpless
 * people running from hospital to hospital with no one to help"):
 * white page, plain text links on top, the logo in the middle, one big headline, one line,
 * one teal button — and a hand-drawn line-art street at the bottom (HeroScene).
 * The site header stays hidden on the home page until the hero is scrolled past (globals.css, .hero-past).
 */
export default function Hero({ lang, userName = null }: { lang: Lang; userName?: string | null }) {
  const t = T[lang];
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

  const links = mainNav.filter((n) => n.href !== "/" && n.href !== "/health-card");

  return (
    <section id="hero" ref={ref} data-no-reveal className="relative flex min-h-[calc(100svh-3.5rem-env(safe-area-inset-bottom))] flex-col overflow-hidden bg-surface md:min-h-[100svh]">
      {/* The drawing: on phones under the text (right part shows: the bench and the helper);
          from md up it sits behind the text at the bottom, like lemonade.com (centre of the drawing is kept low) */}
      <div className="pointer-events-none relative order-last mt-auto h-[clamp(12rem,calc(100svh-32rem),21rem)] w-full md:absolute md:inset-x-0 md:bottom-0 md:order-none md:mt-0 md:h-[min(37.5vw,62svh)]">
        <HeroScene lang={lang} className="absolute bottom-0 left-0 h-full w-full min-w-[56rem] md:left-auto md:right-0" />
      </div>

      {/* Top row: plain text links · language + account */}
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-3 pt-3 sm:px-6 lg:px-8 lg:pt-5">
        <nav aria-label={t.nav} className="flex items-center">
          <MobileMenu lang={lang} userName={userName} />
          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="flex min-h-11 items-center text-[1.05rem] text-muted transition-colors hover:text-text">
                  {n.label[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <LangSwitch lang={lang} />
          <Link href={userName ? "/account" : "/login"} className="hidden min-h-11 items-center text-[1.05rem] text-muted transition-colors hover:text-text sm:flex">
            {userName ? t.account : t.login}
          </Link>
        </div>
      </div>

      {/* Logo in the middle */}
      <Link href="/" aria-label={t.home} className="mx-auto mt-2 flex items-center gap-2.5 sm:mt-4">
        <span aria-hidden className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-surface sm:h-12 sm:w-12">
          <HeartPulse className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.25} />
        </span>
        <span className="flex flex-col">
          <span className="font-heading text-[1.75rem] font-extrabold leading-none tracking-tight text-primary-ink sm:text-[2rem]">Dukhee</span>
          <span lang="bn" className="mt-1 text-sm font-semibold leading-none text-muted">দূঃখি</span>
        </span>
      </Link>

      {/* Headline, one line, one button */}
      <div className="relative mx-auto mt-[clamp(1.5rem,5svh,4rem)] max-w-4xl px-4 pb-6 text-center">
        <h1 className={cn(
          "animate-fade-up font-heading font-bold tracking-tight text-text [text-wrap:balance]",
          lang === "bn" ? "text-[clamp(2.1rem,min(6vw,8svh),4.25rem)] leading-[1.3]" : "text-[clamp(2.1rem,min(5.6vw,8.5svh),4.5rem)] leading-[1.1]",
        )}>
          {t.h1a}{" "}
          {/* The promise, highlighted with a colour band that sweeps in */}
          <span className="hero-hl text-primary-ink">{t.h1b}</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted sm:text-xl">{t.lead}</p>
        <Link
          href="/doctors"
          className="mt-[clamp(1.25rem,4svh,2.5rem)] inline-flex min-h-14 items-center gap-2.5 rounded-btn bg-primary px-9 text-lg font-bold text-surface shadow-[0_14px_34px_-10px_var(--color-primary)] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-primary-hover"
        >
          <Search className="h-5 w-5" aria-hidden /> {t.find}
        </Link>
      </div>

    </section>
  );
}
