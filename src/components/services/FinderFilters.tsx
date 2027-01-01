"use client";

import { useRouter } from "next/navigation";
import { divisions, districtBn, divisionBn } from "@/lib/districts";
import type { Lang } from "@/lib/i18n";

/*
 * সিরিয়াল পাতার ডাক্তার খোঁজ — জেলা, উপজেলা/এলাকা, বিভাগ। বদলালেই ঠিকানা (?fd=&fa=&fs=) বদলায়, সার্ভার নতুন তালিকা দেয়।
 * জেলা বদলালে উপজেলা খালি হয়। উপজেলা/বিভাগের তালিকা আসে যেখানে সত্যিই ডাক্তার আছে সেখান থেকে।
 */
type Opt = { value: string; label: string };
const T = {
  en: { district: "District", pickD: "Select district", area: "Upazila / area", allA: "All areas", spec: "Department", allS: "All departments", none: "No doctors added here yet" },
  bn: { district: "জেলা", pickD: "জেলা বাছুন", area: "উপজেলা / এলাকা", allA: "সব এলাকা", spec: "বিভাগ", allS: "সব বিভাগ", none: "এখানে এখনো ডাক্তার যোগ হয়নি" },
};
const sel = "mt-2 block min-h-12 w-full rounded-btn border border-border bg-surface px-4 text-base text-text outline-none transition focus:border-primary-ink focus:ring-2 focus:ring-primary/30 disabled:bg-background disabled:text-muted";

export default function FinderFilters({ lang, district, area, specialty, areas, specialties }: { lang: Lang; district: string; area: string; specialty: string; areas: Opt[]; specialties: Opt[] }) {
  const t = T[lang];
  const router = useRouter();
  const go = (next: { fd?: string; fa?: string; fs?: string }) => {
    const p = new URLSearchParams();
    const fd = next.fd ?? district;
    const fa = next.fd !== undefined ? "" : next.fa ?? area;
    const fs = next.fd !== undefined ? "" : next.fs ?? specialty;
    if (fd) p.set("fd", fd);
    if (fa) p.set("fa", fa);
    if (fs) p.set("fs", fs);
    router.push(`?${p.toString()}#find`, { scroll: false });
  };
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <label className="block">
        <span className="text-[0.95rem] font-medium">{t.district}</span>
        <select value={district} onChange={(e) => go({ fd: e.target.value })} className={sel}>
          <option value="">{t.pickD}</option>
          {Object.entries(divisions).map(([div, list]) => (
            <optgroup key={div} label={lang === "bn" ? divisionBn[div] : div}>
              {list.map((d) => <option key={d} value={d}>{lang === "bn" ? districtBn[d] ?? d : d}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="text-[0.95rem] font-medium">{t.area}</span>
        <select value={area} disabled={!district || areas.length === 0} onChange={(e) => go({ fa: e.target.value })} className={sel}>
          <option value="">{district && areas.length === 0 ? t.none : t.allA}</option>
          {areas.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="text-[0.95rem] font-medium">{t.spec}</span>
        <select value={specialty} disabled={!district || specialties.length === 0} onChange={(e) => go({ fs: e.target.value })} className={sel}>
          <option value="">{district && specialties.length === 0 ? t.none : t.allS}</option>
          {specialties.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </label>
    </div>
  );
}
