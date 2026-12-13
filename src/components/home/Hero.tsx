"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import Button from "../Button";
import { PulseStitch } from "../decor/Kantha";

// ভিডিও: Mixkit #28149 (ফ্রি লাইসেন্স) — public/hero.mp4 ও hero.webm; না চললে অ্যানিমেটেড গ্রেডিয়েন্ট
export default function Hero() {
  const [videoOk, setVideoOk] = useState(true);

  return (
    <section className="hero-fallback relative isolate flex min-h-[86svh] items-end overflow-hidden sm:min-h-[80svh] sm:items-center">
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
          {/* শেষ source-ও ব্যর্থ হলে তবেই ফলব্যাক */}
          <source src="/hero.webm" type="video/webm" onError={() => setVideoOk(false)} />
        </video>
      )}
      {/* গাঢ় ওভারলে: মোবাইলে নিচ থেকে, ডেস্কটপে বাঁ দিক থেকে */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-text/20 sm:bg-gradient-to-r sm:from-text/85 sm:via-primary/60 sm:to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-6xl animate-fade-up px-5 pb-36 pt-24 sm:pb-24">
        <div className="max-w-xl text-center sm:text-left">
          <h1 className="font-wide text-[2.9rem] font-bold leading-[1.1] text-surface sm:text-6xl lg:text-7xl">
            সুস্থতা হোক<br /> সবার
          </h1>
          <PulseStitch className="mx-auto mt-4 h-8 w-56 text-rating sm:mx-0 sm:w-72" />
          <Button href="/doctors" variant="light" size="lg" className="mt-7 rounded-full px-8" icon={<Search />}>
            ডাক্তার খুঁজুন
          </Button>
        </div>
      </div>
    </section>
  );
}
