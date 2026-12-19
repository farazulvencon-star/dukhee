"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LANG_COOKIE, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

// English ↔ বাংলা on the same page and address: saves the choice in a cookie (1 year)
// and re-renders the page. The label is written in the language it switches to.
export default function LangSwitch({ lang, className }: { lang: Lang; className?: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const next: Lang = lang === "en" ? "bn" : "en";

  const change = () => {
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    start(() => router.refresh());
  };

  return (
    <button
      type="button"
      onClick={change}
      disabled={pending}
      lang={next}
      aria-label={next === "bn" ? "বাংলায় দেখুন" : "View in English"}
      className={cn(
        "flex min-h-11 items-center rounded-btn border border-border bg-surface px-3 text-[0.95rem] font-semibold text-primary-ink transition-colors hover:border-primary hover:bg-primary-soft disabled:opacity-60",
        className,
      )}
    >
      {next === "bn" ? (
        <span className="font-bn">বাংলা</span>
      ) : (
        <>
          {/* tight on small phones */}
          <span className="sm:hidden">EN</span>
          <span className="hidden sm:inline">English</span>
        </>
      )}
    </button>
  );
}
