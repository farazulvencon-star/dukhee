import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, MapPin, Star } from "lucide-react";
import DoctorAvatar from "./DoctorAvatar";
import { fmtRating } from "./Stars";
import type { DoctorCardData } from "@/lib/doctors";
import { specialtyByName, specialtyLabel } from "@/lib/specialties";
import { districtLabel } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export const DT = {
  en: {
    verified: "BMDC verified", years: (n: string) => `${n} yrs`, exp: "Experience", fee: "Fee", feeAsk: "Ask us", rating: "Rating", noRating: "New",
    reviews: (n: string) => `${n} patient reviews`, view: "View profile", book: "Get appointment", near: "Near you", sample: "Sample",
  },
  bn: {
    verified: "BMDC যাচাই করা", years: (n: string) => `${n} বছর`, exp: "অভিজ্ঞতা", fee: "ফি", feeAsk: "জেনে নিন", rating: "রেটিং", noRating: "নতুন",
    reviews: (n: string) => `রোগীদের ${n}টি রিভিউ`, view: "প্রোফাইল দেখুন", book: "সিরিয়াল নিন", near: "আপনার কাছে", sample: "নমুনা",
  },
};

export const doctorName = (d: { name: string; name_bn: string | null }, lang: Lang) => (lang === "bn" && d.name_bn ? d.name_bn : d.name);
export const taka = (lang: Lang, n: number) => `৳${num(lang, n.toLocaleString("en-US"))}`;

/** নমুনা কার্ডের বাংলা লেখা (আসল ডাক্তারে লাগে না) */
export type SampleExtras = { designation_bn: string; hospital_bn: string; area_bn: string };

/*
 * ডাক্তারের কার্ড: ছবি, নাম, বিভাগ, ডিগ্রি; তিন ঘরে রেটিং · অভিজ্ঞতা · ফি; হাসপাতাল ও এলাকা;
 * নিচে "প্রোফাইল দেখুন" আর "সিরিয়াল নিন"। কোনো ফোন নম্বর নয়।
 * sample = নমুনা কার্ড: "নমুনা" ব্যাজ, কোনো লিংক নেই।
 */
export default function DoctorCard({ d, lang, near, sample }: { d: DoctorCardData; lang: Lang; near?: string | null; sample?: SampleExtras }) {
  const t = DT[lang];
  const bn = lang === "bn";
  const sp = specialtyByName(d.specialty);
  const href = `/doctors/${d.id}`;
  const designation = sample && bn ? sample.designation_bn : d.designation;
  const hospital = sample && bn ? sample.hospital_bn : d.hospital;
  const area = sample && bn ? sample.area_bn : d.area;
  const place = [area, districtLabel(d.district, lang)].filter(Boolean).join(", ");
  const name = doctorName(d, lang);

  return (
    <article className={cn("group relative flex w-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-soft transition", !sample && "hover:-translate-y-0.5 hover:border-primary hover:shadow-lift")}>
      {sample && (
        <span className="absolute right-3 top-3 z-10 rounded-full border border-dashed border-muted bg-background px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-muted">{t.sample}</span>
      )}

      <div className="flex gap-4 p-4 pb-0 sm:p-5 sm:pb-0">
        <div className="relative shrink-0">
          <DoctorAvatar name={d.name} photo={d.photo} />
          {d.verified && (
            <span className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full border-2 border-surface bg-primary text-surface" title={t.verified}>
              <BadgeCheck className="h-4 w-4" aria-hidden />
              <span className="sr-only">{t.verified}</span>
            </span>
          )}
        </div>
        <div className={cn("min-w-0 flex-1", sample && "pr-14")}>
          <h3 className="font-heading text-lg font-bold leading-tight">
            {sample ? name : <Link href={href} className="after:absolute after:inset-0 after:rounded-card group-hover:text-primary-ink">{name}</Link>}
          </h3>
          <p className="mt-1.5 inline-flex rounded-full bg-primary-soft px-2.5 py-0.5 text-sm font-semibold text-primary-ink">
            {sp ? (bn ? sp.title.bn : sp.title.en) : specialtyLabel(d.specialty, lang)}
          </p>
          {d.degrees && <p className="mt-1.5 line-clamp-2 text-sm text-muted">{d.degrees}</p>}
        </div>
      </div>

      {/* rating · experience · fee */}
      <dl className="mx-4 mt-4 grid grid-cols-3 divide-x divide-border rounded-btn bg-background text-center sm:mx-5">
        <div className="px-1 py-2.5">
          <dt className="text-xs font-medium text-muted">{t.rating}</dt>
          <dd className="mt-0.5 flex items-center justify-center gap-1 font-heading font-bold">
            {d.reviews > 0 && d.rating != null ? (
              <><Star className="h-4 w-4 fill-current text-rating" aria-hidden />{fmtRating(lang, d.rating)}</>
            ) : t.noRating}
          </dd>
        </div>
        <div className="px-1 py-2.5">
          <dt className="text-xs font-medium text-muted">{t.exp}</dt>
          <dd className="mt-0.5 font-heading font-bold">{d.experience_years ? t.years(num(lang, d.experience_years)) : "—"}</dd>
        </div>
        <div className="px-1 py-2.5">
          <dt className="text-xs font-medium text-muted">{t.fee}</dt>
          <dd className="mt-0.5 font-heading font-bold">{d.fee != null ? taka(lang, d.fee) : t.feeAsk}</dd>
        </div>
      </dl>

      <ul className="mb-auto grid gap-1.5 px-4 pt-3 text-[0.95rem] sm:px-5">
        {(designation || hospital) && (
          <li className="flex items-start gap-2">
            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
            <span className="line-clamp-2">{[designation, hospital].filter(Boolean).join(", ")}</span>
          </li>
        )}
        <li className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <MapPin className="h-4 w-4 shrink-0 text-muted" aria-hidden />
          <span>{place}</span>
          {near && near === d.district && <span className="rounded-full bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary-ink">{t.near}</span>}
        </li>
        {d.reviews > 0 && <li className="pl-6 text-sm text-muted">{t.reviews(num(lang, d.reviews))}</li>}
      </ul>

      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border p-4 sm:px-5">
        <span className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-3 text-[0.95rem] font-semibold text-text transition group-hover:border-primary">
          {t.view}
        </span>
        {sample ? (
          <span className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-primary px-3 text-[0.95rem] font-semibold text-surface">
            {t.book}
          </span>
        ) : (
          <Link href={`${href}#contact`} className="relative z-10 inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-3 text-[0.95rem] font-semibold text-surface transition hover:bg-primary-hover">
            {t.book} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </div>
    </article>
  );
}
