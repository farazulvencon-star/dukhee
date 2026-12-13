import { cn } from "@/lib/cn";

export default function SectionTitle({ title, subtitle, align = "center", as: H = "h2", className }: {
  title: string; subtitle?: string; align?: "center" | "left"; as?: "h1" | "h2" | "h3"; className?: string;
}) {
  return (
    <div className={cn("mb-8", align === "center" && "text-center", className)}>
      <H className="text-2xl font-bold text-primary sm:text-3xl">{title}</H>
      {subtitle && <p className={cn("mt-2 text-muted", align === "center" && "mx-auto max-w-xl")}>{subtitle}</p>}
    </div>
  );
}
