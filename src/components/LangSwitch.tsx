"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LANG_COOKIE, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

// Language toggle: both choices always visible side by side ("EN | বাংলা"), the chosen one
// filled teal — readable at a glance by everyone, no icon needed. Same page and address:
// the choice goes in a cookie (1 year) and the page re-renders in that language.
const options: { lang: Lang; short: string; long: string; aria: string }[] = [
  { lang: "en", short: "EN", long: "English", aria: "View in English" },
  { lang: "bn", short: "বাংলা", long: "বাংলা", aria: "বাংলায় দেখুন" },
];

export default function LangSwitch({ lang, className }: { lang: Lang; className?: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  const choose = (next: Lang) => {
    if (next === lang || pending) return;
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    start(() => router.refresh());
  };

  return (
    <div
      role="group"
      aria-label={lang === "bn" ? "ভাষা" : "Language"}
      className={cn("relative grid shrink-0 grid-cols-2 rounded-full border border-border bg-background p-1", pending && "opacity-70", className)}
    >
      {/* sliding teal pill behind the chosen language */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-primary shadow-soft transition-transform duration-300 ease-out",
          lang === "bn" && "translate-x-full",
        )}
      />
      {options.map((o) => {
        const active = o.lang === lang;
        return (
          <button
            key={o.lang}
            type="button"
            lang={o.lang}
            onClick={() => choose(o.lang)}
            aria-pressed={active}
            aria-label={o.aria}
            className={cn(
              "relative z-10 flex min-h-9 min-w-11 items-center justify-center rounded-full px-3 text-[0.95rem] font-semibold transition-colors duration-300",
              o.lang === "bn" && "font-bn",
              active ? "text-surface" : "text-muted hover:text-primary-ink",
            )}
          >
            {o.lang === "en" ? (
              <>
                <span className="lg:hidden">{o.short}</span>
                <span className="hidden lg:inline">{o.long}</span>
              </>
            ) : (
              o.long
            )}
          </button>
        );
      })}
    </div>
  );
}
