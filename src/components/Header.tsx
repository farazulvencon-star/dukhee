import Link from "next/link";
import { Phone, Search, UserRound } from "lucide-react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import CategoryNav from "./CategoryNav";
import LangSwitch from "./LangSwitch";
import { EMERGENCY_TEL } from "@/lib/nav";
import type { Lang } from "@/lib/i18n";

const T = {
  en: { search: "Search doctors, hospitals or services", placeholder: "Search doctors or hospitals", placeholderShort: "Find a doctor", go: "Search", skip: "Skip to content", login: "Log In", signup: "Sign up", hotlineLabel: "Emergency hotline — call 999", hotline: "Emergency 24/7", num: "999" },
  bn: { search: "ডাক্তার, হাসপাতাল বা সেবা খুঁজুন", placeholder: "ডাক্তার বা হাসপাতাল খুঁজুন", placeholderShort: "ডাক্তার খুঁজুন", go: "খুঁজুন", skip: "মূল অংশে যান", login: "লগ ইন", signup: "সাইন আপ", hotlineLabel: "জরুরি হটলাইন — ৯৯৯-এ ফোন করুন", hotline: "জরুরি ২৪/৭", num: "৯৯৯" },
} satisfies Record<Lang, Record<string, string>>;

/*
 * কমপ্যাক্ট হেডার (ইউজার: আগেরটা বেশি লম্বা ছিল):
 * ডেস্কটপ (md+): ২ সারি — ১) লোগো (+ট্যাগলাইন xl) · সার্চ · ভাষা । Log In · Sign up · লাল হটলাইন পিল  ২) ক্যাটাগরি মেনু (+ "More"-এ বাকি লিংক)
 * মোবাইল: লোগো সারি · ছোট সার্চ সারি · আড়াআড়ি ক্যাটাগরি
 * ডেস্কটপে উপরে আটকে থাকে; মোবাইলে নিচের মেনু (BottomNav) থাকে বলে স্ক্রল হয়ে যায়।
 */
function SearchForm({ id, className, lang, short }: { id: string; className?: string; lang: Lang; short?: boolean }) {
  const t = T[lang];
  return (
    <form action="/doctors" method="get" role="search" className={className}>
      <label htmlFor={id} className="sr-only">{t.search}</label>
      <div className="group flex items-center gap-2 rounded-full border border-border bg-background pl-4 transition-[border-color,background-color,box-shadow] hover:border-primary/60 focus-within:border-primary focus-within:bg-surface focus-within:shadow-[0_0_0_4px_var(--color-primary-soft)]">
        <Search className="h-5 w-5 shrink-0 text-muted transition-colors group-focus-within:text-primary-ink" aria-hidden />
        <input id={id} name="q" placeholder={short ? t.placeholderShort : t.placeholder} autoComplete="off" className="min-h-11 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted" />
        <button type="submit" className="m-1 flex min-h-9 shrink-0 items-center rounded-full bg-primary-soft px-3 text-[0.95rem] font-semibold text-primary-ink transition-colors hover:bg-primary hover:text-surface sm:px-5">{t.go}</button>
      </div>
    </form>
  );
}

// জরুরি হটলাইন: হালকা লাল পিল, লাল গোল ফোন (ধীরে ঢেউ দেয়); বড় স্ক্রিনে দুই লাইন "Emergency 24/7 / 999"
function Hotline({ lang, className }: { lang: Lang; className?: string }) {
  const t = T[lang];
  return (
    <a
      href={EMERGENCY_TEL}
      aria-label={t.hotlineLabel}
      className={`group min-h-11 shrink-0 items-center gap-2 rounded-full bg-emergency-soft py-1 pl-1 pr-4 transition-colors hover:bg-emergency ${className ?? "flex"}`}
    >
      <span aria-hidden className="hdr-ring relative grid h-9 w-9 place-items-center rounded-full bg-emergency text-surface">
        <Phone className="h-4 w-4" />
      </span>
      <span className="flex flex-col whitespace-nowrap">
        <span className="hidden text-sm leading-tight text-emergency-hover group-hover:text-surface xl:block">{t.hotline}</span>
        <span className="text-[1.05rem] font-extrabold leading-tight text-emergency-hover group-hover:text-surface">{t.num}</span>
      </span>
    </a>
  );
}

export default function Header({ lang = "en" }: { lang?: Lang }) {
  const t = T[lang];
  return (
    <header className="hdr relative z-50 border-b border-border bg-surface md:sticky md:top-0">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-btn focus:bg-primary focus:px-4 focus:py-2 focus:text-surface">
        {t.skip}
      </a>

      {/* Row 1 */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:h-[4.5rem] md:gap-6">
        <Logo lang={lang} tagline />
        <SearchForm lang={lang} id="header-q" className="hidden max-w-xl flex-1 lg:block" />
        <div className="flex items-center gap-2 md:gap-3">
          <LangSwitch lang={lang} />
          {/* পাতলা দাগ — ভাষা আর অ্যাকাউন্ট আলাদা দেখায় */}
          <span aria-hidden className="hidden h-7 w-px bg-border sm:block" />
          {/* Log In (হালকা) · Sign up (একমাত্র সলিড বোতাম) */}
          <div className="hidden items-center gap-1 sm:flex">
            <Link href="/login" className="flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[0.95rem] font-semibold text-text transition-colors hover:bg-primary-soft hover:text-primary-ink">
              <UserRound className="h-[1.1rem] w-[1.1rem] text-primary-ink" aria-hidden />
              {t.login}
            </Link>
            <Link href="/register" className="flex min-h-11 items-center whitespace-nowrap rounded-full bg-primary px-5 text-[0.95rem] font-semibold text-surface shadow-soft transition-[background-color,transform] hover:-translate-y-px hover:bg-primary-hover">{t.signup}</Link>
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
