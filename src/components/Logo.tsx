import Link from "next/link";
import { HeartPulse } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

// tagline: ছোট লাইন নামের নিচে (হেডারে বড় স্ক্রিনে)
export default function Logo({ inverted, lang = "en", tagline }: { inverted?: boolean; lang?: Lang; tagline?: boolean }) {
  return (
    <Link href="/" className="flex min-h-11 items-center gap-2" aria-label={lang === "bn" ? "দূঃখি — হোম" : "Dukhee — Home"}>
      <span aria-hidden className={cn("grid h-9 w-9 place-items-center rounded-[10px]", inverted ? "bg-surface text-primary-ink" : "bg-primary text-surface")}>
        <HeartPulse className="h-5 w-5" strokeWidth={2.25} />
      </span>
      <span className="flex flex-col">
        <span className={cn("font-heading text-[1.4rem] font-extrabold leading-none tracking-tight", inverted ? "text-surface" : "text-primary-ink")}>
          Dukhee
        </span>
        {tagline && (
          <span className="mt-1 hidden whitespace-nowrap text-sm leading-none text-muted xl:block">
            {lang === "bn" ? "সুস্থতা হোক সবার" : "Healthcare for everyone"}
          </span>
        )}
      </span>
    </Link>
  );
}
