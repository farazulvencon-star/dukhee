import { socialLinks } from "@/lib/nav";
import { socialIconPaths } from "./icons/socialIcons";
import { cn } from "@/lib/cn";

/*
 * Social icons — quiet by default (muted), on hover the icon turns primary on a soft tile,
 * nudges toward the content and a small white label slides out.
 * Links without a URL yet are buttons whose label says "Coming soon" (no broken links).
 */
export function SocialIcons({ className, tip = "left" }: { className?: string; tip?: "left" | "top" }) {
  return (
    <ul className={cn(tip === "top" && "relative", className)}>
      {socialLinks.map(({ key, label, href }) => {
        const inner = (
          <>
            <svg viewBox="0 0 24 24" aria-hidden className="h-[18px] w-[18px] transition-transform duration-300 ease-out group-hover:scale-110" fill="currentColor">
              <path d={socialIconPaths[key]} />
            </svg>
            <span
              className={cn(
                "pointer-events-none absolute z-10 whitespace-nowrap rounded-lg border border-border bg-surface px-2.5 py-1 text-sm font-medium text-text opacity-0 shadow-soft transition duration-300 ease-out group-hover:opacity-100 group-focus:opacity-100",
                tip === "left"
                  ? "right-full top-1/2 mr-3 -translate-y-1/2 translate-x-3 group-hover:translate-x-0 group-focus:translate-x-0"
                  : "bottom-full left-2.5 mb-1 translate-y-1 group-hover:translate-y-0 group-focus:translate-y-0", // anchored to the row, stays on screen
              )}
            >
              {label}
              {!href && <span className="text-muted"> · Coming soon</span>}
            </span>
          </>
        );
        // tip="top": label is positioned against the whole row (ul is relative), not the icon
        const cls = cn(
          "group grid h-11 w-11 cursor-pointer place-items-center rounded-xl text-muted outline-none transition duration-300 ease-out hover:bg-primary-soft hover:text-primary focus-visible:bg-primary-soft focus-visible:text-primary active:scale-95",
          tip === "left" ? "relative hover:-translate-x-1" : "hover:-translate-y-0.5",
        );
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

// Slim bar docked to the right edge (xl+ only, where it does not cover content). Slides in after load.
export default function SocialRail() {
  return (
    <nav aria-label="Social media" className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <div className="rail-in flex flex-col items-center rounded-l-2xl border border-r-0 border-border bg-surface/90 py-3 pl-1.5 pr-1 shadow-soft backdrop-blur">
        <span aria-hidden className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-muted [writing-mode:vertical-rl] rotate-180">
          Follow
        </span>
        <span aria-hidden className="mb-2 h-5 w-px bg-border" />
        <SocialIcons className="flex flex-col items-center gap-0.5" />
      </div>
    </nav>
  );
}
