"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import HealthIcon from "../icons/HealthIcon";
import { matchSpecialties } from "@/lib/specialties";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: { label: "Search doctor, specialty or your problem", ph: "Try “chest pain”, “child fever” or a doctor’s name", go: "Search", for: "Doctors for", all: (q: string) => `Search everything for “${q}”`, hint: "You can write your problem in English or Bangla." },
  bn: { label: "ডাক্তার, বিভাগ বা আপনার সমস্যা লিখুন", ph: "যেমন “বুকে ব্যথা”, “বাচ্চার জ্বর” বা ডাক্তারের নাম", go: "খুঁজুন", for: "যাঁদের দেখাবেন", all: (q: string) => `“${q}” — সব ফলাফল দেখুন`, hint: "সমস্যার কথা বাংলা বা ইংরেজি যেকোনোভাবে লিখতে পারেন।" },
};

/*
 * স্মার্ট সার্চ: লেখার সাথে সাথে নিচে মিলে যাওয়া বিভাগ দেখায় ("বুকে ব্যথা" → হৃদরোগ বিশেষজ্ঞ)।
 * বিভাগে চাপলে সেই বিভাগের ডাক্তার; Enter চাপলে পুরো লেখা দিয়ে খোঁজা (সার্ভারও একই ম্যাচিং করে)।
 * এলাকা/লিঙ্গ ফিল্টার থাকলে রেখে দেয়।
 */
export default function DoctorSearch({ lang, q = "", keep }: { lang: Lang; q?: string; keep: Record<string, string> }) {
  const t = T[lang];
  const router = useRouter();
  const [value, setValue] = useState(q);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const matches = useMemo(() => matchSpecialties(value, 4), [value]);
  const options = value.trim().length >= 2 ? [...matches.map((m) => ({ kind: "sp" as const, m })), { kind: "all" as const }] : [];

  const go = (params: Record<string, string>) => {
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...keep, ...params })) if (v) sp.set(k, v);
    setOpen(false);
    router.push(`/doctors${sp.size ? `?${sp}` : ""}`);
  };
  const choose = (i: number) => {
    const o = options[i];
    if (!o || o.kind === "all") go({ q: value.trim(), specialty: "" });
    else go({ q: "", specialty: o.m.name });
  };

  return (
    <form
      role="search"
      onSubmit={(e) => { e.preventDefault(); if (active >= 0) choose(active); else go({ q: value.trim(), specialty: "" }); }}
      className="relative"
    >
      <label htmlFor="doctor-q" className="sr-only">{t.label}</label>
      <div className="flex items-center gap-2 rounded-card border-2 border-border bg-surface pl-4 shadow-soft transition focus-within:border-primary focus-within:shadow-[0_0_0_4px_var(--color-primary-soft)]">
        <Search className="h-5 w-5 shrink-0 text-primary-ink" aria-hidden />
        <input
          ref={inputRef}
          id="doctor-q"
          value={value}
          onChange={(e) => { setValue(e.target.value); setOpen(true); setActive(-1); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => {
            if (!options.length) return;
            if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => (a + 1) % options.length); }
            if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a <= 0 ? options.length - 1 : a - 1)); }
            if (e.key === "Escape") setOpen(false);
          }}
          placeholder={t.ph}
          autoComplete="off"
          role="combobox"
          aria-expanded={open && options.length > 0}
          aria-controls="doctor-q-list"
          aria-activedescendant={active >= 0 ? `doctor-q-opt-${active}` : undefined}
          className="min-h-14 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted sm:text-lg"
        />
        <button type="submit" className="m-1.5 flex min-h-11 shrink-0 items-center gap-1.5 rounded-btn bg-primary px-4 font-semibold text-surface transition hover:bg-primary-hover sm:px-6">
          <span className="hidden sm:inline">{t.go}</span>
          <ArrowRight className="h-5 w-5 sm:hidden" aria-hidden />
          <span className="sr-only sm:hidden">{t.go}</span>
        </button>
      </div>

      {open && options.length > 0 && (
        <ul id="doctor-q-list" role="listbox" className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-card border border-border bg-surface p-2 shadow-lift animate-fade-up">
          {options.map((o, i) => (
            <li
              key={o.kind === "sp" ? o.m.name : "all"}
              id={`doctor-q-opt-${i}`}
              role="option"
              aria-selected={active === i}
              onMouseDown={(e) => { e.preventDefault(); choose(i); }}
              onMouseEnter={() => setActive(i)}
              className={cn("flex min-h-12 cursor-pointer items-center gap-3 rounded-btn px-3 py-2", active === i ? "bg-primary-soft" : "hover:bg-background")}
            >
              {o.kind === "sp" ? (
                <>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-ink"><HealthIcon name={o.m.icon} className="h-6 w-6" /></span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{lang === "bn" ? o.m.title.bn : o.m.title.en}</span>
                    <span className="block truncate text-sm text-muted">{lang === "bn" ? o.m.bn[1] : o.m.text}</span>
                  </span>
                </>
              ) : (
                <>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-background text-muted"><Search className="h-5 w-5" aria-hidden /></span>
                  <span className="font-semibold">{t.all(value.trim())}</span>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-2 flex items-center gap-1.5 text-sm text-muted"><Sparkles className="h-4 w-4 text-primary-ink" aria-hidden /> {t.hint}</p>
    </form>
  );
}
