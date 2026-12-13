import Link from "next/link";
import { Phone, Search, UserRound } from "lucide-react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import CategoryNav from "./CategoryNav";
import { topLinks, EMERGENCY_TEL } from "@/lib/nav";

/*
 * তিন সারির হেডার:
 * ১) লোগো · ছোট লিংক · হেলথ কার্ড · জরুরি হটলাইন · লগইন
 * ২) বড় সার্চ বার
 * ৩) ক্যাটাগরি মেনু (সক্রিয় পাতার নিচে দাগ)
 * ডেস্কটপে পুরো হেডার উপরে আটকে থাকে; মোবাইলে নিচের মেনু (BottomNav) থাকে বলে স্ক্রল হয়ে যায়।
 */
export default function Header() {
  return (
    <header className="relative z-50 border-b border-border bg-surface md:sticky md:top-0">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-btn focus:bg-primary focus:px-4 focus:py-2 focus:text-surface">
        মূল অংশে যান
      </a>

      {/* সারি ১ */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Logo />
        <nav aria-label="অন্যান্য লিংক" className="hidden items-center gap-6 lg:flex">
          {topLinks.map((l) => (
            <Link key={l.href} href={l.href} className="font-medium text-text hover:text-primary">{l.label}</Link>
          ))}
          <Link href="/health-card" className="inline-flex min-h-10 items-center rounded-btn border border-primary/40 bg-primary-soft px-4 font-semibold text-primary hover:bg-primary hover:text-surface">
            হেলথ কার্ড
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          {/* জরুরি হটলাইন — জাতীয় জরুরি সেবা ৯৯৯ */}
          <a
            href={EMERGENCY_TEL}
            aria-label="জরুরি অ্যাম্বুলেন্স — ৯৯৯ নম্বরে কল করুন"
            className="flex min-h-11 items-center gap-2 rounded-btn border border-emergency/25 bg-emergency-soft py-1 pl-1.5 pr-3 transition-colors hover:border-emergency"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-emergency text-surface">
              <Phone className="h-4 w-4" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="hidden text-sm text-muted sm:block">জরুরি অ্যাম্বুলেন্স</span>
              <span className="font-heading text-lg font-bold text-emergency">৯৯৯</span>
            </span>
          </a>
          <Link href="/login" aria-label="লগইন" className="grid h-11 w-11 place-items-center rounded-full border border-border bg-background text-primary hover:border-primary">
            <UserRound className="h-5 w-5" aria-hidden />
          </Link>
          <MobileMenu />
        </div>
      </div>

      {/* সারি ২: সার্চ */}
      <div className="border-t border-border/70">
        <form action="/doctors" method="get" role="search" className="mx-auto max-w-6xl px-4 py-3">
          <label htmlFor="header-q" className="sr-only">ডাক্তার, হাসপাতাল বা সেবা খুঁজুন</label>
          <div className="flex items-center gap-2 rounded-btn border border-border bg-background pl-3 transition-colors focus-within:border-primary focus-within:bg-surface">
            <Search className="h-5 w-5 shrink-0 text-primary" aria-hidden />
            <input id="header-q" name="q" placeholder="ডাক্তার বা হাসপাতাল খুঁজুন" autoComplete="off" className="min-h-12 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted" />
            <button type="submit" className="m-1 min-h-10 shrink-0 rounded-btn bg-primary px-4 font-semibold text-surface hover:bg-primary-hover sm:px-6">খুঁজুন</button>
          </div>
        </form>
      </div>

      {/* সারি ৩: ক্যাটাগরি */}
      <CategoryNav />
    </header>
  );
}
