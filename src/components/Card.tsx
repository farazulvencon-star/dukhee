import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Props = ComponentProps<"div"> & { padded?: boolean; interactive?: boolean };

export default function Card({ padded = true, interactive, className, ...rest }: Props) {
  return (
    <div
      className={cn(
        "rounded-card border border-border bg-surface shadow-soft",
        padded && "p-5",
        interactive && "transition hover:-translate-y-0.5 hover:shadow-lift",
        className
      )}
      {...rest}
    />
  );
}
