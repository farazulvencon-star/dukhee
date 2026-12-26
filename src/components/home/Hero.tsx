"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { HeartPulse, Search } from "lucide-react";
import MobileMenu from "../MobileMenu";
import LangSwitch from "../LangSwitch";
import { mainNav } from "@/lib/nav";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    video: "Video: an old man goes from hospital to pharmacy and finds no help, until the Dukhee team comes to his side.", h1a: "Hospital to hospital,", h1b: "never alone again.",
    lead: "Verified doctors, honest reviews — and our team by your side.",
    find: "Find a Doctor", login: "Log In", account: "My Account", home: "Dukhee — Home", nav: "Main menu",
  },
  bn: {
    video: "ভিডিও: একজন বৃদ্ধ হাসপাতাল থেকে ওষুধের দোকানে ঘুরেও সাহায্য পান না, তারপর দূঃখি টিম তাঁর পাশে আসে।", h1a: "হাসপাতালে হাসপাতালে", h1b: "আর একা ছুটতে হবে না",
    lead: "যাচাই করা ডাক্তার, সত্যি রিভিউ — আর সবসময় পাশে আমাদের টিম।",
    find: "ডাক্তার খুঁজুন", login: "লগ ইন", account: "আমার অ্যাকাউন্ট", home: "দূঃখি — হোম", nav: "মূল মেনু",
  },
};

/*
 * Home hero (user, 2026-12-26): the user's own story video plays behind the whole hero on every
 * device (public/hero/story-*.mp4 — an old man goes from hospital to pharmacy with no help, then the
 * Dukhee team comes). Everything sits directly on the video, as before: plain text links on top, the
 * logo in the middle, the headline, one line, one teal button. A soft white overlay (stronger at the
 * top where the text is, lighter at the bottom) keeps both the text and the video easy to see.
 * Phones get the 480p file, larger screens 720p. Reduced motion: poster only.
 */
export default function Hero({ lang, userName = null }: { lang: Lang; userName?: string | null }) {
  const t = T[lang];
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // Reduced motion: keep the still poster, do not play the video
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.pause();
    else v.play().catch(() => {});
  }, []);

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
      {/* The story video, behind everything, with a white overlay for the text */}
      <div className="absolute inset-0">
        <video
          ref={video}
          className="h-full w-full object-cover"
          poster="/hero/story-poster.jpg"
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-label={t.video}
        >
          <source src="/hero/story-480.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/hero/story-720.mp4" type="video/mp4" />
        </video>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--color-surface)_86%,transparent)_0%,color-mix(in_srgb,var(--color-surface)_68%,transparent)_50%,color-mix(in_srgb,var(--color-surface)_12%,transparent)_100%)]" />
      </div>

      {/* Top row: plain text links · language + account */}
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-3 pt-3 sm:px-6 lg:px-8 lg:pt-5">
        <nav aria-label={t.nav} className="flex items-center">
          <MobileMenu lang={lang} userName={userName} />
          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="flex min-h-11 items-center text-[1.05rem] font-medium text-text/80 transition-colors hover:text-text">
                  {n.label[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <LangSwitch lang={lang} />
          <Link href={userName ? "/account" : "/login"} className="hidden min-h-11 items-center text-[1.05rem] font-medium text-text/80 transition-colors hover:text-text sm:flex">
            {userName ? t.account : t.login}
          </Link>
        </div>
      </div>

      {/* Logo in the middle */}
      <Link href="/" aria-label={t.home} className="relative mx-auto mt-2 flex items-center gap-2.5 sm:mt-4">
        <span aria-hidden className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-surface sm:h-12 sm:w-12">
          <HeartPulse className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.25} />
        </span>
        <span className="flex flex-col">
          <span className="font-heading text-[1.75rem] font-extrabold leading-none tracking-tight text-primary-ink sm:text-[2rem]">Dukhee</span>
          <span lang="bn" className="mt-1 text-sm font-semibold leading-none text-text/75">দূঃখি</span>
        </span>
      </Link>

      {/* Headline, one line, one button — directly on the video */}
      <div className="relative mx-auto mt-[clamp(1.5rem,5svh,4rem)] max-w-4xl px-4 pb-10 text-center">
        <h1 className={cn(
          "animate-fade-up font-heading font-semibold tracking-tight text-text",
          lang === "bn" ? "text-[clamp(2rem,min(5.6vw,7.5svh),4rem)] leading-[1.35]" : "text-[clamp(2rem,min(5.2vw,8svh),4.25rem)] leading-[1.15]",
        )}>
          {t.h1a}<br />
          {/* The promise, highlighted with a colour band that sweeps in */}
          <span className="hero-hl">{t.h1b}</span>
        </h1>
        <p className="mx-auto mt-[clamp(1.25rem,3.5svh,2rem)] max-w-2xl text-lg leading-relaxed text-text/85 [text-wrap:balance] sm:text-xl">{t.lead}</p>
        <Link
          href="/doctors"
          className={cn("mt-[clamp(1.75rem,5svh,3.25rem)] inline-flex min-h-14 items-center gap-2.5 rounded-btn bg-primary-ink px-11 text-lg font-bold text-surface shadow-[0_12px_36px_-8px_var(--color-primary-ink)] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-text", lang === "en" && "uppercase tracking-wide")}
        >
          <Search className="h-5 w-5" aria-hidden /> {t.find}
        </Link>
      </div>

    </section>
  );
}
