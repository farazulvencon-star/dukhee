import { socialLinks } from "@/lib/nav";
import { socialIconPaths } from "./icons/socialIcons";
import { cn } from "@/lib/cn";

// Social icons. Links without a URL yet are faded and not clickable (no broken links).
export function SocialIcons({ className, itemClassName }: { className?: string; itemClassName?: string }) {
  return (
    <ul className={className}>
      {socialLinks.map(({ key, label, href }) => {
        const icon = (
          <svg viewBox="0 0 24 24" aria-hidden className="h-[18px] w-[18px]" fill="currentColor">
            <path d={socialIconPaths[key]} />
          </svg>
        );
        const cls = cn("grid h-11 w-11 place-items-center rounded-full transition-colors", itemClassName);
        return (
          <li key={key}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={cn(cls, "text-text hover:bg-primary-soft hover:text-primary")}>
                {icon}
              </a>
            ) : (
              <span title={`${label} — coming soon`} aria-label={`${label} (coming soon)`} role="img" className={cn(cls, "cursor-default text-text/35")}>
                {icon}
              </span>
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
