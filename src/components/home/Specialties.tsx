"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import HealthIcon from "../icons/HealthIcon";
import { specialties as items } from "@/lib/specialties";
import SectionTitle from "../SectionTitle";
import { cn } from "@/lib/cn";
import { num, type Lang } from "@/lib/i18n";

const T = {
  en: { eyebrow: "Specialties", title: "Find a doctor by specialty", sub: "Pick a specialty or a symptom you have.", all: "View all doctors", less: "Show less", more: (n: number) => `Show all ${n} specialties` },
  bn: { eyebrow: "বিশেষজ্ঞ বিভাগ", title: "রোগ বা বিভাগ দেখে ডাক্তার খুঁজুন", sub: "আপনার সমস্যার লক্ষণ বা ডাক্তারের বিভাগ বেছে নিন।", all: "সব ডাক্তার দেখুন", less: "কম দেখান", more: (n: number) => `সব ${num("bn", n)}টি বিভাগ দেখুন` },
};

const FIRST = 12; // mobile shows the first 6 until "Show all"

export default function Specialties({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, FIRST);

  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-20">
      <div className="flex items-end justify-between gap-4">
        <SectionTitle align="left" eyebrow={t.eyebrow} title={t.title} subtitle={t.sub} className="mb-6 sm:mb-8" />
        <Link href="/doctors" className="mb-7 hidden shrink-0 items-center gap-1 font-semibold text-primary-ink hover:underline sm:inline-flex">
          {t.all} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      {/* Different from "Our services": one white panel, borderless centered items (directory style) */}
      <div className="rounded-[24px] border border-border bg-surface p-3 shadow-soft sm:p-6">
        <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 sm:gap-2 lg:grid-cols-6">
          {shown.map(({ name, text, bn, icon }, i) => (
            <li key={name} className={cn(!all && i >= 6 && "hidden sm:block")}>
              <Link
                href={`/doctors?q=${encodeURIComponent(name)}`}
                className="group flex h-full flex-col items-center rounded-2xl border border-transparent px-2 py-4 text-center transition hover:border-primary hover:bg-background hover:shadow-soft focus-visible:border-primary sm:px-3 sm:py-5"
              >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-primary-soft text-primary-ink ring-4 ring-primary-soft/40 transition duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-surface">
                  <HealthIcon name={icon} className="h-10 w-10" />
                </span>
                <span className="mt-3 break-words font-heading font-bold leading-tight [hyphens:auto] group-hover:text-primary-ink">{lang === "bn" ? bn[0] : name}</span>
                <span className="mt-1 text-sm leading-snug text-muted">{lang === "bn" ? bn[1] : text}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-3 flex justify-center border-t border-border pt-4 sm:mt-4">
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            aria-expanded={all}
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-6 font-semibold text-primary-ink transition hover:bg-primary-soft"
          >
            {all ? t.less : t.more(items.length)}
            <ChevronDown aria-hidden className={cn("h-4 w-4 transition-transform", all && "rotate-180")} />
          </button>
        </div>
      </div>
    </section>
  );
}
