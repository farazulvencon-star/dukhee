"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Mic, Search, Square } from "lucide-react";
import HealthIcon from "../icons/HealthIcon";
import { matchSpecialties } from "@/lib/specialties";
import { matchServices } from "@/lib/services";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: { label: "Search doctor, specialty or your problem", ph: "Your problem, specialty or doctor’s name", go: "Search", for: "Doctors for", all: (q: string) => `Search everything for “${q}”`, hint: "You can write your problem in English or Bangla.", mic: "Speak your problem", stop: "Stop", listening: "Listening… say your problem", micDenied: "Please allow the microphone to speak.", micFail: "Could not hear you. Please try again or type." },
  hospital: {
    en: { label: "Search hospital, test or service", ph: "Hospital name, test or service", forSv: "Places with" },
    bn: { label: "হাসপাতাল, টেস্ট বা সেবা লিখুন", ph: "হাসপাতালের নাম, টেস্ট বা সেবা", forSv: "যেখানে আছে" },
  },
  bn: { label: "ডাক্তার, বিভাগ বা আপনার সমস্যা লিখুন", ph: "রোগের কথা, বিভাগ বা ডাক্তারের নাম", go: "খুঁজুন", for: "যাঁদের দেখাবেন", all: (q: string) => `“${q}” — সব ফলাফল দেখুন`, hint: "সমস্যার কথা বাংলা বা ইংরেজি যেকোনোভাবে লিখতে পারেন।", mic: "মুখে বলে খুঁজুন", stop: "থামান", listening: "শুনছি… আপনার সমস্যাটা বলুন", micDenied: "মুখে বলতে মাইক্রোফোন চালুর অনুমতি দিন।", micFail: "শোনা গেল না। আবার বলুন অথবা লিখে খুঁজুন।" },
};

// Browser speech-to-text (Chrome/Android, Edge, Safari). Not every browser has it — then the mic button is hidden.
type Recognition = {
  lang: string; interimResults: boolean; maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null; onend: (() => void) | null;
  start: () => void; stop: () => void;
};
type RecognitionCtor = new () => Recognition;
const getRecognition = (): RecognitionCtor | null => {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
};

/*
 * স্মার্ট সার্চ: লেখার সাথে সাথে নিচে মিলে যাওয়া বিভাগ দেখায় ("বুকে ব্যথা" → হৃদরোগ বিশেষজ্ঞ)।
 * বিভাগে চাপলে সেই বিভাগের ডাক্তার; Enter চাপলে পুরো লেখা দিয়ে খোঁজা (সার্ভারও একই ম্যাচিং করে)।
 * এলাকা/লিঙ্গ ফিল্টার থাকলে রেখে দেয়।
 */
// hospital = হাসপাতালের পাতা: পরামর্শে বিভাগের বদলে সেবা (আলট্রাসনো, আইসিইউ…), খোঁজে /hospitals-এ
export default function DoctorSearch({ lang, q = "", keep, hospital }: { lang: Lang; q?: string; keep: Record<string, string>; hospital?: boolean }) {
  const t = { ...T[lang], forSv: "", ...(hospital ? T.hospital[lang] : {}) };
  const path = hospital ? "/hospitals" : "/doctors";
  const router = useRouter();
  const [value, setValue] = useState(q);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const recRef = useRef<Recognition | null>(null);
  const [voiceOk, setVoiceOk] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceMsg, setVoiceMsg] = useState("");
  useEffect(() => { setVoiceOk(Boolean(getRecognition())); return () => recRef.current?.stop(); }, []);

  const matches = useMemo(() => (hospital ? [] : matchSpecialties(value, 4)), [value, hospital]);
  const svMatches = useMemo(() => (hospital ? matchServices(value, 4).map((x) => x.s) : []), [value, hospital]);
  type Opt = { kind: "sp"; m: (typeof matches)[number] } | { kind: "sv"; s: (typeof svMatches)[number] } | { kind: "all" };
  const options: Opt[] = value.trim().length >= 2 ? [...matches.map((m) => ({ kind: "sp" as const, m })), ...svMatches.map((s) => ({ kind: "sv" as const, s })), { kind: "all" as const }] : [];

  const go = (params: Record<string, string>) => {
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...keep, ...params })) if (v) sp.set(k, v);
    setOpen(false);
    router.push(`${path}${sp.size ? `?${sp}` : ""}`);
  };
  const choose = (i: number) => {
    const o = options[i];
    if (!o || o.kind === "all") go({ q: value.trim(), specialty: "" });
    else if (o.kind === "sv") go({ q: lang === "bn" ? o.s.bn : o.s.en });
    else go({ q: "", specialty: o.m.name });
  };

  // মুখে বলা: বাংলা পাতায় bn-BD, ইংরেজিতে en-US। বলা শেষ হলে নিজে থেকেই খোঁজে।
  const toggleVoice = () => {
    if (listening) { recRef.current?.stop(); return; }
    const R = getRecognition();
    if (!R) return;
    const r = new R();
    r.lang = lang === "bn" ? "bn-BD" : "en-US";
    r.interimResults = true;
    r.maxAlternatives = 1;
    let heard = "";
    r.onresult = (e) => {
      heard = Array.from(e.results).map((x) => x[0].transcript).join(" ").trim();
      setValue(heard);
    };
    r.onerror = (e) => setVoiceMsg(e.error === "not-allowed" || e.error === "service-not-allowed" ? t.micDenied : e.error === "aborted" ? "" : t.micFail);
    r.onend = () => {
      setListening(false);
      recRef.current = null;
      if (heard) { setVoiceMsg(""); go({ q: heard, specialty: "" }); }
    };
    recRef.current = r;
    setVoiceMsg("");
    setListening(true);
    try { r.start(); } catch { setListening(false); setVoiceMsg(t.micFail); }
  };

  return (
    <form
      role="search"
      onSubmit={(e) => { e.preventDefault(); if (active >= 0) choose(active); else go({ q: value.trim(), specialty: "" }); }}
      className="relative"
    >
      <label htmlFor="doctor-q" className="sr-only">{t.label}</label>
      <div className="flex items-center gap-2 rounded-card border border-border bg-surface pl-4 shadow-soft transition focus-within:border-primary focus-within:shadow-[0_0_0_4px_var(--color-primary-soft)]">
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
        {voiceOk && (
          <button
            type="button"
            onClick={toggleVoice}
            aria-label={listening ? t.stop : t.mic}
            title={listening ? t.stop : t.mic}
            aria-pressed={listening}
            className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-full transition", listening ? "animate-pulse bg-primary text-surface" : "text-primary-ink hover:bg-primary-soft")}
          >
            {listening ? <Square className="h-4 w-4 fill-current" aria-hidden /> : <Mic className="h-5 w-5" aria-hidden />}
          </button>
        )}
        <button type="submit" className="m-1.5 ml-0 flex min-h-11 shrink-0 items-center gap-1.5 rounded-btn bg-primary px-4 font-medium text-surface transition hover:bg-primary-hover sm:px-6">
          <span className="hidden sm:inline">{t.go}</span>
          <ArrowRight className="h-5 w-5 sm:hidden" aria-hidden />
          <span className="sr-only sm:hidden">{t.go}</span>
        </button>
      </div>

      <p aria-live="polite" className={cn("text-sm", (listening || voiceMsg) ? "mt-2" : "sr-only", listening ? "text-primary-ink" : "text-muted")}>
        {listening ? t.listening : voiceMsg}
      </p>

      {open && !listening && options.length > 0 && (
        <ul id="doctor-q-list" role="listbox" className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-card border border-border bg-surface p-2 shadow-lift animate-fade-up">
          {options.map((o, i) => (
            <li
              key={o.kind === "sp" ? o.m.name : o.kind === "sv" ? o.s.key : "all"}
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
                    <span className="block font-medium">{lang === "bn" ? o.m.title.bn : o.m.title.en}</span>
                    <span className="block truncate text-sm text-muted">{lang === "bn" ? o.m.bn[1] : o.m.text}</span>
                  </span>
                </>
              ) : o.kind === "sv" ? (
                <>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-ink"><HealthIcon name="hospital" className="h-6 w-6" /></span>
                  <span className="min-w-0">
                    <span className="block font-medium">{lang === "bn" ? o.s.bn : o.s.en}</span>
                    <span className="block truncate text-sm text-muted">{t.forSv}</span>
                  </span>
                </>
              ) : (
                <>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-background text-muted"><Search className="h-5 w-5" aria-hidden /></span>
                  <span className="font-medium">{t.all(value.trim())}</span>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
