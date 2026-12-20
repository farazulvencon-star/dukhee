import Link from "next/link";
import { BadgeCheck, MapPin, Siren, Star, Stethoscope } from "lucide-react";
import { fmtRating } from "@/components/doctors/Stars";
import ServiceIcon from "./ServiceIcon";
import { serviceByKey, typeLabel, type HospitalCardData } from "@/lib/hospitals";
import { districtLabel } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export const HT = {
  en: { verified: "Verified by Dukhee", noRating: "New", contact: "Contact", emergency: "24h emergency", doctors: (n: string) => `${n} doctor${n === "1" ? "" : "s"}`, more: (n: string) => `+${n} more`, near: "Near you", sample: "Sample" },
  bn: { verified: "দূঃখি যাচাই করেছে", noRating: "নতুন", contact: "যোগাযোগ", emergency: "২৪ ঘণ্টা জরুরি", doctors: (n: string) => `${n} জন ডাক্তার`, more: (n: string) => `আরও ${n}টি`, near: "আপনার কাছে", sample: "নমুনা" },
};

export const hospitalName = (h: { name: string; name_bn: string | null }, lang: Lang) => (lang === "bn" && h.name_bn ? h.name_bn : h.name);

/*
 * সহজ হাসপাতাল কার্ড: ছবি, নাম, ধরন; রেটিং · ডাক্তার সংখ্যা; এলাকা; কয়েকটি সেবা; নিচে "যোগাযোগ" (দূঃখি টিমের মাধ্যমে)।
 * পুরো কার্ডে চাপলে প্রোফাইল। কোনো ফোন নম্বর নয়। sample = নমুনা কার্ড ("নমুনা" ব্যাজ, নমুনা প্রোফাইলে যায়)।
 */
export default function HospitalCard({ h, lang, near, sample, areaBn }: { h: HospitalCardData; lang: Lang; near?: string | null; sample?: boolean; areaBn?: string }) {
  const t = HT[lang];
  const bn = lang === "bn";
  const href = sample ? `/hospitals/sample-${-h.id}` : `/hospitals/${h.id}`;
  const place = [bn && areaBn ? areaBn : h.area, districtLabel(h.district, lang)].filter(Boolean).join(", ");
  const shown = h.services.filter((k) => k !== "emergency").slice(0, 3);
  const extra = h.services.filter((k) => k !== "emergency").length - shown.length;

  return (
    <article className="group relative flex w-full min-w-0 flex-col rounded-card border border-border bg-surface p-4 transition hover:border-primary hover:shadow-lift">
      {sample && <span className="absolute right-3 top-3 rounded-full bg-background px-2 py-0.5 text-xs font-semibold text-muted">{t.sample}</span>}

      <div className="flex gap-3.5">
        {h.photo
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={h.photo} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-2xl bg-background object-cover" />
          : <span aria-hidden className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-primary-soft font-heading text-lg font-extrabold text-primary-ink">{h.name[0]}</span>}
        <div className={cn("min-w-0 flex-1", sample && "pr-12")}>
          <h3 className="flex items-center gap-1 font-heading text-[1.05rem] font-semibold leading-tight">
            <Link href={href} className="truncate after:absolute after:inset-0 after:rounded-card group-hover:text-primary-ink">{hospitalName(h, lang)}</Link>
            {h.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-primary-ink" aria-label={t.verified} />}
          </h3>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="font-medium text-primary-ink">{typeLabel(h.type, lang)}</span>
            {h.emergency_24h && <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary-ink"><Siren className="h-3.5 w-3.5" aria-hidden />{t.emergency}</span>}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-muted">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden /><span className="min-w-0 truncate">{place}</span>
            {near && near === h.district && <span className="shrink-0 rounded-full bg-primary-soft px-2 text-xs font-semibold text-primary-ink">{t.near}</span>}
          </p>
        </div>
      </div>

      {shown.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {shown.map((k) => (
            <li key={k} className="inline-flex items-center gap-1 rounded-full bg-background px-2.5 py-1 text-sm">
              <ServiceIcon name={k} className="h-3.5 w-3.5 text-primary-ink" />{bn ? serviceByKey(k)?.bn : serviceByKey(k)?.en}
            </li>
          ))}
          {extra > 0 && <li className="rounded-full px-1.5 py-1 text-sm text-muted">{t.more(num(lang, extra))}</li>}
        </ul>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <p className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[0.95rem] text-muted">
          {h.reviews > 0 && h.rating != null ? (
            <span className="inline-flex items-center gap-1 font-medium text-text"><Star className="h-4 w-4 fill-current text-rating" aria-hidden />{fmtRating(lang, h.rating)} <span className="font-normal text-muted">({num(lang, h.reviews)})</span></span>
          ) : <span>{t.noRating}</span>}
          {h.doctors > 0 && <><span aria-hidden>·</span><span className="inline-flex items-center gap-1"><Stethoscope className="h-4 w-4" aria-hidden />{t.doctors(num(lang, h.doctors))}</span></>}
        </p>
        <Link href={`${href}#contact`} className="relative z-10 inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-[0.95rem] font-medium text-surface transition hover:bg-primary-hover">{t.contact}</Link>
      </div>
    </article>
  );
}
