import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, Briefcase, Building2, CalendarClock, GraduationCap, Info, Lock, MapPin, MessageSquareHeart, Wallet } from "lucide-react";
import DoctorAvatar from "@/components/doctors/DoctorAvatar";
import DoctorCard, { doctorName, taka } from "@/components/doctors/DoctorCard";
import RequestForm from "@/components/doctors/RequestForm";
import Stars, { fmtRating } from "@/components/doctors/Stars";
import HealthIcon from "@/components/icons/HealthIcon";
import { getLang } from "@/lib/lang";
import { getDoctor, getReviews, similarDoctors, type Review } from "@/lib/doctors";
import { specialtyByName, specialtyLabel } from "@/lib/specialties";
import { districtLabel } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";

const T = {
  en: {
    back: "All doctors", verified: "BMDC verified", notVerified: "Verification pending", bmdc: "BMDC reg. no.",
    exp: "Experience", years: (n: string) => `${n} years`, fee: "Consultation fee", feeAsk: "Ask our team", chamber: "Chamber", hours: "Visiting hours", hoursAsk: "Our team will tell you", location: "Location",
    qualifications: "Qualifications", about: "About the doctor", treats: "Treats problems like",
    reviews: "Patient reviews", noReviews: "No reviews yet", noReviewsText: "Reviews from patients who visited this doctor will show here after we check them.",
    writeReview: "Writing a review opens soon — only patients who visited through Dukhee can review, so every review is real.",
    approved: "Approved review", outOf: "out of 5", basedOn: (n: string) => `from ${n} approved review${n === "1" ? "" : "s"}`,
    private: "To keep doctors and patients safe, contact numbers are not shown. Our team arranges every appointment.",
    similar: "Similar doctors", errTitle: "This profile could not load", errText: "Please try again in a little while.",
  },
  bn: {
    back: "সব ডাক্তার", verified: "BMDC যাচাই করা", notVerified: "যাচাই চলছে", bmdc: "BMDC নিবন্ধন নং",
    exp: "অভিজ্ঞতা", years: (n: string) => `${n} বছর`, fee: "ফি (ভিজিট)", feeAsk: "টিমের কাছে জানুন", chamber: "চেম্বার", hours: "রোগী দেখার সময়", hoursAsk: "টিম জানিয়ে দেবে", location: "এলাকা",
    qualifications: "যোগ্যতা ও ডিগ্রি", about: "ডাক্তার সম্পর্কে", treats: "যেসব সমস্যা দেখেন",
    reviews: "রোগীদের রিভিউ", noReviews: "এখনো রিভিউ নেই", noReviewsText: "এই ডাক্তারকে দেখানো রোগীদের রিভিউ যাচাইয়ের পর এখানে দেখা যাবে।",
    writeReview: "রিভিউ লেখার সুযোগ শিগগিরই আসছে — শুধু দূঃখির মাধ্যমে দেখানো রোগীরাই রিভিউ দিতে পারবেন, তাই প্রতিটি রিভিউ সত্যিকারের।",
    approved: "অনুমোদিত রিভিউ", outOf: "৫-এর মধ্যে", basedOn: (n: string) => `${n}টি অনুমোদিত রিভিউ থেকে`,
    private: "ডাক্তার ও রোগী দুজনের নিরাপত্তার জন্য ফোন নম্বর দেখানো হয় না। প্রতিটি সিরিয়াল আমাদের টিম করে দেয়।",
    similar: "একই বিভাগের আরও ডাক্তার", errTitle: "প্রোফাইলটি আনা গেল না", errText: "একটু পরে আবার চেষ্টা করুন।",
  },
};

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const lang = await getLang();
  const d = await getDoctor(Number((await params).id));
  if (!d || d === "error") return { title: lang === "bn" ? "ডাক্তার" : "Doctor" };
  const sp = specialtyByName(d.specialty);
  const title = `${doctorName(d, lang)} — ${sp ? (lang === "bn" ? sp.title.bn : sp.title.en) : d.specialty}`;
  return { title, description: [d.degrees, d.hospital, districtLabel(d.district, lang)].filter(Boolean).join(" · ") };
}

export default async function DoctorPage({ params }: { params: Params }) {
  const lang = await getLang();
  const t = T[lang];
  const id = Number((await params).id);
  const d = await getDoctor(id);
  if (d === null) notFound();
  if (d === "error") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-heading text-2xl font-bold">{t.errTitle}</h1>
        <p className="mt-2 text-muted">{t.errText}</p>
        <Link href="/doctors" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-primary-ink"><ArrowLeft className="h-4 w-4" aria-hidden /> {t.back}</Link>
      </div>
    );
  }

  const [reviews, similar] = await Promise.all([getReviews(d.id), similarDoctors(d)]);
  const sp = specialtyByName(d.specialty);
  const about = lang === "bn" ? d.about_bn || d.about : d.about || d.about_bn;
  const treats = [...(sp ? (lang === "bn" ? sp.bn[1] : sp.text).split(/,\s*/) : []), ...(d.conditions ? d.conditions.split(/,\s*/) : [])].filter(Boolean);
  const place = [d.area, districtLabel(d.district, lang)].filter(Boolean).join(", ");

  const facts = [
    { icon: Briefcase, label: t.exp, value: d.experience_years ? t.years(num(lang, d.experience_years)) : "—" },
    { icon: Wallet, label: t.fee, value: d.fee != null ? taka(lang, d.fee) : t.feeAsk },
    { icon: MapPin, label: t.location, value: place },
    { icon: CalendarClock, label: t.hours, value: d.visiting_hours || t.hoursAsk },
  ];

  return (
    <div className="pb-16">
      <div className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:py-10">
          <Link href="/doctors" className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary-ink hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> {t.back}</Link>

          <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-start">
            <DoctorAvatar name={d.name} photo={d.photo} size="lg" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {d.verified ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary-ink"><BadgeCheck className="h-4 w-4" aria-hidden /> {t.verified}</span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-sm font-semibold text-muted">{t.notVerified}</span>
                )}
                {sp && <span className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-sm font-semibold text-text"><HealthIcon name={sp.icon} className="h-4 w-4 text-primary-ink" /> {specialtyLabel(d.specialty, lang)}</span>}
              </div>
              <h1 className="mt-3 text-[1.75rem] font-extrabold leading-tight sm:text-4xl">{doctorName(d, lang)}</h1>
              <p className="mt-1 text-lg font-semibold text-primary-ink">{sp ? (lang === "bn" ? sp.title.bn : sp.title.en) : d.specialty}</p>
              {(d.designation || d.hospital) && (
                <p className="mt-2 flex items-start gap-2 text-text"><Building2 className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden /> {[d.designation, d.hospital].filter(Boolean).join(", ")}</p>
              )}
              <div className="mt-3"><Stars value={d.rating} count={d.reviews} lang={lang} size="md" /></div>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-card border border-border bg-background p-3 sm:p-4">
                <dt className="flex items-center gap-1.5 text-sm text-muted"><Icon className="h-4 w-4 text-primary-ink" aria-hidden /> {label}</dt>
                <dd className="mt-1 font-heading font-bold leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mx-auto mt-6 grid max-w-6xl gap-6 px-4 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Panel icon={GraduationCap} title={t.qualifications}>
            {d.degrees && <p className="text-lg">{d.degrees}</p>}
            {d.bmdc_no && <p className="mt-2 text-muted">{t.bmdc}: <span className="font-semibold text-text">{d.bmdc_no}</span></p>}
            {d.chamber && <p className="mt-2 text-muted">{t.chamber}: <span className="text-text">{d.chamber}</span></p>}
          </Panel>

          {about && (
            <Panel icon={Info} title={t.about}>
              <p className="whitespace-pre-line">{about}</p>
            </Panel>
          )}

          {treats.length > 0 && (
            <Panel icon={sp ? undefined : Info} healthIcon={sp?.icon} title={t.treats}>
              <ul className="flex flex-wrap gap-2">
                {treats.map((x) => (
                  <li key={x}><Link href={`/doctors?q=${encodeURIComponent(x)}`} className="inline-flex min-h-9 items-center rounded-full bg-background px-3 text-[0.95rem] hover:bg-primary-soft hover:text-primary-ink">{x}</Link></li>
                ))}
              </ul>
            </Panel>
          )}

          <Reviews lang={lang} reviews={reviews} rating={d.rating} count={d.reviews} />
        </div>

        <aside id="contact" className="space-y-4 lg:sticky lg:top-32 lg:self-start">
          <RequestForm lang={lang} doctorId={d.id} district={d.district} />
          <p className="flex items-start gap-2 rounded-card bg-background px-4 py-3 text-sm text-muted"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {t.private}</p>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mx-auto mt-12 max-w-6xl px-4">
          <h2 className="mb-4 font-heading text-2xl font-bold">{t.similar}</h2>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => <li key={s.id} className="flex"><DoctorCard d={s} lang={lang} near={d.district} /></li>)}
          </ul>
        </section>
      )}
    </div>
  );
}

function Panel({ icon: Icon, healthIcon, title, children }: { icon?: React.ComponentType<{ className?: string }>; healthIcon?: Parameters<typeof HealthIcon>[0]["name"]; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-card border border-border bg-surface p-5 shadow-soft sm:p-6">
      <h2 className="mb-3 flex items-center gap-2 font-heading text-xl font-bold">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-soft text-primary-ink">
          {healthIcon ? <HealthIcon name={healthIcon} className="h-5 w-5" /> : Icon ? <Icon className="h-5 w-5" /> : null}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Reviews({ lang, reviews, rating, count }: { lang: Lang; reviews: Review[]; rating: number | null; count: number }) {
  const t = T[lang];
  const dist = [5, 4, 3, 2, 1].map((s) => ({ s, n: reviews.filter((r) => r.rating === s).length }));
  const fmtDate = (iso: string) => new Date(iso).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
  return (
    <section id="reviews" className="rounded-card border border-border bg-surface p-5 shadow-soft sm:p-6">
      <h2 className="mb-4 flex items-center gap-2 font-heading text-xl font-bold">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-soft text-primary-ink"><MessageSquareHeart className="h-5 w-5" aria-hidden /></span>
        {t.reviews}
      </h2>

      {count > 0 && rating != null ? (
        <>
          <div className="grid gap-5 rounded-card bg-background p-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
            <div className="text-center sm:px-4">
              <p className="font-heading text-5xl font-extrabold">{fmtRating(lang, rating)}</p>
              <Stars value={rating} count={count} lang={lang} showCount={false} showValue={false} className="mt-1 justify-center" />
              <p className="mt-1 text-sm text-muted">{t.basedOn(num(lang, count))}</p>
            </div>
            <ul className="space-y-1.5">
              {dist.map(({ s, n }) => (
                <li key={s} className="flex items-center gap-3 text-sm">
                  <span className="w-4 font-semibold">{num(lang, s)}</span>
                  <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-border">
                    <span className="block h-full rounded-full bg-rating" style={{ width: `${reviews.length ? (n / reviews.length) * 100 : 0}%` }} />
                  </span>
                  <span className="w-6 text-right text-muted">{num(lang, n)}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="mt-5 divide-y divide-border">
            {reviews.map((r) => (
              <li key={r.id} className="py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft font-heading font-bold text-primary-ink">{r.author[0]}</span>
                    <div>
                      <p className="font-semibold leading-tight">{r.author}</p>
                      <p className="flex items-center gap-1 text-sm text-primary-ink"><BadgeCheck className="h-3.5 w-3.5" aria-hidden /> {t.approved}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Stars value={r.rating} count={1} lang={lang} showCount={false} showValue={false} />
                    <p className="text-sm text-muted">{fmtDate(r.created_at)}</p>
                  </div>
                </div>
                {r.comment && <p className="mt-3 whitespace-pre-line">{r.comment}</p>}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="rounded-card bg-background px-4 py-8 text-center">
          <p className="font-heading text-lg font-bold">{t.noReviews}</p>
          <p className="mx-auto mt-1 max-w-md text-muted">{t.noReviewsText}</p>
        </div>
      )}
      <p className="mt-4 rounded-btn border border-dashed border-border px-4 py-3 text-sm text-muted">{t.writeReview}</p>
    </section>
  );
}
