"use client";

import Link from "next/link";
import { useState } from "react";

export default function Hero() {
  const [videoOk, setVideoOk] = useState(true);

  return (
    <section className="hero-fallback relative isolate flex min-h-[78vh] items-center justify-center overflow-hidden">
      <span aria-hidden className="hero-blob left-[-10%] top-[10%] h-72 w-72 bg-leaf" />
      <span aria-hidden className="hero-blob bottom-[-10%] right-[-5%] h-80 w-80 bg-amber [animation-delay:-6s]" />
      {videoOk && (
        <video
          className="absolute inset-0 -z-0 h-full w-full object-cover"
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
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/45" />
      <div className="relative z-10 px-4 text-center">
        <h1 className="font-heading text-5xl font-bold leading-tight text-white drop-shadow sm:text-6xl md:text-7xl">
          সুস্থতা হোক সবার
        </h1>
        <Link
          href="/doctors"
          className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-lg font-semibold text-brand shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
        >
          ডাক্তার খুঁজুন
        </Link>
      </div>
    </section>
  );
}
