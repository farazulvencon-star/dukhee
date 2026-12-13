import { cn } from "@/lib/cn";

export default function SectionTitle({ title, subtitle, align = "center", as: H = "h2", eyebrow, tone = "dark", className }: {
  title: string; subtitle?: string; align?: "center" | "left"; as?: "h1" | "h2" | "h3"; eyebrow?: string; tone?: "dark" | "light"; className?: string;
}) {
  const light = tone === "light";
  return (
    <div className={cn("mb-8 sm:mb-10", align === "center" && "text-center", className)}>
      {eyebrow && <p className={cn("mb-2 text-sm font-semibold tracking-wide", light ? "text-rating" : "text-green-strong")}>{eyebrow}</p>}
      <H className={cn("text-[1.75rem] font-bold leading-tight sm:text-4xl", light ? "text-surface" : "text-text")}>{title}</H>
      {subtitle && <p className={cn("mt-3 text-lg", light ? "text-surface/80" : "text-muted", align === "center" && "mx-auto max-w-xl")}>{subtitle}</p>}
    </div>
  );
}
