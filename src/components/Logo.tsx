import Link from "next/link";
import { HeartPulse } from "lucide-react";
import { cn } from "@/lib/cn";
import { lp, type Lang } from "@/lib/i18n";

export default function Logo({ inverted, lang = "en" }: { inverted?: boolean; lang?: Lang }) {
  return (
    <Link href={lp(lang, "/")} className="flex min-h-11 items-center gap-2" aria-label={lang === "bn" ? "দূঃখি — হোম" : "Dukhee — Home"}>
      <span aria-hidden className={cn("grid h-9 w-9 place-items-center rounded-[10px]", inverted ? "bg-surface text-primary-ink" : "bg-primary text-surface")}>
        <HeartPulse className="h-5 w-5" strokeWidth={2.25} />
      </span>
      <span className={cn("font-heading text-[1.4rem] font-extrabold tracking-tight", inverted ? "text-surface" : "text-primary-ink")}>
        Dukhee
      </span>
    </Link>
  );
}
