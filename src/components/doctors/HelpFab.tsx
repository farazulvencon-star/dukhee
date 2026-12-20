"use client";

import { useEffect, useRef, useState } from "react";
import { Headset, X } from "lucide-react";
import RequestForm from "./RequestForm";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: { btn: "Ask our team", title: "Not sure which doctor to see?", text: "Tell us your problem — our team will call you.", close: "Close" },
  bn: { btn: "টিমকে জানান", title: "কোন ডাক্তার দেখাবেন বুঝতে পারছেন না?", text: "সমস্যাটা জানান — আমাদের টিম আপনাকে ফোন করবে।", close: "বন্ধ করুন" },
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

      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={cn(
          "fixed right-3 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary font-medium text-surface shadow-lift ring-4 ring-surface transition hover:bg-primary-hover md:inline-flex md:h-auto md:min-h-12 md:w-auto md:items-center md:gap-2 md:pl-3 md:pr-5 md:ring-0",
          "bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-6 md:right-6",
          open && "max-md:hidden",
          tucked && !open && "max-md:pointer-events-none max-md:translate-y-24 max-md:opacity-0",
        )}
      >
        <span className="grid h-8 w-8 place-items-center rounded-full md:bg-surface/20">{open ? <X className="h-6 w-6 md:h-5 md:w-5" aria-hidden /> : <Headset className="h-6 w-6 md:h-5 md:w-5" aria-hidden />}</span>
        <span className="sr-only md:not-sr-only">{open ? t.close : t.btn}</span>
      </button>
    </>
  );
}
