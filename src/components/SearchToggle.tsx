"use client";

import { useEffect, useRef } from "react";
import { Search } from "lucide-react";
import type { Lang } from "@/lib/i18n";

/*
 * shukhee-ধাঁচ: ডেস্কটপে (md+, হেডার স্টিকি) নিচে স্ক্রল করলে সার্চের সারি গুটিয়ে যায়,
 * প্রথম সারিতে একটি সার্চ আইকন আসে। আইকনে চাপ দিলে সার্চ আবার খোলে ও লেখার ঘরে কার্সর যায়।
 * হেডারে data-collapsed / data-open বসায়; দেখানো-লুকানো CSS-এ (globals.css → "Header search collapse")।
 * হিস্টেরেসিস (১২০px-এ গোটায়, ২০px-এর নিচে খোলে) — যাতে উচ্চতা বদলে কাঁপাকাঁপি না হয়।
 */
export default function SearchToggle({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const header = ref.current?.closest("header");
    if (!header) return;
    let collapsed = false;
    let openedAt = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (header.dataset.open !== undefined) {
        // খোলা অবস্থায় আরও ১৫০px স্ক্রল করলে (আর লেখার ঘরে না থাকলে) আবার গুটাও
        const focused = header.querySelector(".hdr-search")?.contains(document.activeElement);
        if (y < 20 || (!focused && Math.abs(y - openedAt) > 150)) delete header.dataset.open;
      }
      if (!collapsed && y > 120) { collapsed = true; header.dataset.collapsed = ""; }
      else if (collapsed && y < 20) { collapsed = false; delete header.dataset.collapsed; }
    };
    const onOpen = () => { openedAt = window.scrollY; };
    header.addEventListener("hdr-open", onOpen);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); header.removeEventListener("hdr-open", onOpen); };
  }, []);

  const open = () => {
    const header = ref.current?.closest("header");
    if (!header) return;
    header.dataset.open = "";
    header.dispatchEvent(new Event("hdr-open"));
    // সারি খোলার অ্যানিমেশনের পর ফোকাস
    setTimeout(() => (header.querySelector("#header-q") as HTMLInputElement | null)?.focus({ preventScroll: true }), 220);
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={open}
      aria-label={lang === "bn" ? "খুঁজুন" : "Search"}
      className="hdr-search-btn hidden h-11 w-11 shrink-0 place-items-center rounded-full text-text transition-colors hover:bg-primary-soft hover:text-primary-ink"
    >
      <Search className="h-5 w-5" aria-hidden />
    </button>
  );
}
