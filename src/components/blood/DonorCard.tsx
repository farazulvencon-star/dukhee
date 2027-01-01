import { BadgeCheck, MapPin } from "lucide-react";
import { AskButton } from "./BloodAsk";
import type { Donor } from "@/lib/donors";
import { daysUntilEligible } from "@/lib/blood";
import { districtLabel } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

const T = {
  en: {
    ready: "Can give now", wait: (n: string) => `Can give in ${n} day${n === "1" ? "" : "s"}`,
    last: "Last gave", today: "today", never: "never given before", ago: (n: string, u: string) => `${n} ${u} ago`, days: "days", months: "months",
    ask: "Request", verified: "Checked by Dukhee", sample: "Sample",
  },
  bn: {
    ready: "এখন দিতে পারবেন", wait: (n: string) => `${n} দিন পর পারবেন`,
    last: "শেষ দিয়েছেন", today: "আজ", never: "আগে দেননি", ago: (n: string, u: string) => `${n} ${u} আগে`, days: "দিন", months: "মাস",
    ask: "অনুরোধ", verified: "দূঃখি যাচাই করেছে", sample: "নমুনা",
  },
};

/*
 * সহজ রক্তদাতা কার্ড (এক সারি): বাঁয়ে গ্রুপ, মাঝে নাম · এলাকা · অবস্থা, ডানে "অনুরোধ"।
 * যিনি এখনো দিতে পারবেন না, তাঁর কার্ড হালকা আর বোতাম নেই। কোনো ফোন নম্বর নয় —
 * "অনুরোধ" চাপলে পপ-আপ ফর্ম খোলে, দূঃখি টিম রক্তদাতাকে ফোন করে।
 */
export default function DonorCard({ d, lang, sample, displayName, areaLabel }: { d: Donor; lang: Lang; sample?: boolean; displayName?: string; areaLabel?: string | null }) {
  const t = T[lang];
  const wait = daysUntilEligible(d.last_donated);
  const ready = wait === 0;
  const sinceDays = d.last_donated ? Math.max(0, Math.round((Date.now() - new Date(`${d.last_donated}T00:00:00Z`).getTime()) / 86_400_000)) : null;
  const since = sinceDays == null ? t.never : sinceDays === 0 ? t.today : sinceDays < 60 ? t.ago(num(lang, sinceDays), t.days) : t.ago(num(lang, Math.floor(sinceDays / 30)), t.months);
  const place = [areaLabel ?? d.area, districtLabel(d.district, lang)].filter(Boolean).join(", ");
  const name = displayName ?? d.name;

  return (
    <article className={cn("flex w-full min-w-0 items-center gap-3 rounded-card border border-border bg-surface px-3.5 py-3 transition hover:border-emergency/25", !ready && "bg-background/60")}>
      <span aria-label={d.blood_group} className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-full text-base font-semibold", ready ? "bg-emergency-soft text-emergency" : "bg-surface text-muted ring-1 ring-border")}>
        {d.blood_group}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="flex items-center gap-1.5 font-medium leading-tight">
          <span className="truncate">{name}</span>
          {d.verified && !sample && <BadgeCheck className="h-4 w-4 shrink-0 text-primary-ink" aria-label={t.verified} />}
          {sample && <span className="shrink-0 rounded-full bg-background px-1.5 text-xs font-medium text-muted">{t.sample}</span>}
        </h3>
        <p className="mt-0.5 flex items-center gap-1 text-sm text-muted"><MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden /><span className="truncate">{place}</span></p>
        <p className="mt-0.5 flex items-center gap-1.5 whitespace-nowrap text-sm" title={`${t.last}: ${since}`}>
          <span aria-hidden className={cn("h-2 w-2 shrink-0 rounded-full", ready ? "bg-primary" : "bg-muted")} />
          <span className={ready ? "text-primary-ink" : "text-muted"}>{ready ? t.ready : t.wait(num(lang, wait))}</span>
        </p>
      </div>
      {ready && (
        <AskButton
          donor={sample ? null : { id: d.id, name, group: d.blood_group, place }}
          group={d.blood_group}
          className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-emergency/40 px-4 text-[0.95rem] font-medium text-emergency transition hover:bg-emergency hover:text-surface"
        >
          {t.ask}
        </AskButton>
      )}
    </article>
  );
}
