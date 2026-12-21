"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { divisions, districtBn, divisionBn, LOCATION_COOKIE } from "@/lib/districts";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: { loc: "Your area", all: "All Bangladesh", gender: "Doctor", any: "Any doctor", female: "Female doctor", male: "Male doctor", sort: "Sort", best: "Best match", rating: "Top rated", exp: "Most experienced", fee: "Lowest fee" },
  bn: { loc: "আপনার এলাকা", all: "সারা বাংলাদেশ", gender: "ডাক্তার", any: "যেকোনো ডাক্তার", female: "মহিলা ডাক্তার", male: "পুরুষ ডাক্তার", sort: "সাজান", best: "মানানসই আগে", rating: "রেটিং বেশি", exp: "অভিজ্ঞতা বেশি", fee: "ফি কম" },
};

export type FilterState = { q: string; district: string; specialty?: string; gender?: string; type?: string; emergency?: string; group?: string; avail?: string; sort: string };

function usePush(state: FilterState, path = "/doctors") {
  const router = useRouter();
  const [pending, start] = useTransition();
  const push = (patch: Partial<FilterState>) => {
    const next = { ...state, ...patch };
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(next)) if (v && !(k === "sort" && v === "best")) sp.set(k, v);
    start(() => router.push(`${path}${sp.size ? `?${sp}` : ""}`, { scroll: false }));
  };
  return { push, pending };
}

const selectCls = "min-h-11 w-full cursor-pointer appearance-none rounded-btn border border-border bg-surface py-2 pr-9 text-[0.95rem] font-medium text-text outline-none transition hover:border-primary focus:border-primary";

/* এলাকা বাছাই — কুকিতে মনে রাখে, পরের বার এলে নিজে থেকেই সেই এলাকার ডাক্তার */
export function LocationPicker({ lang, state, path }: { lang: Lang; state: FilterState; path?: string }) {
  const t = T[lang];
  const { push, pending } = usePush(state, path);
  const setLocation = (d: string) => {
    document.cookie = d === "all"
      ? `${LOCATION_COOKIE}=; path=/; max-age=0; samesite=lax`
      : `${LOCATION_COOKIE}=${encodeURIComponent(d)}; path=/; max-age=31536000; samesite=lax`;
    push({ district: d });
  };
  return (
    <label className={cn("relative block", pending && "opacity-70")}>
      <span className="sr-only">{t.loc}</span>
      <MapPin className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-primary-ink" aria-hidden />
      <select value={state.district || "all"} onChange={(e) => setLocation(e.target.value)} className={cn(selectCls, "min-h-14 rounded-card pl-10 shadow-soft")}>
        <option value="all">{t.all}</option>
        {Object.entries(divisions).map(([div, list]) => (
          <optgroup key={div} label={lang === "bn" ? divisionBn[div] : div}>
            {list.map((d) => <option key={d} value={d}>{lang === "bn" ? districtBn[d] ?? d : d}</option>)}
          </optgroup>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
    </label>
  );
}

/* ফলাফলের পাশে ছোট দুটি বাছাই: মহিলা/পুরুষ ডাক্তার, সাজানো */
// hospital = হাসপাতালের পাতা: লিঙ্গ নেই, সাজানো শুধু "মানানসই" ও "রেটিং"
export function ResultControls({ lang, state, hospital }: { lang: Lang; state: FilterState; hospital?: boolean }) {
  const t = T[lang];
  const { push, pending } = usePush(state, hospital ? "/hospitals" : "/doctors");
  return (
    <div className={cn("flex gap-2", pending && "opacity-70")}>
      {!hospital && <label className="relative block">
        <span className="sr-only">{t.gender}</span>
        <select value={state.gender ?? ""} onChange={(e) => push({ gender: e.target.value })} className={cn(selectCls, "pl-3")}>
          <option value="">{t.any}</option>
          <option value="female">{t.female}</option>
          <option value="male">{t.male}</option>
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
      </label>}
      <label className="relative block">
        <span className="sr-only">{t.sort}</span>
        <select value={state.sort || "best"} onChange={(e) => push({ sort: e.target.value })} className={cn(selectCls, "pl-3")}>
          <option value="best">{t.best}</option>
          <option value="rating">{t.rating}</option>
          {!hospital && <option value="experience">{t.exp}</option>}
          {!hospital && <option value="fee">{t.fee}</option>}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
      </label>
    </div>
  );
}
