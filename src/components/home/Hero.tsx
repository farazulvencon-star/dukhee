"use client";

import { useState } from "react";
import { BadgeCheck, Search, ShieldCheck } from "lucide-react";
import Button from "../Button";

// Light banner hero (like a soft promo banner) with the video in a rounded frame.
// Video: Mixkit #28149 (free licence) — public/hero.mp4 + hero.webm; animated gradient if both fail.
export default function Hero() {
  const [videoOk, setVideoOk] = useState(true);

  return (
    <section className="mx-auto max-w-6xl px-4 pt-4 sm:pt-6">
      <div className="relative overflow-hidden rounded-[24px] border border-border bg-gradient-to-br from-primary-soft via-surface to-green-soft">
        <div className="grid items-center gap-8 p-5 pb-6 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:p-14">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-sm font-semibold text-green-strong shadow-soft">
              <BadgeCheck className="h-4 w-4" aria-hidden /> Trusted care for Bangladesh
            </span>
            <h1 className="mt-4 text-[2.4rem] font-extrabold leading-[1.08] text-primary sm:text-5xl lg:text-6xl">
              Healthcare for<br /> everyone
            </h1>
            <p className="mt-4 max-w-md text-lg text-muted">
              Verified doctors, honest reviews and affordable care — all in one place.
            </p>
            <Button href="/doctors" size="lg" className="mt-7 rounded-full px-7" icon={<Search />}>
              Find a Doctor
            </Button>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem] text-muted">
              <li className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-green" aria-hidden /> BMDC verified</li>
              <li className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-green" aria-hidden /> Approved reviews only</li>
            </ul>
          </div>

          <div className="relative">
            <div className="hero-fallback relative aspect-[4/3] overflow-hidden rounded-[20px] shadow-lift">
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
            </div>
            <div aria-hidden className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-card bg-surface px-4 py-3 shadow-lift sm:-left-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-green-soft text-green-strong">
                <BadgeCheck className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block font-semibold">Verified doctors</span>
                <span className="block text-sm text-muted">BMDC checked</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
