"use client";

import { useEffect, useRef, useState } from "react";
import { Headset, PhoneCall, X } from "lucide-react";
import RequestForm from "./RequestForm";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: { kicker: "Not sure which doctor?", main: "We’ll call you", short: "Help by phone", tip: "Tell us your problem — our team will call you and find the right doctor.", tipClose: "Hide", btn: "Ask our team", title: "Not sure which doctor to see?", text: "Tell us your problem — our team will call you.", close: "Close" },
  bn: { kicker: "কোন ডাক্তার দেখাবেন?", main: "আমরা ফোন করব", short: "ফোনে সাহায্য", tip: "সমস্যাটা জানান — আমাদের টিম আপনাকে ফোন করে ঠিক ডাক্তার খুঁজে দেবে।", tipClose: "লুকান", btn: "টিমকে জানান", title: "কোন ডাক্তার দেখাবেন বুঝতে পারছেন না?", text: "সমস্যাটা জানান — আমাদের টিম আপনাকে ফোন করবে।", close: "বন্ধ করুন" },
};

/*
 * ভাসমান "টিমকে জানান" বোতাম — পাতার যেকোনো জায়গা থেকে চাপা যায়।
 * জায়গা: ডান-নিচে; মোবাইলে নিচের মেনুর ঠিক উপরে ছোট গোল বোতাম (কম জায়গা ঢাকে), বড় পর্দায় লেখাসহ।
 * মোবাইলে নিচে স্ক্রল করার সময় সরে যায়, থামলে/উপরে গেলে ফিরে আসে।
 * চাপলে মোবাইলে নিচ থেকে শিট, বড় পর্দায় বোতামের উপরে ছোট কার্ডে অনুরোধ ফর্ম। Esc / ✕ / বাইরে চাপলে বন্ধ।
 */
export default function HelpFab({ lang, district }: { lang: Lang; district?: string | null }) {
  const t = T[lang];
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // একবার (প্রতি সেশনে) ছোট বুদবুদে বলে দেয় বোতামটা কী করে — ৪ সেকেন্ড পরে আসে, ৯ সেকেন্ডে চলে যায়
  const [tip, setTip] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("dk-help-tip")) return;
    const a = setTimeout(() => { setTip(true); sessionStorage.setItem("dk-help-tip", "1"); }, 4000);
    const b = setTimeout(() => setTip(false), 13000);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  useEffect(() => { if (open) setTip(false); }, [open]);

  // মোবাইলে নিচে স্ক্রল করার সময় লুকায় (কার্ডের বোতাম ঢাকে না), উপরে স্ক্রল করলে বা থামলে আবার দেখায়
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let timer: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 8) setTucked(y > last && y > 200);
      last = y;
      clearTimeout(timer);
      timer = setTimeout(() => setTucked(false), 1200);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus();
    return () => { document.removeEventListener("keydown", onKey); btnRef.current?.focus(); };
  }, [open]);

  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-text/30 md:bg-transparent" onClick={() => setOpen(false)} aria-hidden />}

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-fab-title"
        hidden={!open}
        className={cn(
          "fixed z-50 overflow-y-auto bg-surface shadow-lift",
          "inset-x-0 bottom-0 max-h-[88vh] rounded-t-[20px] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]",
          "md:inset-x-auto md:bottom-24 md:right-6 md:max-h-[calc(100vh-13rem)] md:w-[24rem] md:rounded-[20px] md:border md:border-border md:pb-5",
          open && "animate-fade-up",
        )}
      >
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-ink"><Headset className="h-5 w-5" aria-hidden /></span>
          <div className="min-w-0 flex-1">
            <h2 id="help-fab-title" className="font-heading text-lg font-semibold leading-tight">{t.title}</h2>
            <p className="mt-0.5 text-sm text-muted">{t.text}</p>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted hover:bg-background hover:text-text">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        {open && <RequestForm lang={lang} general bare district={district} className="mt-1" />}
      </div>

      {/* tip bubble */}
      {tip && !open && !tucked && (
        <div role="status" className="fixed right-3 z-40 w-[15.5rem] animate-fade-up rounded-card border border-border bg-surface p-3 pr-9 text-[0.95rem] shadow-lift bottom-[calc(9rem+env(safe-area-inset-bottom))] md:bottom-[5.75rem] md:right-6">
          {t.tip}
          <button type="button" onClick={() => setTip(false)} aria-label={t.tipClose} className="absolute right-0 top-0 grid h-11 w-11 place-items-center rounded-full text-muted hover:text-text"><X className="h-4 w-4" aria-hidden /></button>
          <span aria-hidden className="absolute -bottom-1.5 right-8 h-3 w-3 rotate-45 border-b border-r border-border bg-surface" />
        </div>
      )}

      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={open ? t.close : `${t.kicker} ${t.main}`}
        className={cn(
          "help-fab group fixed right-3 z-40 inline-flex items-center gap-2.5 rounded-full bg-primary py-1.5 pl-1.5 pr-4 text-left text-surface shadow-lift ring-4 ring-surface transition hover:bg-primary-hover md:right-6 md:gap-3 md:py-2 md:pl-2 md:pr-6",
          "bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-6",
          open && "max-md:hidden",
          tucked && !open && "max-md:pointer-events-none max-md:translate-y-24 max-md:opacity-0",
        )}
      >
        <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface text-primary-ink md:h-11 md:w-11">
          {!open && <span aria-hidden className="help-fab-ping absolute inset-0 rounded-full" />}
          {open ? <X className="h-5 w-5" aria-hidden /> : <PhoneCall className="h-5 w-5 transition group-hover:rotate-12" aria-hidden />}
        </span>
        {open ? (
          <span className="font-medium">{t.close}</span>
        ) : (
          <span className="leading-tight">
            <span className="hidden text-sm opacity-90 md:block">{t.kicker}</span>
            <span className="block font-semibold md:text-[1.05rem]"><span className="md:hidden">{t.short}</span><span className="hidden md:inline">{t.main}</span></span>
          </span>
        )}
      </button>
    </>
  );
}
