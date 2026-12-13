"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import Button from "../Button";

export default function Hero() {
  const [videoOk, setVideoOk] = useState(true);

  return (
    <section className="hero-fallback relative isolate flex min-h-[72svh] items-center justify-center overflow-hidden pb-16 sm:min-h-[78svh]">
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
      {/* গাঢ় ওভারলে — লেখা পড়তে সুবিধা */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-text/45 via-text/35 to-text/60" />
      <div className="relative z-10 animate-fade-up px-4 text-center">
        <h1 className="text-[2.6rem] font-bold leading-tight text-surface drop-shadow sm:text-6xl md:text-7xl">
          সুস্থতা হোক সবার
        </h1>
        <Button href="/doctors" variant="light" size="lg" className="mt-8 rounded-full px-8" icon={<Search />}>
          ডাক্তার খুঁজুন
        </Button>
      </div>
    </section>
  );
}
