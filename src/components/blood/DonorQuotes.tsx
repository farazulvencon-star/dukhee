"use client";

import { useEffect, useState } from "react";
import { Droplet } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

/*
 * রক্তদানে উৎসাহ দেওয়ার কথা — একটার পর একটা বদলায় (৬ সেকেন্ড)। কারো নামে বানানো উক্তি নয়, দূঃখির নিজের কথা।
 * মাউস রাখলে/ফোকাসে থামে; "চলাচল কমাও" সেটিংয়ে নিজে বদলায় না (নিচের বিন্দুতে চেপে বদলানো যায়)।
 */
const Q = {
  en: [
    "One bag of your blood can bring a mother’s smile back to her family.",
    "Giving blood takes about 10 minutes. The life it saves lasts a lifetime.",
    "Blood cannot be made in a factory — only people can save people.",
    "You give today. Tomorrow, someone you love may need it.",
    "A healthy adult can give blood every 3 months — the body makes new blood on its own.",
    "A blood donor is a family’s hope at its hardest hour.",
  ],
  bn: [
    "আপনার এক ব্যাগ রক্ত একজন মায়ের হাসি তাঁর পরিবারে ফিরিয়ে দিতে পারে।",
    "রক্ত দিতে লাগে মাত্র ১০ মিনিটের মতো — কিন্তু যে জীবন বাঁচে, তা সারাজীবনের।",
    "রক্ত কারখানায় বানানো যায় না — মানুষই মানুষকে বাঁচায়।",
    "আজ আপনি দিলেন, কাল হয়তো আপনার আপনজনেরই লাগবে।",
    "সুস্থ মানুষ প্রতি ৩ মাস পর পর রক্ত দিতে পারেন — শরীর নিজেই আবার নতুন রক্ত বানিয়ে নেয়।",
    "একজন রক্তদাতা মানে বিপদের সময় একটা পরিবারের ভরসা।",
  ],
};

export default function DonorQuotes({ lang, className }: { lang: Lang; className?: string }) {
  const list = Q[lang];
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % list.length), 6000);
    return () => clearInterval(id);
  }, [hold, list.length]);

  return (
    <figure
      className={cn("relative", className)}
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}
    >
      <Droplet className="h-6 w-6 fill-current text-emergency" aria-hidden />
      {/* সব লেখা একই জায়গায়, শুধু একটা দেখা যায় — তাই উচ্চতা লাফায় না */}
      <div className="mt-2 grid">
        {list.map((q, k) => (
          <blockquote key={k} aria-hidden={k !== i} className={cn("col-start-1 row-start-1 font-heading text-lg font-semibold leading-snug transition-opacity duration-700 sm:text-2xl", k === i ? "opacity-100" : "opacity-0")}>
            {q}
          </blockquote>
        ))}
      </div>
      <div className="mt-1 flex gap-1" role="group" aria-label={lang === "bn" ? "কথা বদলান" : "Change message"}>
        {list.map((_, k) => (
          <button key={k} type="button" onClick={() => setI(k)} aria-label={`${k + 1}`} aria-current={k === i} className="grid h-11 w-7 place-items-center">
            <span className={cn("h-1.5 rounded-full transition-all", k === i ? "w-6 bg-emergency" : "w-1.5 bg-border")} />
          </button>
        ))}
      </div>
    </figure>
  );
}
