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
        Skip to content
      </a>

      {/* সারি ১ */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Logo />
        <nav aria-label="More links" className="hidden items-center gap-6 lg:flex">
          {topLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-[0.95rem] font-medium text-text hover:text-primary">{l.label}</Link>
          ))}
          <Link href="/health-card" className="inline-flex min-h-10 items-center rounded-btn border border-primary/30 bg-primary-soft/60 px-4 text-[0.95rem] font-semibold text-primary hover:bg-primary-soft">
            Health Card
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          {/* Emergency hotline — national emergency service 999 */}
          <a
            href={EMERGENCY_TEL}
            aria-label="Emergency ambulance — call 999"
            className="flex min-h-11 items-center gap-2 rounded-btn border border-border bg-surface py-1 pl-1.5 pr-3 transition-colors hover:border-emergency"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-emergency-soft text-emergency">
              <Phone className="h-4 w-4" aria-hidden />
            </span>
            <span className="whitespace-nowrap font-medium">
              <span className="hidden sm:inline">Emergency: </span><span className="font-bold text-emergency">999</span>
            </span>
          </a>
          <Link href="/login" aria-label="Login" className="grid h-11 w-11 place-items-center rounded-full bg-primary-soft text-primary ring-2 ring-surface ring-offset-1 ring-offset-border hover:bg-border">
            <UserRound className="h-5 w-5" aria-hidden />
          </Link>
          <MobileMenu />
        </div>
      </div>

      {/* Row 2: search */}
      <div className="border-t border-border/60">
        <form action="/doctors" method="get" role="search" className="mx-auto max-w-6xl px-4 py-3">
          <label htmlFor="header-q" className="sr-only">Search doctors, hospitals or services</label>
          <div className="flex items-center gap-2 rounded-[10px] border border-border bg-surface pl-4 transition-colors focus-within:border-primary">
            <Search className="h-5 w-5 shrink-0 text-primary" aria-hidden />
            <input id="header-q" name="q" placeholder="Search doctors or hospitals" autoComplete="off" className="min-h-12 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted" />
            <button type="submit" className="m-1 min-h-10 shrink-0 rounded-btn bg-primary px-4 font-semibold text-surface hover:bg-primary-hover sm:px-6">Search</button>
          </div>
        </form>
      </div>

      {/* Row 3: categories */}
      <CategoryNav />
    </header>
  );
}
