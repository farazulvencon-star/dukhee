import type { ReactNode } from "react";
import { BadgeCheck, Clock } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "verified" | "soon" | "neutral" | "emergency" | "warning";

const styles: Record<Variant, string> = {
  verified: "bg-green-soft text-green-strong",
  soon: "bg-primary-soft text-primary-ink",
  neutral: "bg-background text-muted border border-border",
  emergency: "bg-emergency-soft text-emergency",
  warning: "bg-rating-soft text-text",
};

const defaults: Partial<Record<Variant, { icon: ReactNode; text: string }>> = {
  verified: { icon: <BadgeCheck />, text: "Verified" },
  soon: { icon: <Clock />, text: "Coming soon" },
};

export default function Badge({ variant = "neutral", children, className }: { variant?: Variant; children?: ReactNode; className?: string }) {
  const d = defaults[variant];
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-semibold", styles[variant], className)}>
      {d && <span aria-hidden className="[&>svg]:h-4 [&>svg]:w-4">{d.icon}</span>}
      {children ?? d?.text}
    </span>
  );
}
