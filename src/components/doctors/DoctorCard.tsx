import Link from "next/link";
import { ArrowRight, BadgeCheck, Briefcase, Building2, MapPin } from "lucide-react";
import DoctorAvatar from "./DoctorAvatar";
import Stars from "./Stars";
import type { DoctorCardData } from "@/lib/doctors";
import { specialtyByName, specialtyLabel } from "@/lib/specialties";
import { districtLabel } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";

export const DT = {
  en: { verified: "BMDC verified", years: (n: string) => `${n} years experience`, fee: "Fee", feeAsk: "Ask our team", view: "View profile", book: "Get appointment", near: "Near you" },
  bn: { verified: "BMDC যাচাই করা", years: (n: string) => `${n} বছরের অভিজ্ঞতা`, fee: "ফি", feeAsk: "টিমের কাছে জানুন", view: "প্রোফাইল দেখুন", book: "সিরিয়াল নিন", near: "আপনার কাছে" },
};

export const doctorName = (d: { name: string; name_bn: string | null }, lang: Lang) => (lang === "bn" && d.name_bn ? d.name_bn : d.name);
export const taka = (lang: Lang, n: number) => `৳${num(lang, n.toLocaleString("en-US"))}`;

// ডাক্তারের কার্ড (তালিকায়): যোগ্যতা, অভিজ্ঞতা, চেম্বার, এলাকা, ফি, রেটিং — কোনো ফোন নম্বর নয়
export default function DoctorCard({ d, lang, near }: { d: DoctorCardData; lang: Lang; near?: string | null }) {
  const t = DT[lang];
  const sp = specialtyByName(d.specialty);
  const href = `/doctors/${d.id}`;
  const place = [d.area, districtLabel(d.district, lang)].filter(Boolean).join(", ");
  return (
    <article className="group relative flex w-full flex-col rounded-card border border-border bg-surface p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-primary hover:shadow-lift sm:p-5">
      <div className="flex gap-4">
        <DoctorAvatar name={d.name} photo={d.photo} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="font-heading text-lg font-bold leading-tight">
              <Link href={href} className="after:absolute after:inset-0 after:rounded-card hover:text-primary-ink">{doctorName(d, lang)}</Link>
            </h3>
            {d.verified && (
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-ink" title={t.verified}>
                <BadgeCheck className="h-4 w-4" aria-hidden /> <span className="sr-only sm:not-sr-only">{t.verified}</span>
              </span>
            )}
          </div>
          <p className="mt-0.5 font-semibold text-primary-ink">{sp ? (lang === "bn" ? sp.title.bn : sp.title.en) : specialtyLabel(d.specialty, lang)}</p>
          {d.degrees && <p className="mt-0.5 line-clamp-2 text-sm text-muted">{d.degrees}</p>}
          <div className="mt-2">
            <Stars value={d.rating} count={d.reviews} lang={lang} />
          </div>
        </div>
      </div>

      <ul className="mb-auto mt-4 grid gap-1.5 text-[0.95rem] text-text">
        {(d.designation || d.hospital) && (
          <li className="flex items-start gap-2">
            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
            <span className="line-clamp-2">{[d.designation, d.hospital].filter(Boolean).join(", ")}</span>
          </li>
        )}
        <li className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
          <span>
            {place}
            {near && near === d.district && <span className="ml-2 rounded-full bg-primary-soft px-2 py-0.5 text-sm font-semibold text-primary-ink">{t.near}</span>}
          </span>
        </li>
        {d.experience_years != null && d.experience_years > 0 && (
          <li className="flex items-start gap-2">
            <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
            <span>{t.years(num(lang, d.experience_years))}</span>
          </li>
        )}
      </ul>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
        <p className="text-sm text-muted">
          {t.fee}: <span className="font-heading text-base font-bold text-text">{d.fee != null ? taka(lang, d.fee) : t.feeAsk}</span>
        </p>
        <span className="relative inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary-soft px-4 text-[0.95rem] font-semibold text-primary-ink transition group-hover:bg-primary group-hover:text-surface">
          {t.book} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </article>
  );
}
