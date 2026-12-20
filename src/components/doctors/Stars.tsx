import { Star } from "lucide-react";
import { cn } from "@/lib/cn";
import { num, type Lang } from "@/lib/i18n";

// দুই ভাষার তারকা রেটিং (শুধু অনুমোদিত রিভিউ থেকে)। রিভিউ না থাকলে "এখনো রিভিউ নেই"।
export function fmtRating(lang: Lang, v: number) {
  return num(lang, v.toFixed(1));
}

export default function Stars({ value, count, lang, size = "sm", className, showCount = true, showValue = true }: { value: number | null; count: number; lang: Lang; size?: "sm" | "md"; className?: string; showCount?: boolean; showValue?: boolean }) {
  const px = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  if (!count || value == null) {
    return <span className={cn("text-sm text-muted", className)}>{lang === "bn" ? "এখনো রিভিউ নেই" : "No reviews yet"}</span>;
  }
  const v = Math.max(0, Math.min(5, value));
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="relative inline-flex" role="img" aria-label={lang === "bn" ? `৫-এর মধ্যে ${fmtRating(lang, v)}` : `Rated ${v.toFixed(1)} out of 5`}>
        <span className="flex text-border">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className={cn(px, "fill-current")} aria-hidden />)}</span>
        <span className="absolute inset-0 flex overflow-hidden text-rating" style={{ width: `${(v / 5) * 100}%` }}>
          {[0, 1, 2, 3, 4].map((i) => <Star key={i} className={cn(px, "shrink-0 fill-current")} aria-hidden />)}
        </span>
      </span>
      {showValue && <span className="font-semibold text-text">{fmtRating(lang, v)}</span>}
      {showCount && <span className="text-sm text-muted">({num(lang, count)} {lang === "bn" ? "রিভিউ" : count === 1 ? "review" : "reviews"})</span>}
    </span>
  );
}
