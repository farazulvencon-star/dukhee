"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import Button from "../Button";
import { KanthaPattern, Lotus, PulseStitch } from "../decor/Kantha";

export default function Hero() {
  const [videoOk, setVideoOk] = useState(true);

  return (
    <section className="hero-fallback relative isolate flex min-h-[74svh] items-center justify-center overflow-hidden pb-24 pt-10 sm:min-h-[80svh]">
      <span aria-hidden className="hero-blob -left-16 top-10 h-64 w-64 bg-green" />
      <span aria-hidden className="hero-blob -bottom-16 -right-10 h-72 w-72 bg-rating [animation-delay:-7s]" />
      {videoOk && (
        <video
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          onError={() => setVideoOk(false)}
        >
          <source src="/hero.mp4" type="video/mp4" onError={() => setVideoOk(false)} />
        </video>
      )}
      {/* গাঢ় ওভারলে + কাঁথার ফোঁড়ের প্যাটার্ন + পদ্ম */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-text/50 via-text/35 to-text/65" />
      <KanthaPattern id="hero-kantha" className="text-surface opacity-[0.07]" />
      <Lotus className="lotus-spin pointer-events-none absolute -right-24 -top-24 h-72 w-72 text-surface/15 sm:h-96 sm:w-96" />
      <Lotus className="lotus-spin pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 text-rating/25 [animation-direction:reverse]" />

      <div className="relative z-10 flex animate-fade-up flex-col items-center px-4 text-center">
        <h1 className="font-wide text-[2.75rem] font-bold leading-[1.15] text-surface drop-shadow-sm sm:text-6xl md:text-7xl">
          সুস্থতা হোক<br className="sm:hidden" /> সবার
        </h1>
        <PulseStitch className="mt-3 h-8 w-64 text-rating sm:h-10 sm:w-80" />
        <Button href="/doctors" variant="light" size="lg" className="mt-7 rounded-full px-8" icon={<Search />}>
          ডাক্তার খুঁজুন
        </Button>
      </div>
    </section>
  );
}
