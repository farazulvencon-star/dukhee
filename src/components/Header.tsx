import Link from "next/link";
import { ChevronDown, MapPin, Phone, Search } from "lucide-react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import CategoryNav from "./CategoryNav";
import LangSwitch from "./LangSwitch";
import SearchToggle from "./SearchToggle";
import { EMERGENCY_TEL, topLinks } from "@/lib/nav";
import { divisions } from "@/lib/districts";
import type { Lang } from "@/lib/i18n";

const T = {
  en: { search: "Search doctors, hospitals or services", placeholder: "Search doctors or hospitals", placeholderShort: "Find a doctor", go: "Search", skip: "Skip to content", login: "Log In", signup: "Sign up", hotlineLabel: "Emergency hotline — call 999", hotline: "Hotline: ", num: "999", area: "Area", areaPick: "Select area", healthCard: "Health Card" },
  bn: { search: "ডাক্তার, হাসপাতাল বা সেবা খুঁজুন", placeholder: "ডাক্তার বা হাসপাতাল খুঁজুন", placeholderShort: "ডাক্তার খুঁজুন", go: "খুঁজুন", skip: "মূল অংশে যান", login: "লগ ইন", signup: "সাইন আপ", hotlineLabel: "জরুরি হটলাইন — ৯৯৯-এ ফোন করুন", hotline: "হটলাইন: ", num: "৯৯৯", area: "এলাকা", areaPick: "এলাকা বাছুন", healthCard: "হেলথ কার্ড" },
} satisfies Record<Lang, Record<string, string>>;

/*
 * হেডার (ইউজার: shukhee.com-এর মতো, ২০২৬-১২-১৯):
 * সারি ১ — লোগো · মাঝে লিংক (Become a Provider, Health Tips, Health Card পিল) · ভাষা · [Log In | Sign up] · Hotline: 999
 * সারি ২ — এলাকা (জেলা) বাছাই · চওড়া সার্চ বার (একই ফর্ম → /doctors?q=&district=)
 * সারি ৩ — ক্যাটাগরি মেনু
 * মোবাইল: লোগো · ভাষা · ☰ / সার্চ + ৯৯৯ / আড়াআড়ি ক্যাটাগরি। ডেস্কটপে উপরে আটকে থাকে।
 */
function SearchBox({ lang, id, short }: { lang: Lang; id: string; short?: boolean }) {
  const t = T[lang];
  return (
    <div className={`group flex min-w-0 flex-1 items-center gap-3 rounded-btn border border-border bg-surface ${short ? "pl-3" : "pl-4"} transition-[border-color,box-shadow] hover:border-primary/60 focus-within:border-primary focus-within:shadow-[0_0_0_4px_var(--color-primary-soft)]`}>
      <Search className={`h-5 w-5 shrink-0 text-primary-ink ${short ? "hidden" : ""}`} aria-hidden />
      <label htmlFor={id} className="sr-only">{t.search}</label>
      <input id={id} name="q" placeholder={short ? t.placeholderShort : t.placeholder} autoComplete="off" className="min-h-11 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted sm:min-h-12" />
      <button type="submit" className="m-1 flex min-h-10 shrink-0 items-center rounded-btn bg-primary-soft px-3 text-[0.95rem] font-semibold text-primary-ink transition-colors hover:bg-primary hover:text-surface sm:px-5">{t.go}</button>
    </div>
  );
}

function SearchRow({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 pb-3 pt-1 sm:py-3">
      {/* sm+: এলাকা + পুরো সার্চ (জেলাসহ পাঠায়) */}
      <form action="/doctors" method="get" role="search" className="hidden min-w-0 flex-1 items-center gap-6 sm:flex">
        <label className="relative hidden min-h-12 w-60 shrink-0 cursor-pointer items-center gap-2.5 rounded-btn pl-1 pr-8 hover:bg-background md:flex">
          <MapPin className="h-5 w-5 shrink-0 text-primary-ink" aria-hidden />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-sm leading-tight text-muted">{t.area}</span>
            <select name="district" defaultValue="" className="w-full cursor-pointer appearance-none truncate bg-transparent font-semibold leading-tight text-text outline-none">
              <option value="">{t.areaPick}</option>
              {Object.entries(divisions).map(([div, list]) => (
                <optgroup key={div} label={div}>
                  {list.map((d) => <option key={d} value={d}>{d}</option>)}
                </optgroup>
              ))}
            </select>
          </span>
          <ChevronDown className="pointer-events-none absolute right-2 h-5 w-5 text-muted" aria-hidden />
        </label>
        <SearchBox lang={lang} id="header-q" />
      </form>
      {/* ফোন: ছোট সার্চ + পাশে ৯৯৯ */}
      <form action="/doctors" method="get" role="search" className="flex min-w-0 flex-1 sm:hidden">
        <SearchBox lang={lang} id="header-q-m" short />
      </form>
      <Hotline lang={lang} className="flex sm:hidden" />
    </div>
  );
}

// shukhee-ধাঁচের হটলাইন বক্স: পাতলা বর্ডার, লাল ফোন আইকন, "Hotline: 999"
function Hotline({ lang, className }: { lang: Lang; className?: string }) {
  const t = T[lang];
  return (
    <a
      href={EMERGENCY_TEL}
      aria-label={t.hotlineLabel}
      className={`min-h-11 shrink-0 items-center gap-2 rounded-btn border border-border bg-surface px-3 text-[0.95rem] transition-colors hover:border-emergency hover:bg-emergency-soft ${className ?? "flex"}`}
    >
      <Phone className="h-5 w-5 fill-emergency text-emergency" aria-hidden />
      <span className="whitespace-nowrap">
        <span className="hidden text-text lg:inline">{t.hotline}</span><span className="font-bold text-text">{t.num}</span>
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

      {/* সারি ১ */}
      <div className="border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:gap-6">
          <Logo lang={lang} />

          {/* মাঝের লিংক — lg+ */}
          <nav aria-label={lang === "bn" ? "দ্রুত লিংক" : "Quick links"} className="hidden flex-1 justify-center lg:flex">
            <ul className="flex items-center gap-2 xl:gap-3">
              {topLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex h-11 items-center whitespace-nowrap rounded-btn border border-transparent px-4 text-[0.95rem] font-semibold leading-none text-text transition-colors hover:bg-background hover:text-primary-ink">{l.label[lang]}</Link>
                </li>
              ))}
              <li>
                <Link href="/health-card" className="flex h-11 items-center whitespace-nowrap rounded-btn border border-primary bg-primary-soft px-4 text-[0.95rem] font-semibold leading-none text-primary-ink transition-colors hover:bg-primary hover:text-surface">{t.healthCard}</Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <SearchToggle lang={lang} />
            <LangSwitch lang={lang} />
            {/* Log In | Sign up — জোড়া বোতাম (sm+) */}
            <div className="hidden overflow-hidden rounded-btn border border-border sm:flex">
              <Link href="/login" className="flex min-h-11 items-center whitespace-nowrap px-4 text-[0.95rem] font-semibold text-text hover:bg-background">{t.login}</Link>
              <Link href="/register" className="flex min-h-11 items-center whitespace-nowrap bg-primary px-4 text-[0.95rem] font-semibold text-surface hover:bg-primary-hover">{t.signup}</Link>
            </div>
            <Hotline lang={lang} className="hidden sm:flex" />
            <MobileMenu lang={lang} />
          </div>
        </div>
      </div>

      {/* সারি ২: এলাকা + সার্চ */}
      {/* স্ক্রল করলে (md+) এই সারি গুটিয়ে যায়, প্রথম সারিতে সার্চ আইকন আসে (SearchToggle) */}
      <div className="hdr-search">
        <div className="min-h-0 overflow-hidden">
          <SearchRow lang={lang} />
        </div>
      </div>

      {/* সারি ৩: ক্যাটাগরি */}
      <CategoryNav lang={lang} />
    </header>
  );
}
