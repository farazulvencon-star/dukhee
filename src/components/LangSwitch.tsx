"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { langOf, otherLangPath } from "@/lib/i18n";
import { cn } from "@/lib/cn";

// English ↔ বাংলা: the same page in the other language (/doctors ↔ /bn/doctors).
// The label is always written in the language it switches to, so people can find their own.
export default function LangSwitch({ className }: { className?: string }) {
  const pathname = usePathname() || "/";
  const toBn = langOf(pathname) === "en";
  return (
    <Link
      href={otherLangPath(pathname)}
      hrefLang={toBn ? "bn" : "en"}
      lang={toBn ? "bn" : "en"}
      aria-label={toBn ? "বাংলায় দেখুন" : "View in English"}
      className={cn(
        "flex min-h-11 items-center gap-1.5 rounded-btn border border-border bg-surface px-2.5 text-[0.95rem] sm:px-3 font-semibold text-primary-ink transition-colors hover:border-primary hover:bg-primary-soft",
        className,
      )}
    >
      <Languages className="hidden h-4 w-4 shrink-0 sm:block" aria-hidden />
      {toBn ? (
        <span className="font-bn">বাংলা</span>
      ) : (
        <>
          {/* tight on small phones */}
          <span className="sm:hidden">EN</span>
          <span className="hidden sm:inline">English</span>
        </>
      )}
    </Link>
  );
}
