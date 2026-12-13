import Link from "next/link";
import { Ambulance } from "lucide-react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import { buttonClass } from "./Button";
import { mainNav, EMERGENCY_TEL } from "@/lib/nav";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-btn focus:bg-primary focus:px-4 focus:py-2 focus:text-surface">
        মূল অংশে যান
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4">
        <Logo />
        <nav aria-label="প্রধান মেনু" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((n) => (
            <Link key={n.href} href={n.href} className="flex min-h-11 items-center rounded-btn px-3 font-medium text-text hover:bg-primary-soft hover:text-primary">
              {n.label}
            </Link>
          ))}
          <Link href="/login" className={buttonClass({ variant: "outline", size: "sm", className: "ml-2" })}>লগইন</Link>
        </nav>
        <div className="flex items-center gap-1">
          {/* জাতীয় জরুরি সেবা ৯৯৯ — নিজস্ব অ্যাম্বুলেন্স সেবা ধাপ ৭-এ */}
          <a href={EMERGENCY_TEL} className={buttonClass({ variant: "emergency", size: "sm", className: "px-3 text-[0.95rem] sm:px-4" })} aria-label="জরুরি অ্যাম্বুলেন্স — ৯৯৯ নম্বরে কল করুন">
            <Ambulance className="h-5 w-5 shrink-0" aria-hidden />
            <span>জরুরি অ্যাম্বুলেন্স</span>
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
