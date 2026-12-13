import { cn } from "@/lib/cn";
import { StitchWave } from "./decor/Kantha";

export default function SectionTitle({ title, subtitle, align = "center", as: H = "h2", eyebrow, tone = "dark", className }: {
  title: string; subtitle?: string; align?: "center" | "left"; as?: "h1" | "h2" | "h3"; eyebrow?: string; tone?: "dark" | "light"; className?: string;
}) {
  const light = tone === "light";
  return (
    <div className={cn("mb-8", align === "center" && "text-center", className)}>
      {eyebrow && <p className={cn("mb-1 font-semibold", light ? "text-rating" : "text-green-strong")}>{eyebrow}</p>}
      <H className={cn("text-2xl font-bold sm:text-3xl", light ? "text-surface" : "text-primary")}>{title}</H>
      <StitchWave className={cn("mt-2", align === "center" && "mx-auto", light ? "text-rating" : "text-primary/40")} />
      {subtitle && <p className={cn("mt-2", light ? "text-surface/80" : "text-muted", align === "center" && "mx-auto max-w-xl")}>{subtitle}</p>}
    </div>
  );
}
