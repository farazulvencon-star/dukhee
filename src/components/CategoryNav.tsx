"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { mainNav, moreNav, serviceLinks, topLinks, isActive, soonLabel } from "@/lib/nav";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

// ক্যাটাগরি মেনু: ডেস্কটপে মাঝখানে, মোবাইলে আড়াআড়ি স্ক্রল; সক্রিয় পাতার নিচে দাগ
export default function CategoryNav({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <nav aria-label={lang === "bn" ? "বিভাগ" : "Categories"} className="border-t border-border/60">
      <ul className="mx-auto flex max-w-6xl items-stretch gap-1 overflow-x-auto px-2 no-scrollbar lg:justify-center lg:overflow-visible">
        {mainNav.map((n) => {
          const active = isActive(pathname, n.href);
          return (
            <li key={n.href} className="shrink-0">
              <Link
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex min-h-11 items-center whitespace-nowrap px-3 text-[0.95rem] font-medium transition-colors",
                  active ? "font-semibold text-primary-ink" : "text-text hover:text-primary-ink",
                  "after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-full after:bg-primary after:transition-transform",
                  active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                )}
              >
                {n.label[lang]}
              </Link>
            </li>
          );
        })}
        <li ref={ref} className="relative hidden shrink-0 lg:block">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="more-menu"
            className="flex min-h-11 items-center gap-1 px-3 text-[0.95rem] font-medium text-text hover:text-primary-ink"
          >
            {lang === "bn" ? "আরও" : "More"} <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
          </button>
          {open && (
            <ul id="more-menu" className="absolute right-0 top-full z-50 w-72 animate-fade-up rounded-card border border-border bg-surface p-2 shadow-lift">
              {[...serviceLinks, ...topLinks].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex min-h-11 items-center rounded-btn px-3 font-medium text-text hover:bg-primary-soft hover:text-primary-ink">{l.label[lang]}</Link>
                </li>
              ))}
              {moreNav.length > 0 && <li aria-hidden className="my-1 border-t border-border" />}
              {moreNav.map((m) => (
                <li key={m.en} className="flex min-h-11 items-center justify-between gap-2 rounded-btn px-3 text-muted">
                  {m[lang]} <span className="rounded-full bg-primary-soft px-2 text-sm font-medium text-primary-ink">{soonLabel[lang]}</span>
                </li>
              ))}
            </ul>
          )}
        </li>
      </ul>
    </nav>
  );
}
