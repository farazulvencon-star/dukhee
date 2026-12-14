import { socialLinks } from "@/lib/nav";
import { socialIconPaths } from "./icons/socialIcons";
import { cn } from "@/lib/cn";

/*
 * Social icons with a hover animation: the circle fills with primary, the icon pops up
 * and a label slides out. Links without a URL yet are buttons that show "Coming soon"
 * in the label instead of going anywhere (no broken links).
 */
export function SocialIcons({ className, tip = "left" }: { className?: string; tip?: "left" | "top" }) {
  return (
    <ul className={cn(tip === "top" && "relative", className)}>
      {socialLinks.map(({ key, label, href }) => {
        const inner = (
          <>
            <span className="grid h-10 w-10 place-items-center rounded-full transition duration-300 ease-out group-hover:scale-110 group-hover:bg-primary group-hover:text-surface group-hover:shadow-soft group-focus-visible:bg-primary group-focus-visible:text-surface group-active:scale-95">
              <svg viewBox="0 0 24 24" aria-hidden className="h-[18px] w-[18px] transition-transform duration-300 group-hover:rotate-[-8deg]" fill="currentColor">
                <path d={socialIconPaths[key]} />
              </svg>
            </span>
            <span
              className={cn(
                "pointer-events-none absolute z-10 whitespace-nowrap rounded-full bg-text px-3 py-1 text-sm font-medium text-surface opacity-0 shadow-soft transition duration-300 group-hover:opacity-100 group-focus:opacity-100",
                tip === "left"
                  ? "right-full top-1/2 mr-2 -translate-y-1/2 translate-x-2 group-hover:translate-x-0 group-focus:translate-x-0"
                  : "bottom-full left-2.5 mb-1 translate-y-1 group-hover:translate-y-0 group-focus:translate-y-0", // anchored to the row, stays on screen
              )}
            >
              {label}{!href && " · Coming soon"}
            </span>
          </>
        );
        // tip="top": label is positioned against the whole row (ul is relative), not the icon
        const cls = cn("group grid h-11 w-11 cursor-pointer place-items-center rounded-full text-text outline-none", tip === "left" && "relative");
        return (
          <li key={key}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={cls}>{inner}</a>
            ) : (
              <button type="button" aria-label={`${label} (coming soon)`} className={cls}>{inner}</button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

// Vertical bar fixed on the right edge — only on wide screens (xl+), where it does not cover the content.
export default function SocialRail() {
  return (
    <nav aria-label="Social media" className="fixed right-2 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <SocialIcons className="flex flex-col items-center gap-0.5 rounded-full border border-border bg-surface px-1 py-3 shadow-lift" />
    </nav>
  );
}
