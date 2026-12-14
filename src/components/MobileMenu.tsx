"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, LogIn } from "lucide-react";
import { mainNav, moreNav, topLinks, isActive } from "@/lib/nav";
import { cn } from "@/lib/cn";

export default function MobileMenu() {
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
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid h-11 w-11 place-items-center rounded-btn text-primary-ink hover:bg-primary-soft"
      >
        {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40 bg-text/40" onClick={() => setOpen(false)} aria-hidden />
          <nav id="mobile-menu" aria-label="Mobile menu" className="fixed inset-y-0 right-0 z-50 flex w-[85%] max-w-sm animate-fade-up flex-col overflow-y-auto bg-surface p-4 shadow-lift">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-heading text-xl font-bold text-primary-ink">Menu</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-btn text-muted hover:bg-background">
                <X className="h-6 w-6" aria-hidden />
              </button>
            </div>
            <ul className="flex flex-col">
              {[...mainNav, ...topLinks].map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(pathname, n.href) ? "page" : undefined}
                    className={cn("flex min-h-12 items-center rounded-btn px-3 text-lg font-medium", isActive(pathname, n.href) ? "bg-primary-soft text-primary-ink" : "text-text hover:bg-background")}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              {moreNav.map((m) => (
                <li key={m} className="flex min-h-12 items-center justify-between px-3 text-lg text-muted">
                  {m} <span className="rounded-full bg-primary-soft px-2 text-sm font-medium text-primary-ink">Soon</span>
                </li>
              ))}
            </ul>
            <Link href="/login" className="mt-auto flex min-h-12 items-center justify-center gap-2 rounded-btn bg-primary font-semibold text-surface hover:bg-primary-hover">
              <LogIn className="h-5 w-5" aria-hidden /> Login
            </Link>
          </nav>
        </>
      )}
    </div>
  );
}
