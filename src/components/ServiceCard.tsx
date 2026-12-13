import Link from "next/link";
import { Check, type LucideIcon } from "lucide-react";
import Badge from "./Badge";
import { Lotus } from "./decor/Kantha";
import { cn } from "@/lib/cn";

type Tone = "primary" | "green" | "emergency" | "rating";
const tones: Record<Tone, { tile: string; stitch: string; lotus: string }> = {
  primary: { tile: "bg-primary-soft text-primary", stitch: "[--stitch:var(--color-primary)]", lotus: "text-primary/10" },
  green: { tile: "bg-green-soft text-green-strong", stitch: "[--stitch:var(--color-green)]", lotus: "text-green/10" },
  emergency: { tile: "bg-emergency-soft text-emergency", stitch: "[--stitch:var(--color-emergency)]", lotus: "text-emergency/10" },
  rating: { tile: "bg-rating-soft text-text", stitch: "[--stitch:var(--color-rating)]", lotus: "text-rating/20" },
};

// href না দিলে বা comingSoon হলে কার্ড ক্লিকযোগ্য নয় (ভাঙা লিংক নয়)
export default function ServiceCard({ icon: Icon, title, text, href, comingSoon, tone = "primary", featured, points, className }: {
  icon: LucideIcon; title: string; text: string; href?: string; comingSoon?: boolean; tone?: Tone; featured?: boolean; points?: string[]; className?: string;
}) {
  const t = tones[tone];
  const body = (
    <>
      {featured && <Lotus className={cn("lotus-spin absolute -bottom-16 -right-16 h-56 w-56 sm:h-72 sm:w-72", t.lotus)} />}
      <span className={cn("relative mb-3 grid place-items-center rounded-card", featured ? "h-14 w-14" : "h-12 w-12", t.tile)}>
        <Icon className={featured ? "h-7 w-7" : "h-6 w-6"} strokeWidth={1.75} aria-hidden />
      </span>
      <h3 className={cn("relative font-semibold", featured ? "text-xl sm:text-2xl" : "text-lg")}>{title}</h3>
      <p className="relative mt-1 text-base text-muted">{text}</p>
      {points && (
        <ul className="relative mt-4 grid gap-2">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span className={cn("grid h-6 w-6 place-items-center rounded-full", t.tile)}><Check className="h-4 w-4" aria-hidden /></span>
              {p}
            </li>
          ))}
        </ul>
      )}
      {comingSoon && <span className="relative mt-auto pt-3"><Badge variant="soon" /></span>}
    </>
  );
  const cls = cn(
    "stitched relative flex h-full flex-col items-start gap-0 overflow-hidden rounded-card border border-border bg-surface p-4 shadow-soft sm:p-5",
    t.stitch,
    featured && "sm:p-6",
    className
  );
  if (href && !comingSoon) {
    return <Link href={href} className={cn(cls, "transition hover:-translate-y-0.5 hover:shadow-lift")}>{body}</Link>;
  }
  return <div className={cls}>{body}</div>;
}
