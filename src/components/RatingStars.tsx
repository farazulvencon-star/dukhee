import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

const bn = (n: number, digits = 1) => n.toLocaleString("bn-BD", { minimumFractionDigits: digits, maximumFractionDigits: digits });

// শুধু দেখানোর জন্য। count না থাকলে "এখনো রিভিউ নেই"।
export default function RatingStars({ value, count, size = "md", className }: { value?: number | null; count?: number; size?: "sm" | "md"; className?: string }) {
  const px = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  if (!count || value == null) {
    return <span className={cn("text-sm text-muted", className)}>এখনো রিভিউ নেই</span>;
  }
  const v = Math.max(0, Math.min(5, value));
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="relative inline-flex" role="img" aria-label={`৫-এর মধ্যে ${bn(v)} রেটিং`}>
        <span className="flex text-border">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className={cn(px, "fill-current")} aria-hidden />)}</span>
        <span className="absolute inset-0 flex overflow-hidden text-rating" style={{ width: `${(v / 5) * 100}%` }}>
          {[0, 1, 2, 3, 4].map((i) => <Star key={i} className={cn(px, "shrink-0 fill-current")} aria-hidden />)}
        </span>
      </span>
      <span className="font-semibold text-text">{bn(v)}</span>
      <span className="text-sm text-muted">({bn(count, 0)}টি রিভিউ)</span>
    </span>
  );
}
