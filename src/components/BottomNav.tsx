"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Stethoscope, Droplet, Ambulance, UserRound } from "lucide-react";
import { cn } from "@/lib/cn";
import { isActive } from "@/lib/nav";

const items = [
  { href: "/", label: "Home", icon: House },
  { href: "/doctors", label: "Doctors", icon: Stethoscope },
  { href: "/blood", label: "Blood", icon: Droplet },
  { href: "/ambulance", label: "Ambulance", icon: Ambulance, emergency: true },
  { href: "/account", label: "Account", icon: UserRound },
];

// শুধু মোবাইলে (md-এর নিচে)
export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Bottom menu" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {items.map(({ href, label, icon: Icon, emergency }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-0.5 text-[0.8rem] font-medium leading-tight",
                  active ? (emergency ? "text-emergency" : "text-primary-ink") : emergency ? "text-emergency/90" : "text-muted"
                )}
              >
                <span className={cn("grid h-7 w-12 place-items-center rounded-full transition-colors", active && (emergency ? "bg-emergency-soft" : "bg-primary-soft"))}>
                  <Icon className="h-5 w-5" strokeWidth={active ? 2.25 : 1.75} aria-hidden />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
