"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Stethoscope, Droplet, Ambulance, UserRound } from "lucide-react";
import { cn } from "@/lib/cn";
import { isActive } from "@/lib/nav";
import { lp, type Lang } from "@/lib/i18n";

const items = [
  { href: "/", label: { en: "Home", bn: "হোম" }, icon: House },
  { href: "/doctors", label: { en: "Doctors", bn: "ডাক্তার" }, icon: Stethoscope },
  { href: "/blood", label: { en: "Blood", bn: "রক্ত" }, icon: Droplet },
  { href: "/ambulance", label: { en: "Ambulance", bn: "অ্যাম্বুলেন্স" }, icon: Ambulance, emergency: true },
  { href: "/account", label: { en: "Account", bn: "অ্যাকাউন্ট" }, icon: UserRound },
];

// শুধু মোবাইলে (md-এর নিচে)
export default function BottomNav({ lang = "en" }: { lang?: Lang }) {
  const pathname = usePathname();
  return (
    <nav aria-label={lang === "bn" ? "নিচের মেনু" : "Bottom menu"} className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {items.map(({ href, label, icon: Icon, emergency }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={lp(lang, href)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-0.5 text-[0.8rem] font-medium leading-tight",
                  active ? (emergency ? "text-emergency" : "text-primary-ink") : emergency ? "text-emergency/90" : "text-muted"
                )}
              >
                <span className={cn("grid h-7 w-12 place-items-center rounded-full transition-colors", active && (emergency ? "bg-emergency-soft" : "bg-primary-soft"))}>
                  <Icon className="h-5 w-5" strokeWidth={active ? 2.25 : 1.75} aria-hidden />
                </span>
                {label[lang]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
