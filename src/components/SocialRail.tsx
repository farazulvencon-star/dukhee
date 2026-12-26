import type { CSSProperties } from "react";
import { socialLinks } from "@/lib/nav";
import { socialIconPaths } from "./icons/socialIcons";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

/*
 * Social icons in their brand colours (tokens --color-facebook … in globals.css) so they are easy to recognise.
 * Hover: a brand-coloured circle grows behind the icon, the icon turns white with a little "pop",
 * a soft brand glow appears and a brand-coloured label slides out.
 * Links without a URL yet are buttons whose label says "Coming soon" (no broken links).
 */
export function SocialIcons({ className, tip = "left", lang = "en" }: { className?: string; tip?: "left" | "top"; lang?: Lang }) {
  const soon = lang === "bn" ? "শীঘ্রই আসছে" : "Coming soon";
  return (
    <ul className={className}>
      {socialLinks.map(({ key, label, href }, i) => {
        const brand = { "--brand": `var(--color-${key})` } as CSSProperties;
        const inner = (
          <>
            {/* brand circle that grows on hover */}
            <span aria-hidden className="absolute inset-1 scale-0 rounded-full bg-[var(--brand)] opacity-0 transition duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 group-hover:shadow-[0_6px_16px_-4px_var(--brand)] group-focus-visible:scale-100 group-focus-visible:opacity-100" />
            <svg viewBox="0 0 24 24" aria-hidden className="social-pop relative h-5 w-5 text-[var(--brand)] transition-colors duration-200 group-hover:text-surface group-focus-visible:text-surface" fill="currentColor">
              <path d={socialIconPaths[key]} />
            </svg>
            <span
              className={cn(
                "pointer-events-none absolute z-10 whitespace-nowrap rounded-full bg-[var(--brand)] px-3 py-1 text-sm font-semibold text-surface opacity-0 shadow-soft transition duration-300 ease-out group-hover:opacity-100 group-focus:opacity-100",
                tip === "left"
                  ? "right-full top-1/2 mr-3 -translate-y-1/2 translate-x-4 scale-90 group-hover:translate-x-0 group-hover:scale-100 group-focus:translate-x-0 group-focus:scale-100"
                  : cn("bottom-full mb-1 translate-y-2 group-hover:translate-y-0 group-focus:translate-y-0", i < 4 ? "left-0" : "right-0"), // stays on screen
              )}
            >
              {label}
              {!href && <span className="font-normal opacity-80"> · {soon}</span>}
            </span>
          </>
        );
        const cls = "group relative grid h-11 w-11 cursor-pointer place-items-center rounded-full outline-none active:scale-95";
        return (
          <li key={key} style={brand}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={cls}>{inner}</a>
            ) : (
              <button type="button" aria-label={`${label} (${soon})`} className={cls}>{inner}</button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

// Floating white bar on the right edge (xl+ only, where it does not cover content). Slides in after load.
export default function SocialRail({ lang = "en" }: { lang?: Lang }) {
  return (
    <nav aria-label={lang === "bn" ? "সোশ্যাল মিডিয়া" : "Social media"} className="social-rail fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <div className="rail-in rounded-full border border-border bg-surface px-1 py-2 shadow-lift">
        <SocialIcons lang={lang} className="flex flex-col items-center gap-0.5" />
      </div>
    </nav>
  );
}
