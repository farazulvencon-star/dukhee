import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "emergency" | "light";
type Size = "md" | "lg" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-btn font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50 select-none";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-surface hover:bg-primary-hover",
  secondary: "bg-primary-soft text-primary-ink hover:bg-border",
  outline: "border border-border bg-surface text-primary-ink hover:border-primary",
  ghost: "text-primary-ink hover:bg-primary-soft",
  emergency: "bg-emergency text-surface hover:bg-emergency-hover",
  light: "bg-surface text-primary-ink shadow-soft hover:bg-primary-soft",
};

// সব সাইজেই ন্যূনতম ৪৪px উচ্চতা (টাচ টার্গেট)
const sizes: Record<Size, string> = {
  sm: "min-h-11 px-3 text-base",
  md: "min-h-11 px-5 text-base",
  lg: "min-h-12 px-7 text-lg",
};

type Common = { variant?: Variant; size?: Size; icon?: ReactNode; full?: boolean; className?: string; children: ReactNode };

type AsButton = Common & Omit<ComponentProps<"button">, keyof Common> & { href?: undefined };
type AsLink = Common & { href: string } & Omit<ComponentProps<"a">, keyof Common | "href">;

export function buttonClass({ variant = "primary", size = "md", full, className }: Omit<Common, "children" | "icon">) {
  return cn(base, variants[variant], sizes[size], full && "w-full", className);
}

export default function Button(props: AsButton | AsLink) {
  const { variant, size, icon, full, className, children, ...rest } = props;
  const cls = buttonClass({ variant, size, full, className });
  const content = (
    <>
      {icon && <span aria-hidden className="shrink-0 [&>svg]:h-5 [&>svg]:w-5">{icon}</span>}
      {children}
    </>
  );
  if ("href" in props && props.href !== undefined) {
    const { href, ...a } = rest as AsLink;
    // tel:, mailto:, বাইরের লিংক সাধারণ <a>
    if (/^(tel:|mailto:|https?:)/.test(href)) return <a href={href} className={cls} {...a}>{content}</a>;
    return <Link href={href} className={cls} {...a}>{content}</Link>;
  }
  const { type = "button", ...b } = rest as AsButton;
  return <button type={type} className={cls} {...b}>{content}</button>;
}
