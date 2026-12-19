import Link from "next/link";
import { Phone, Search } from "lucide-react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import CategoryNav from "./CategoryNav";
import LangSwitch from "./LangSwitch";
import { EMERGENCY_TEL } from "@/lib/nav";
import type { Lang } from "@/lib/i18n";

const T = {
  en: { search: "Search doctors, hospitals or services", placeholder: "Search doctors or hospitals", placeholderShort: "Find a doctor", go: "Search", skip: "Skip to content", login: "Log In", signup: "Sign up", hotlineLabel: "Emergency hotline — call 999", hotline: "Hotline: ", num: "999" },
  bn: { search: "ডাক্তার, হাসপাতাল বা সেবা খুঁজুন", placeholder: "ডাক্তার বা হাসপাতাল খুঁজুন", placeholderShort: "ডাক্তার খুঁজুন", go: "খুঁজুন", skip: "মূল অংশে যান", login: "লগ ইন", signup: "সাইন আপ", hotlineLabel: "জরুরি হটলাইন — ৯৯৯-এ ফোন করুন", hotline: "হটলাইন: ", num: "৯৯৯" },
} satisfies Record<Lang, Record<string, string>>;

/*
 * কমপ্যাক্ট হেডার (ইউজার: আগেরটা বেশি লম্বা ছিল):
 * ডেস্কটপ (md+): ২ সারি — ১) লোগো · সার্চ · [Log In | Sign up] · Hotline 999 (shukhee-ধাঁচে হালকা)  ২) ক্যাটাগরি মেনু (+ "More"-এ বাকি লিংক)
 * মোবাইল: লোগো সারি · ছোট সার্চ সারি · আড়াআড়ি ক্যাটাগরি
 * ডেস্কটপে উপরে আটকে থাকে; মোবাইলে নিচের মেনু (BottomNav) থাকে বলে স্ক্রল হয়ে যায়।
 */
function SearchForm({ id, className, lang, short }: { id: string; className?: string; lang: Lang; short?: boolean }) {
  const t = T[lang];
  return (
    <form action="/doctors" method="get" role="search" className={className}>
      <label htmlFor={id} className="sr-only">{t.search}</label>
      <div className="flex items-center gap-2 rounded-full border border-border bg-background pl-4 transition-colors focus-within:border-primary focus-within:bg-surface">
        <Search className="h-5 w-5 shrink-0 text-primary-ink" aria-hidden />
        <input id={id} name="q" placeholder={short ? t.placeholderShort : t.placeholder} autoComplete="off" className="min-h-11 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted" />
        <button type="submit" className="m-1 min-h-9 shrink-0 rounded-full bg-primary-soft px-3 text-[0.95rem] font-semibold text-primary-ink hover:bg-primary hover:text-surface sm:px-5">{t.go}</button>
      </div>
    </form>
  );
}

function Hotline({ lang, className }: { lang: Lang; className?: string }) {
  const t = T[lang];
  return (
    <a
      href={EMERGENCY_TEL}
      aria-label={t.hotlineLabel}
      className={`min-h-11 shrink-0 items-center gap-2 rounded-btn border border-border bg-surface px-3 text-[0.95rem] transition-colors hover:border-emergency ${className ?? "flex"}`}
    >
      <Phone className="h-4 w-4 text-emergency" aria-hidden />
      <span className="whitespace-nowrap">
        <span className="hidden text-muted lg:inline">{t.hotline}</span><span className="font-bold text-text">{t.num}</span>
      </span>
    </a>
  );
}

export default function Header({ lang = "en" }: { lang?: Lang }) {
  const t = T[lang];
  return (
    <header className="relative z-50 border-b border-border bg-surface md:sticky md:top-0">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-btn focus:bg-primary focus:px-4 focus:py-2 focus:text-surface">
        {t.skip}
      </a>

      {/* Row 1 */}
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 md:h-16 md:gap-6">
        <Logo lang={lang} />
        <SearchForm lang={lang} id="header-q" className="hidden max-w-xl flex-1 lg:block" />
        <div className="flex items-center gap-2 md:gap-3">
          <LangSwitch lang={lang} />
          {/* Log In | Sign up — joined button pair (sm+) */}
          <div className="hidden overflow-hidden rounded-btn border border-border sm:flex">
            <Link href="/login" className="flex min-h-11 items-center whitespace-nowrap px-4 text-[0.95rem] font-semibold text-text hover:bg-background">{t.login}</Link>
            <Link href="/register" className="flex min-h-11 items-center whitespace-nowrap bg-primary px-4 text-[0.95rem] font-semibold text-surface hover:bg-primary-hover">{t.signup}</Link>
          </div>
          {/* Hotline — national emergency service 999 (on phones it sits next to the search box) */}
          <Hotline lang={lang} className="hidden sm:flex" />
          <MobileMenu lang={lang} />
        </div>
      </div>

      {/* Mobile search (+ hotline on phones, where row 1 holds the language toggle) */}
      <div className="flex items-center gap-2 px-4 pb-2 lg:hidden">
        <SearchForm lang={lang} id="header-q-m" short className="min-w-0 flex-1" />
        <Hotline lang={lang} className="flex sm:hidden" />
      </div>

      {/* Row 2: categories */}
      <CategoryNav lang={lang} />
    </header>
  );
}
