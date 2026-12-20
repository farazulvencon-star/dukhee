import Link from "next/link";
import { BadgeCheck, MapPin, Star } from "lucide-react";
import DoctorAvatar from "./DoctorAvatar";
import { fmtRating } from "./Stars";
import type { DoctorCardData } from "@/lib/doctors";
import { specialtyByName, specialtyLabel } from "@/lib/specialties";
import { districtLabel } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export const DT = {
  en: { verified: "BMDC verified", years: (n: string) => `${n} yrs experience`, fee: "Fee", feeAsk: "Ask us", noRating: "New", book: "Get appointment", near: "Near you", sample: "Sample" },
  bn: { verified: "BMDC যাচাই করা", years: (n: string) => `${n} বছরের অভিজ্ঞতা`, fee: "ফি", feeAsk: "জেনে নিন", noRating: "নতুন", book: "সিরিয়াল নিন", near: "আপনার কাছে", sample: "নমুনা" },
};

export const doctorName = (d: { name: string; name_bn: string | null }, lang: Lang) => (lang === "bn" && d.name_bn ? d.name_bn : d.name);
export const taka = (lang: Lang, n: number) => `৳${num(lang, n.toLocaleString("en-US"))}`;

/** নমুনা কার্ডের বাংলা লেখা (আসল ডাক্তারে লাগে না) */
export type SampleExtras = { designation_bn: string; hospital_bn: string; area_bn: string };

/*
 * সহজ ডাক্তার কার্ড: ছবি, নাম, বিভাগ, ডিগ্রি; এক লাইনে রেটিং · অভিজ্ঞতা; এলাকা; নিচে ফি আর "সিরিয়াল নিন"।
 * পুরো কার্ডে চাপলে প্রোফাইল। কোনো ফোন নম্বর নয়। sample = নমুনা কার্ড: "নমুনা" ব্যাজ, কোনো লিংক নেই।
 */
export default function DoctorCard({ d, lang, near, sample }: { d: DoctorCardData; lang: Lang; near?: string | null; sample?: SampleExtras }) {
  const t = DT[lang];
  const bn = lang === "bn";
  const sp = specialtyByName(d.specialty);
  const href = `/doctors/${d.id}`;
  const hospital = sample && bn ? sample.hospital_bn : d.hospital;
  const area = sample && bn ? sample.area_bn : d.area;
  const place = [area, districtLabel(d.district, lang)].filter(Boolean).join(", ");
  const name = doctorName(d, lang);

  return (
    <article className={cn("group relative flex w-full min-w-0 flex-col rounded-card border border-border bg-surface p-4 transition", !sample && "hover:border-primary hover:shadow-lift")}>
      {sample && <span className="absolute right-3 top-3 rounded-full bg-background px-2 py-0.5 text-xs font-semibold text-muted">{t.sample}</span>}

      <div className="flex gap-3.5">
        <DoctorAvatar name={d.name} photo={d.photo} size="sm" />
        <div className={cn("min-w-0 flex-1", sample && "pr-12")}>
          <h3 className="flex items-center gap-1 font-heading text-[1.05rem] font-bold leading-tight">
            {sample ? <span className="truncate">{name}</span> : <Link href={href} className="truncate after:absolute after:inset-0 after:rounded-card group-hover:text-primary-ink">{name}</Link>}
            {d.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-primary-ink" aria-label={t.verified} />}
          </h3>
          <p className="mt-0.5 font-semibold text-primary-ink">{sp ? (bn ? sp.title.bn : sp.title.en) : specialtyLabel(d.specialty, lang)}</p>
          {d.degrees && <p className="mt-0.5 truncate text-sm text-muted">{d.degrees}</p>}
        </div>
      </div>

      <div className="mb-auto mt-3 space-y-1 text-[0.95rem] text-muted">
        <p className="flex flex-wrap items-center gap-x-2">
          {d.reviews > 0 && d.rating != null ? (
            <span className="inline-flex items-center gap-1 font-semibold text-text"><Star className="h-4 w-4 fill-current text-rating" aria-hidden />{fmtRating(lang, d.rating)} <span className="font-normal text-muted">({num(lang, d.reviews)})</span></span>
          ) : <span>{t.noRating}</span>}
          {d.experience_years ? <><span aria-hidden>·</span><span>{t.years(num(lang, d.experience_years))}</span></> : null}
        </p>
        <p className="flex items-center gap-1.5">
          <MapPin className="h-4 w-4 shrink-0" aria-hidden />
          <span className="min-w-0 truncate">{[hospital, place].filter(Boolean).join(" · ")}</span>
          {near && near === d.district && <span className="shrink-0 rounded-full bg-primary-soft px-2 text-xs font-semibold text-primary-ink">{t.near}</span>}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted">{t.fee} <span className="font-heading text-base font-bold text-text">{d.fee != null ? taka(lang, d.fee) : t.feeAsk}</span></p>
        {sample ? (
          <span className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-[0.95rem] font-semibold text-surface">{t.book}</span>
        ) : (
          <Link href={`${href}#contact`} className="relative z-10 inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-[0.95rem] font-semibold text-surface transition hover:bg-primary-hover">{t.book}</Link>
        )}
      </div>
    </article>
  );
}
