"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, LogIn, UserRound } from "lucide-react";
import { mainNav, moreNav, serviceLinks, topLinks, isActive, soonLabel } from "@/lib/nav";
import type { Lang } from "@/lib/i18n";

const T = {
  en: { open: "Open menu", close: "Close menu", menu: "Menu", nav: "Mobile menu", login: "Login" },
  bn: { open: "মেনু খুলুন", close: "মেনু বন্ধ করুন", menu: "মেনু", nav: "মোবাইল মেনু", login: "লগ ইন" },
};
import { cn } from "@/lib/cn";

// className: where the button shows (default: below lg). light: white button for use over the home hero video.
export default function MobileMenu({ lang, userName = null, className = "lg:hidden", light }: { lang: Lang; userName?: string | null; className?: string; light?: boolean }) {
  const t = T[lang];
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t.close : t.open}
        className={cn("grid place-items-center rounded-btn", light ? "h-12 w-12 text-surface hover:bg-surface/15" : "h-11 w-11 text-primary-ink hover:bg-primary-soft")}
      >
        {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className={light ? "h-8 w-8" : "h-6 w-6"} strokeWidth={light ? 2.5 : 2} aria-hidden />}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40 bg-text/40" onClick={() => setOpen(false)} aria-hidden />
          <nav id="mobile-menu" aria-label={t.nav} className={cn("fixed inset-y-0 z-50 flex w-[85%] max-w-sm animate-fade-up flex-col overflow-y-auto bg-surface p-4 shadow-lift", light ? "left-0" : "right-0")}>
            <div className="mb-2 flex items-center justify-between">
              <span className="font-heading text-xl font-bold text-primary-ink">{t.menu}</span>
              <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="grid h-11 w-11 place-items-center rounded-btn text-muted hover:bg-background">
                <X className="h-6 w-6" aria-hidden />
              </button>
            </div>
            <ul className="flex flex-col">
              {[...mainNav, ...serviceLinks, ...topLinks].map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(pathname, n.href) ? "page" : undefined}
                    className={cn("flex min-h-12 items-center rounded-btn px-3 text-lg font-medium", isActive(pathname, n.href) ? "bg-primary-soft text-primary-ink" : "text-text hover:bg-background")}
                  >
                    {n.label[lang]}
                  </Link>
                </li>
              ))}
              {moreNav.map((m) => (
                <li key={m.en} className="flex min-h-12 items-center justify-between px-3 text-lg text-muted">
                  {m[lang]} <span className="rounded-full bg-primary-soft px-2 text-sm font-medium text-primary-ink">{soonLabel[lang]}</span>
                </li>
              ))}
            </ul>
            {userName ? (
              <Link href="/account" className="mt-auto flex min-h-12 items-center justify-center gap-2 rounded-btn border border-border font-semibold text-text hover:bg-background">
                <UserRound className="h-5 w-5 text-primary-ink" aria-hidden /> {userName}
              </Link>
            ) : (
              <Link href="/login" className="mt-auto flex min-h-12 items-center justify-center gap-2 rounded-btn bg-primary font-semibold text-surface hover:bg-primary-hover">
                <LogIn className="h-5 w-5" aria-hidden /> {t.login}
              </Link>
            )}
          </nav>
        </>
      )}
    </div>
  );
}
