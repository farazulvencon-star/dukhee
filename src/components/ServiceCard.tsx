import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import Badge from "./Badge";
import { cn } from "@/lib/cn";

type Tone = "primary" | "green" | "emergency" | "rating";
const tones: Record<Tone, string> = {
  primary: "bg-primary-soft text-primary",
  green: "bg-green-soft text-green-strong",
  emergency: "bg-emergency-soft text-emergency",
  rating: "bg-rating-soft text-text",
};

// href না দিলে বা comingSoon হলে কার্ড ক্লিকযোগ্য নয় (ভাঙা লিংক নয়)
export default function ServiceCard({ icon: Icon, title, text, href, comingSoon, tone = "primary" }: {
  icon: LucideIcon; title: string; text: string; href?: string; comingSoon?: boolean; tone?: Tone;
}) {
  const body = (
    <>
      <span className={cn("mb-3 grid h-12 w-12 place-items-center rounded-card", tones[tone])}>
        <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
      </span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-base text-muted">{text}</p>
      {comingSoon && <Badge variant="soon" className="mt-3" />}
    </>
  );
  const cls = "flex h-full flex-col items-start rounded-card border border-border bg-surface p-4 shadow-soft sm:p-5";
  if (href && !comingSoon) {
    return <Link href={href} className={cn(cls, "transition hover:-translate-y-0.5 hover:border-primary hover:shadow-lift")}>{body}</Link>;
  }
  return <div className={cls}>{body}</div>;
}
