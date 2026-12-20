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

  const other: Lang = lang === "bn" ? "en" : "bn";
  // পুরো বোতামটাই ক্লিকযোগ্য: যেখানেই চাপুন, অন্য ভাষায় চলে যায়
  const toggle = () => {
    if (pending) return;
    document.cookie = `${LANG_COOKIE}=${other}; path=/; max-age=31536000; samesite=lax`;
    start(() => router.refresh());
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={options.find((o) => o.lang === other)!.aria}
      title={options.find((o) => o.lang === other)!.aria}
      className={cn(
        "group relative grid shrink-0 cursor-pointer grid-cols-2 rounded-full border border-border bg-background p-1 transition hover:border-primary focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary",
        pending && "opacity-70",
        className,
      )}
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
          <span
            key={o.lang}
            lang={o.lang}
            aria-hidden
            className={cn(
              "relative z-10 flex min-h-9 min-w-11 items-center justify-center rounded-full px-3 text-[0.95rem] font-semibold transition-colors duration-300",
              o.lang === "bn" && "font-bn",
              active ? "text-surface" : "text-muted group-hover:text-primary-ink",
            )}
          >
            {o.short}
          </span>
        );
      })}
    </button>
  );
}
