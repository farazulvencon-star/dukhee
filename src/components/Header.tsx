import Link from "next/link";
import { Phone, Search, UserRound } from "lucide-react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import CategoryNav from "./CategoryNav";
import { EMERGENCY_TEL } from "@/lib/nav";

/*
 * কমপ্যাক্ট হেডার (ইউজার: আগেরটা বেশি লম্বা ছিল):
 * ডেস্কটপ (md+): ২ সারি — ১) লোগো · সার্চ · [Log In | Sign up] · Hotline 999 (shukhee-ধাঁচে হালকা)  ২) ক্যাটাগরি মেনু (+ "More"-এ বাকি লিংক)
 * মোবাইল: লোগো সারি · ছোট সার্চ সারি · আড়াআড়ি ক্যাটাগরি
 * ডেস্কটপে উপরে আটকে থাকে; মোবাইলে নিচের মেনু (BottomNav) থাকে বলে স্ক্রল হয়ে যায়।
 */
function SearchForm({ id, className }: { id: string; className?: string }) {
  return (
    <form action="/doctors" method="get" role="search" className={className}>
      <label htmlFor={id} className="sr-only">Search doctors, hospitals or services</label>
      <div className="flex items-center gap-2 rounded-full border border-border bg-background pl-4 transition-colors focus-within:border-primary focus-within:bg-surface">
        <Search className="h-5 w-5 shrink-0 text-primary-ink" aria-hidden />
        <input id={id} name="q" placeholder="Search doctors or hospitals" autoComplete="off" className="min-h-11 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted" />
        <button type="submit" className="m-1 min-h-9 shrink-0 rounded-full bg-primary-soft px-4 text-[0.95rem] font-semibold text-primary-ink hover:bg-primary hover:text-surface sm:px-5">Search</button>
      </div>
    </form>
  );
}

export default function Header() {
  return (
    <header className="relative z-50 border-b border-border bg-surface md:sticky md:top-0">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-btn focus:bg-primary focus:px-4 focus:py-2 focus:text-surface">
        Skip to content
      </a>

      {/* Row 1 */}
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 md:h-16 md:gap-6">
        <Logo />
        <SearchForm id="header-q" className="hidden max-w-xl flex-1 md:block" />
        <div className="flex items-center gap-2 md:gap-3">
          {/* Log In | Sign up — joined button pair (sm+) */}
          <div className="hidden overflow-hidden rounded-btn border border-border sm:flex">
            <Link href="/login" className="flex min-h-11 items-center px-4 text-[0.95rem] font-semibold text-text hover:bg-background">Log In</Link>
            <Link href="/register" className="flex min-h-11 items-center bg-primary px-4 text-[0.95rem] font-semibold text-surface hover:bg-primary-hover">Sign up</Link>
          </div>
          {/* Mobile: login icon */}
          <Link href="/login" aria-label="Log In" className="grid h-11 w-11 place-items-center rounded-full text-primary-ink hover:bg-primary-soft sm:hidden">
            <UserRound className="h-5 w-5" aria-hidden />
          </Link>
          {/* Hotline — national emergency service 999 */}
          <a
            href={EMERGENCY_TEL}
            aria-label="Emergency hotline — call 999"
            className="flex min-h-11 items-center gap-2 rounded-btn border border-border bg-surface px-3 text-[0.95rem] transition-colors hover:border-emergency"
          >
            <Phone className="h-4 w-4 text-emergency" aria-hidden />
            <span className="whitespace-nowrap">
              <span className="hidden text-muted lg:inline">Hotline: </span><span className="font-bold text-text">999</span>
            </span>
          </a>
          <MobileMenu />
        </div>
      </div>

      {/* Mobile search */}
      <SearchForm id="header-q-m" className="px-4 pb-2 md:hidden" />

      {/* Row 2: categories */}
      <CategoryNav />
    </header>
  );
}
