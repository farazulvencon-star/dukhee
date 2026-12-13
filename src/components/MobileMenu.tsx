"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, LogIn } from "lucide-react";
import { mainNav } from "@/lib/nav";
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
        aria-label={open ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
        className="grid h-11 w-11 place-items-center rounded-btn text-primary hover:bg-primary-soft"
      >
        {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 top-16 z-30 bg-text/40" onClick={() => setOpen(false)} aria-hidden />
          <nav id="mobile-menu" aria-label="মোবাইল মেনু" className="fixed inset-x-0 top-16 z-40 animate-fade-up border-b border-border bg-surface px-4 pb-5 pt-2 shadow-lift">
            <ul className="flex flex-col">
              {mainNav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={pathname.startsWith(n.href) ? "page" : undefined}
                    className={cn("flex min-h-12 items-center rounded-btn px-3 text-lg font-medium", pathname.startsWith(n.href) ? "bg-primary-soft text-primary" : "text-text hover:bg-background")}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/login" className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-btn bg-primary font-semibold text-surface hover:bg-primary-hover">
              <LogIn className="h-5 w-5" aria-hidden /> লগইন
            </Link>
          </nav>
        </>
      )}
    </div>
  );
}
