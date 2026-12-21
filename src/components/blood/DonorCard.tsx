import Link from "next/link";
import { BadgeCheck, CalendarClock, CircleCheck, MapPin } from "lucide-react";
import type { Donor } from "@/lib/donors";
import { daysUntilEligible } from "@/lib/blood";
import { districtLabel } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

const T = {
  en: {
    ready: "Can give blood now", wait: (n: string) => `Can give again in ${n} day${n === "1" ? "" : "s"}`,
    last: "Last gave", today: "today", never: "Has not given before", ago: (n: string, u: string) => `${n} ${u} ago`, days: "days", months: "months",
    ask: "Ask through Dukhee", verified: "Checked by Dukhee", sample: "Sample", male: "Male", female: "Female",
  },
  bn: {
    ready: "এখন রক্ত দিতে পারবেন", wait: (n: string) => `আর ${n} দিন পর দিতে পারবেন`,
    last: "শেষ দিয়েছেন", today: "আজ", never: "আগে রক্ত দেননি", ago: (n: string, u: string) => `${n} ${u} আগে`, days: "দিন", months: "মাস",
    ask: "দূঃখির মাধ্যমে অনুরোধ", verified: "দূঃখি যাচাই করেছে", sample: "নমুনা", male: "পুরুষ", female: "মহিলা",
  },
};

/*
 * রক্তদাতার কার্ড: বড় করে গ্রুপ, ছোট নাম, এলাকা, এখন দিতে পারবেন কিনা (শেষ দানের ৯০ দিন পর)।
 * কোনো ফোন নম্বর নয় — "দূঃখির মাধ্যমে অনুরোধ" চাপলে নিচের ফর্মে এই রক্তদাতা বেছে নেওয়া থাকে।
 * sample = নমুনা কার্ড: বোতাম নেই।
 */
export default function DonorCard({ d, lang, sample, displayName, areaLabel, keep }: { d: Donor; lang: Lang; sample?: boolean; displayName?: string; areaLabel?: string | null; keep: string }) {
  const t = T[lang];
  const wait = daysUntilEligible(d.last_donated);
  const sinceDays = d.last_donated ? Math.max(0, Math.round((Date.now() - new Date(`${d.last_donated}T00:00:00Z`).getTime()) / 86_400_000)) : null;
  const since = sinceDays == null ? t.never : sinceDays === 0 ? t.today : sinceDays < 60 ? t.ago(num(lang, sinceDays), t.days) : t.ago(num(lang, Math.floor(sinceDays / 30)), t.months);
  const place = [areaLabel ?? d.area, districtLabel(d.district, lang)].filter(Boolean).join(", ");

  return (
    <article className="relative flex w-full min-w-0 flex-col rounded-card border border-border bg-surface p-4">
      {sample && <span className="absolute right-3 top-3 rounded-full bg-background px-2 py-0.5 text-xs font-semibold text-muted">{t.sample}</span>}
      <div className="flex gap-3.5">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-emergency-soft font-heading text-2xl font-bold text-emergency" aria-label={d.blood_group}>{d.blood_group}</span>
        <div className={cn("min-w-0 flex-1", sample && "pr-12")}>
          <h3 className="flex items-center gap-1 font-heading text-[1.05rem] font-semibold leading-tight">
            <span className="truncate">{displayName ?? d.name}</span>
            {d.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-primary-ink" aria-label={t.verified} />}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden /><span className="truncate">{place}</span></p>
          <p className="mt-0.5 text-sm text-muted">{t.last}: {since}{d.gender ? ` · ${t[d.gender]}` : ""}</p>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
        {wait === 0
          ? <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary-ink"><CircleCheck className="h-4 w-4" aria-hidden /> {t.ready}</span>
          : <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1 text-sm font-medium text-muted"><CalendarClock className="h-4 w-4" aria-hidden /> {t.wait(num(lang, wait))}</span>}
        {!sample && wait === 0 && (
          <Link href={`/blood?${keep}${keep ? "&" : ""}donor=${d.id}#request`} className="inline-flex min-h-11 items-center rounded-full bg-emergency px-4 text-[0.95rem] font-medium text-surface transition hover:bg-emergency-hover">{t.ask}</Link>
        )}
      </div>
    </article>
  );
}
