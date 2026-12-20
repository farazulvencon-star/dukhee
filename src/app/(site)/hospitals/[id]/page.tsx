import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, BedDouble, Building2, CalendarClock, Info, Lock, MapPin, Siren } from "lucide-react";
import DoctorCard, { taka } from "@/components/doctors/DoctorCard";
import RequestForm from "@/components/doctors/RequestForm";
import ReviewsSection from "@/components/doctors/ReviewsSection";
import Stars from "@/components/doctors/Stars";
import HospitalCard, { hospitalName } from "@/components/hospitals/HospitalCard";
import ServiceIcon from "@/components/hospitals/ServiceIcon";
import { getLang } from "@/lib/lang";
import { getCurrentUser } from "@/lib/auth";
import { doctorsAtHospital, getHospitalReviews, type DoctorCardData, type Review } from "@/lib/doctors";
import { countPublishedHospitals, getHospital, serviceByKey, similarHospitals, typeLabel, type HospitalCardData, type HospitalFull } from "@/lib/hospitals";
import { districtLabel } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";
import { sampleHospitalBySlug, sampleHospitalFull, sampleHospitalReviews, sampleHospitals, type SampleHospital } from "@/content/sampleHospitals";
import { sampleDoctors } from "@/content/sampleDoctors";

const T = {
  en: {
    back: "All hospitals", verified: "Verified by Dukhee",
    type: "Type", beds: "Beds", bedsN: (n: string) => `${n} beds`, emergency: "Emergency", em24: "24 hours", emNo: "Not 24 hours", hours: "Open", hoursAsk: "Our team will tell you",
    about: "About", address: "Address", services: "Services", prices: "Approximate costs", pricesNote: "Costs can change. Our team will confirm the price before you go.", pricesSample: "Sample prices — not real.",
    doctors: "Doctors here", allDoctors: "See all doctors",
    reviewsN: (n: string) => `${n} review${n === "1" ? "" : "s"}`, noReviews: "No reviews yet",
    private: "Hospital phone numbers are not shown. Our team arranges tests, admission and serials.",
    similar: "Other places nearby", more: "More places", errTitle: "This profile could not load", errText: "Please try again in a little while.",
    sample: "Sample profile", sampleNote: "This page shows how a hospital’s profile will look. The hospital, prices, doctors and reviews are samples — not real.",
  },
  bn: {
    back: "সব হাসপাতাল", verified: "দূঃখি যাচাই করেছে",
    type: "ধরন", beds: "বেড", bedsN: (n: string) => `${n}টি বেড`, emergency: "জরুরি বিভাগ", em24: "২৪ ঘণ্টা খোলা", emNo: "২৪ ঘণ্টা নয়", hours: "খোলার সময়", hoursAsk: "টিম জানিয়ে দেবে",
    about: "পরিচিতি", address: "ঠিকানা", services: "যেসব সেবা পাওয়া যায়", prices: "আনুমানিক খরচ", pricesNote: "খরচ বদলাতে পারে। যাওয়ার আগে আমাদের টিম দাম নিশ্চিত করে জানাবে।", pricesSample: "নমুনা দাম — আসল নয়।",
    doctors: "এখানে যে ডাক্তাররা বসেন", allDoctors: "সব ডাক্তার দেখুন",
    reviewsN: (n: string) => `${n}টি রিভিউ`, noReviews: "এখনো রিভিউ নেই",
    private: "হাসপাতালের ফোন নম্বর দেখানো হয় না। টেস্ট, ভর্তি বা সিরিয়াল আমাদের টিম করে দেয়।",
    similar: "কাছাকাছি আরও", more: "আরও দেখুন", errTitle: "প্রোফাইলটি আনা গেল না", errText: "একটু পরে আবার চেষ্টা করুন।",
    sample: "নমুনা প্রোফাইল", sampleNote: "হাসপাতালের প্রোফাইল কেমন হবে তা দেখানোর জন্য এই পাতা। হাসপাতাল, দাম, ডাক্তার ও রিভিউ নমুনা — আসল নয়।",
  },
};

type Params = Promise<{ id: string }>;
type Loaded = { h: HospitalFull; sample: SampleHospital | null; reviews: Review[]; doctors: DoctorCardData[]; similar: HospitalCardData[] } | null | "error";

// /hospitals/12 = আসল; /hospitals/sample-3 = নমুনা (শুধু যতদিন একটিও আসল হাসপাতাল প্রকাশিত নেই)
async function load(slug: string, lang: Lang): Promise<Loaded> {
  const s = sampleHospitalBySlug(slug);
  if (s) {
    if ((await countPublishedHospitals()) !== 0) return null;
    const docs = s.doctors ? [...sampleDoctors].sort((a, b) => Number(b.district === s.district) - Number(a.district === s.district)).slice(0, 3) : [];
    return { h: sampleHospitalFull(s, lang), sample: s, reviews: sampleHospitalReviews(lang), doctors: docs, similar: sampleHospitals.filter((x) => x.id !== s.id).slice(0, 3) };
  }
  if (!/^\d+$/.test(slug)) return null;
  const h = await getHospital(Number(slug));
  if (!h || h === "error") return h;
  const [reviews, doctors, similar] = await Promise.all([getHospitalReviews(h.id), doctorsAtHospital(h.id), similarHospitals(h)]);
  return { h, sample: null, reviews, doctors, similar };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const lang = await getLang();
  const r = await load((await params).id, lang);
  if (!r || r === "error") return { title: lang === "bn" ? "হাসপাতাল" : "Hospital" };
  return {
    title: `${hospitalName(r.h, lang)} — ${typeLabel(r.h.type, lang)}`,
    description: [r.h.area, districtLabel(r.h.district, lang)].filter(Boolean).join(", "),
    robots: r.sample ? { index: false } : undefined,
  };
}

export default async function HospitalPage({ params }: { params: Params }) {
  const lang = await getLang();
  const t = T[lang];
  const bn = lang === "bn";
  const r = await load((await params).id, lang);
  if (r === null) notFound();
  if (r === "error") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-heading text-2xl font-semibold">{t.errTitle}</h1>
        <p className="mt-2 text-muted">{t.errText}</p>
        <Link href="/hospitals" className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-primary-ink"><ArrowLeft className="h-4 w-4" aria-hidden /> {t.back}</Link>
      </div>
    );
  }
  const { h, sample, reviews, doctors, similar } = r;
  const user = await getCurrentUser();
  const isSample = Boolean(sample);
  const about = bn ? h.about_bn || h.about : h.about || h.about_bn;
  const place = [h.area, districtLabel(h.district, lang)].filter(Boolean).join(", ");
  const count = isSample ? reviews.length : h.reviews;
  const rating = isSample ? reviews.reduce((a, x) => a + x.rating, 0) / reviews.length : h.rating;
  const back = isSample ? `/hospitals/sample-${-h.id}` : `/hospitals/${h.id}`;

  const facts = [
    { icon: Building2, label: t.type, value: typeLabel(h.type, lang) },
    { icon: Siren, label: t.emergency, value: h.emergency_24h ? t.em24 : t.emNo },
    { icon: BedDouble, label: t.beds, value: h.beds ? t.bedsN(num(lang, h.beds)) : "—" },
    { icon: CalendarClock, label: t.hours, value: h.open_hours || t.hoursAsk },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-4 sm:pt-6">
      <Link href="/hospitals" className="inline-flex min-h-11 items-center gap-2 font-medium text-primary-ink hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> {t.back}</Link>

      {isSample && (
        <p className="mt-2 rounded-card border border-dashed border-border bg-surface px-4 py-3 text-sm text-muted">
          <span className="font-medium text-text">{t.sample}.</span> {t.sampleNote}
        </p>
      )}

      {/* header */}
      <section className="mt-3 rounded-card border border-border bg-surface p-4 sm:p-6">
        <div className="flex gap-4 sm:gap-6">
          {h.photo
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={h.photo} alt="" className="h-24 w-24 shrink-0 rounded-2xl bg-background object-cover sm:h-32 sm:w-32" />
            : <span aria-hidden className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-primary-soft font-heading text-3xl font-extrabold text-primary-ink sm:h-32 sm:w-32">{h.name[0]}</span>}
          <div className="min-w-0 flex-1">
            <h1 className="flex flex-wrap items-center gap-x-2 text-2xl font-semibold leading-tight [overflow-wrap:anywhere] sm:text-3xl">
              {hospitalName(h, lang)}
              {h.verified && <BadgeCheck className="h-6 w-6 text-primary-ink" aria-label={t.verified} />}
            </h1>
            <p className="mt-1 text-lg font-medium text-primary-ink">{typeLabel(h.type, lang)}</p>
            <p className="mt-1 flex items-start gap-2 text-muted"><MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden /> {place}</p>
            <a href="#reviews" className="mt-2 inline-flex min-h-10 items-center gap-2 hover:underline">
              {count > 0 && rating != null ? (
                <><Stars value={rating} count={count} lang={lang} showCount={false} /><span className="text-muted">· {t.reviewsN(num(lang, count))}</span></>
              ) : <span className="text-muted">{t.noReviews}</span>}
            </a>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-btn border border-border bg-border lg:grid-cols-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-surface px-3 py-3 sm:px-4">
              <dt className="flex items-center gap-1.5 text-sm text-muted"><Icon className="h-4 w-4" aria-hidden /> {label}</dt>
              <dd className="mt-0.5 font-medium leading-snug">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-5">
          {h.services.length > 0 && (
            <section className="rounded-card border border-border bg-surface p-4 sm:p-6">
              <h2 className="font-heading text-lg font-semibold">{t.services}</h2>
              <ul className="mt-3 grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 sm:grid-cols-3">
                {h.services.map((k) => (
                  <li key={k} className="flex min-h-11 items-center gap-2.5 rounded-btn bg-background px-3 py-2">
                    <ServiceIcon name={k} className="h-5 w-5 shrink-0 text-primary-ink" />
                    <span className="leading-snug">{bn ? serviceByKey(k)?.bn : serviceByKey(k)?.en}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {h.prices.length > 0 && (
            <section className="rounded-card border border-border bg-surface p-4 sm:p-6">
              <h2 className="font-heading text-lg font-semibold">{t.prices}</h2>
              <ul className="mt-2 divide-y divide-border">
                {h.prices.map((p) => (
                  <li key={p.item} className="flex items-baseline justify-between gap-4 py-2.5">
                    <span className="min-w-0">{bn ? p.item_bn || p.item : p.item}{p.note && <span className="block text-sm text-muted">{p.note}</span>}</span>
                    <span className="shrink-0 font-heading font-semibold">{taka(lang, p.price)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 flex items-start gap-1.5 text-sm text-muted"><Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {isSample ? `${t.pricesSample} ` : ""}{t.pricesNote}</p>
            </section>
          )}

          {(about || h.address) && (
            <section className="rounded-card border border-border bg-surface p-4 sm:p-6">
              <h2 className="font-heading text-lg font-semibold">{t.about}</h2>
              {about && <p className="mt-2 whitespace-pre-line">{about}</p>}
              {h.address && <p className="mt-3 text-[0.95rem]"><span className="text-muted">{t.address}: </span>{h.address}</p>}
            </section>
          )}

          {doctors.length > 0 && (
            <section>
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="font-heading text-lg font-semibold">{t.doctors}</h2>
                <Link href="/doctors" className="inline-flex min-h-11 items-center text-[0.95rem] font-medium text-primary-ink hover:underline">{t.allDoctors}</Link>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {doctors.map((d) => (
                  <li key={d.id} className="flex min-w-0">
                    {isSample ? <DoctorCard d={d} lang={lang} sample={d as (typeof sampleDoctors)[number]} /> : <DoctorCard d={d} lang={lang} />}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <ReviewsSection lang={lang} reviews={reviews} rating={rating} count={count} targetId={h.id} target="hospital" sample={isSample} loggedIn={!!user} back={back} />
        </div>

        <aside id="contact" className="space-y-3 lg:sticky lg:top-32 lg:self-start">
          <RequestForm lang={lang} hospital hospitalId={isSample ? undefined : h.id} district={h.district} />
          <p className="flex items-start gap-2 px-1 text-sm text-muted"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {t.private}</p>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 font-heading text-xl font-semibold">{isSample ? t.more : t.similar}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => (
              <li key={s.id} className="flex min-w-0">
                {isSample ? <HospitalCard h={s} lang={lang} sample areaBn={(s as SampleHospital).area_bn} /> : <HospitalCard h={s} lang={lang} near={h.district} />}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
