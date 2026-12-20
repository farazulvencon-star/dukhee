"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { ChevronDown, MapPin, SlidersHorizontal, X } from "lucide-react";
import { divisions, districtBn, divisionBn, LOCATION_COOKIE } from "@/lib/districts";
import { specialties } from "@/lib/specialties";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: { loc: "Your location", all: "All of Bangladesh", sp: "Specialty", anySp: "All specialties", gender: "Doctor", any: "Any", female: "Female", male: "Male", sort: "Sort by", best: "Best match", rating: "Top rated", exp: "Most experienced", fee: "Lowest fee", clear: "Clear filters", filters: "Filters" },
  bn: { loc: "আপনার এলাকা", all: "সারা বাংলাদেশ", sp: "বিভাগ", anySp: "সব বিভাগ", gender: "ডাক্তার", any: "যেকোনো", female: "মহিলা", male: "পুরুষ", sort: "সাজান", best: "মানানসই আগে", rating: "রেটিং বেশি", exp: "অভিজ্ঞতা বেশি", fee: "ফি কম", clear: "ফিল্টার মুছুন", filters: "ফিল্টার" },
};

export type FilterState = { q: string; district: string; specialty: string; gender: string; sort: string };

/*
 * এলাকা (কুকিতে মনে রাখে — পরের বার এলে নিজে থেকেই সেই এলাকার ডাক্তার), বিভাগ, মহিলা/পুরুষ ডাক্তার, সাজানো।
 * সব বদল URL-এ যায়, তাই লিংক শেয়ার করা যায়।
 */
export default function DoctorFilters({ lang, state }: { lang: Lang; state: FilterState }) {
  const t = T[lang];
  const router = useRouter();
  const [pending, start] = useTransition();

  const push = (patch: Partial<FilterState>) => {
    const next = { ...state, ...patch };
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(next)) if (v && !(k === "sort" && v === "best")) sp.set(k, v);
    start(() => router.push(`/doctors${sp.size ? `?${sp}` : ""}`, { scroll: false }));
  };

  const setLocation = (d: string) => {
    // "all" = no location; otherwise remember it for a year
    document.cookie = d === "all"
      ? `${LOCATION_COOKIE}=; path=/; max-age=0; samesite=lax`
      : `${LOCATION_COOKIE}=${encodeURIComponent(d)}; path=/; max-age=31536000; samesite=lax`;
    push({ district: d });
  };

  const hasFilters = Boolean(state.specialty || state.gender || (state.sort && state.sort !== "best"));
  const selectCls = "min-h-11 w-full cursor-pointer appearance-none rounded-btn border border-border bg-surface py-2 pl-3 pr-9 text-[0.95rem] font-semibold text-text outline-none transition hover:border-primary focus:border-primary";

  return (
    <div className={cn("rounded-card border border-border bg-surface p-3 shadow-soft transition-opacity sm:p-4", pending && "opacity-70")}>
      <div className="grid grid-cols-2 gap-x-2 gap-y-3 sm:gap-3 lg:grid-cols-[1.2fr_1.2fr_auto_1fr]">
        {/* Location */}
        <label className="col-span-2 block sm:col-span-1">
          <span className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-muted"><MapPin className="h-4 w-4 text-primary-ink" aria-hidden /> {t.loc}</span>
          <span className="relative block">
            <select value={state.district || "all"} onChange={(e) => setLocation(e.target.value)} className={selectCls}>
              <option value="all">{t.all}</option>
              {Object.entries(divisions).map(([div, list]) => (
                <optgroup key={div} label={lang === "bn" ? divisionBn[div] : div}>
                  {list.map((d) => <option key={d} value={d}>{lang === "bn" ? districtBn[d] ?? d : d}</option>)}
                </optgroup>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          </span>
        </label>

        {/* Specialty */}
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-muted"><SlidersHorizontal className="h-4 w-4 text-primary-ink" aria-hidden /> {t.sp}</span>
          <span className="relative block">
            <select value={state.specialty} onChange={(e) => push({ specialty: e.target.value })} className={selectCls}>
              <option value="">{t.anySp}</option>
              {specialties.map((s) => <option key={s.name} value={s.name}>{lang === "bn" ? s.bn[0] : s.name}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          </span>
        </label>

        {/* Gender */}
        <div className="order-last col-span-2 sm:col-span-1 lg:order-none">
          <span className="mb-1 block text-sm font-semibold text-muted">{t.gender}</span>
          <div role="group" aria-label={t.gender} className="grid grid-cols-3 rounded-btn border border-border bg-background p-1">
            {([["", t.any], ["female", t.female], ["male", t.male]] as const).map(([v, label]) => (
              <button
                key={v || "any"}
                type="button"
                aria-pressed={state.gender === v}
                onClick={() => push({ gender: v })}
                className={cn("min-h-9 whitespace-nowrap rounded-[6px] px-3 text-[0.95rem] font-semibold transition", state.gender === v ? "bg-surface text-primary-ink shadow-soft" : "text-muted hover:text-text")}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Sort */}
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-muted">{t.sort}</span>
          <span className="relative block">
            <select value={state.sort || "best"} onChange={(e) => push({ sort: e.target.value })} className={selectCls}>
              <option value="best">{t.best}</option>
              <option value="rating">{t.rating}</option>
              <option value="experience">{t.exp}</option>
              <option value="fee">{t.fee}</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          </span>
        </label>
      </div>
      {hasFilters && (
        <button type="button" onClick={() => push({ specialty: "", gender: "", sort: "best" })} className="mt-3 inline-flex min-h-9 items-center gap-1 rounded-full px-3 text-sm font-semibold text-primary-ink hover:bg-primary-soft">
          <X className="h-4 w-4" aria-hidden /> {t.clear}
        </button>
      )}
    </div>
  );
}
