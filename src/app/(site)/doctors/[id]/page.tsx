import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, Building2, CalendarClock, Lock, MapPin, Stethoscope, Wallet, Briefcase } from "lucide-react";
import DoctorAvatar from "@/components/doctors/DoctorAvatar";
import DoctorCard, { doctorName, taka } from "@/components/doctors/DoctorCard";
import RequestForm from "@/components/doctors/RequestForm";
import ReviewForm from "@/components/doctors/ReviewForm";
import Stars, { fmtRating } from "@/components/doctors/Stars";
import { getLang } from "@/lib/lang";
import { getCurrentUser } from "@/lib/auth";
import { countPublished, getDoctor, getReviews, similarDoctors, type DoctorFull, type Review } from "@/lib/doctors";
import { specialtyByName, specialtyLabel } from "@/lib/specialties";
import { districtLabel } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";
import { sampleBySlug, sampleDoctors, sampleProfile, sampleReviews } from "@/content/sampleDoctors";

const T = {
  en: {
    back: "All doctors", verified: "BMDC verified", bmdc: "BMDC reg. no.",
    exp: "Experience", years: (n: string) => `${n} years`, fee: "Fee", feeAsk: "Ask our team", chamber: "Chamber", hours: "Visiting time", hoursAsk: "Our team will tell you", location: "Area",
    about: "About", qualifications: "Qualifications", treats: "Problems this doctor treats",
    reviews: "Patient reviews", reviewsN: (n: string) => `${n} review${n === "1" ? "" : "s"}`, noReviews: "No reviews yet", noReviewsText: "Be the first to share your experience.",
    approved: "Checked by Dukhee", visited: "Visited through Dukhee", basedOn: (n: string) => `${n} checked review${n === "1" ? "" : "s"}`,
    private: "Contact numbers are not shown. Our team arranges every appointment.",
    similar: "Similar doctors", more: "More doctors", errTitle: "This profile could not load", errText: "Please try again in a little while.",
    sample: "Sample profile", sampleNote: "This page shows how a doctor’s profile will look. The doctor and reviews are samples — not real.",
  },
  bn: {
    back: "সব ডাক্তার", verified: "BMDC যাচাই করা", bmdc: "BMDC নিবন্ধন নং",
    exp: "অভিজ্ঞতা", years: (n: string) => `${n} বছর`, fee: "ফি", feeAsk: "টিমের কাছে জানুন", chamber: "চেম্বার", hours: "রোগী দেখার সময়", hoursAsk: "টিম জানিয়ে দেবে", location: "এলাকা",
    about: "ডাক্তার সম্পর্কে", qualifications: "যোগ্যতা", treats: "যেসব সমস্যা দেখেন",
    reviews: "রোগীদের রিভিউ", reviewsN: (n: string) => `${n}টি রিভিউ`, noReviews: "এখনো রিভিউ নেই", noReviewsText: "প্রথম রিভিউটা আপনিই লিখুন।",
    approved: "দূঃখি যাচাই করেছে", visited: "দূঃখির মাধ্যমে দেখিয়েছেন", basedOn: (n: string) => `${n}টি যাচাই করা রিভিউ`,
    private: "ফোন নম্বর দেখানো হয় না। প্রতিটি সিরিয়াল আমাদের টিম করে দেয়।",
    similar: "একই বিভাগের আরও ডাক্তার", more: "আরও ডাক্তার", errTitle: "প্রোফাইলটি আনা গেল না", errText: "একটু পরে আবার চেষ্টা করুন।",
    sample: "নমুনা প্রোফাইল", sampleNote: "ডাক্তারের প্রোফাইল কেমন হবে তা দেখানোর জন্য এই পাতা। ডাক্তার ও রিভিউ নমুনা — আসল নয়।",
  },
};

type Params = Promise<{ id: string }>;
type Loaded = { d: DoctorFull; sample: boolean; reviews: Review[]; similar: DoctorFull[] } | null | "error";

// /doctors/12 = আসল ডাক্তার; /doctors/sample-3 = নমুনা (শুধু যতদিন একজনও আসল ডাক্তার প্রকাশিত নেই)
async function load(slug: string, lang: Lang): Promise<Loaded> {
  const s = sampleBySlug(slug);
  if (s) {
    if ((await countPublished()) !== 0) return null;
    const d: DoctorFull = {
      ...s,
      designation: lang === "bn" ? s.designation_bn : s.designation,
      hospital: lang === "bn" ? s.hospital_bn : s.hospital,
      area: lang === "bn" ? s.area_bn : s.area,
      chamber: lang === "bn" ? `${s.hospital_bn}, ${s.area_bn}` : `${s.hospital}, ${s.area}`,
      visiting_hours: sampleProfile.visiting[lang], about: sampleProfile.about.en, about_bn: sampleProfile.about.bn, conditions: null,
    };
    const similar = sampleDoctors.filter((x) => x.id !== s.id && x.specialty !== s.specialty).slice(0, 3) as unknown as DoctorFull[];
    return { d, sample: true, reviews: sampleReviews(lang), similar };
  }
  if (!/^\d+$/.test(slug)) return null;
  const d = await getDoctor(Number(slug));
  if (!d || d === "error") return d;
  const [reviews, similar] = await Promise.all([getReviews(d.id), similarDoctors(d)]);
  return { d, sample: false, reviews, similar: similar as DoctorFull[] };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const lang = await getLang();
  const r = await load((await params).id, lang);
  if (!r || r === "error") return { title: lang === "bn" ? "ডাক্তার" : "Doctor" };
  const sp = specialtyByName(r.d.specialty);
  const title = `${doctorName(r.d, lang)} — ${sp ? (lang === "bn" ? sp.title.bn : sp.title.en) : r.d.specialty}`;
  return { title, description: [r.d.degrees, r.d.hospital, districtLabel(r.d.district, lang)].filter(Boolean).join(" · "), robots: r.sample ? { index: false } : undefined };
}

export default async function DoctorPage({ params }: { params: Params }) {
  const lang = await getLang();
  const t = T[lang];
  const r = await load((await params).id, lang);
  if (r === null) notFound();
  if (r === "error") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-heading text-2xl font-semibold">{t.errTitle}</h1>
        <p className="mt-2 text-muted">{t.errText}</p>
        <Link href="/doctors" className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-primary-ink"><ArrowLeft className="h-4 w-4" aria-hidden /> {t.back}</Link>
      </div>
    );
  }
  const { d, sample, reviews, similar } = r;
  const user = await getCurrentUser();
  const sp = specialtyByName(d.specialty);
  const about = lang === "bn" ? d.about_bn || d.about : d.about || d.about_bn;
  const treats = [...(sp ? (lang === "bn" ? sp.bn[1] : sp.text).split(/,\s*/) : []), ...(d.conditions ? d.conditions.split(/,\s*/) : [])].filter(Boolean);
  const place = [d.area, districtLabel(d.district, lang)].filter(Boolean).join(", ");
  const count = sample ? reviews.length : d.reviews;
  const rating = sample ? reviews.reduce((a, x) => a + x.rating, 0) / reviews.length : d.rating;

  const facts = [
    { icon: Briefcase, label: t.exp, value: d.experience_years ? t.years(num(lang, d.experience_years)) : "—" },
    { icon: Wallet, label: t.fee, value: d.fee != null ? taka(lang, d.fee) : t.feeAsk },
    { icon: MapPin, label: t.location, value: place },
    { icon: CalendarClock, label: t.hours, value: d.visiting_hours || t.hoursAsk },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-4 sm:pt-6">
      <Link href="/doctors" className="inline-flex min-h-11 items-center gap-2 font-medium text-primary-ink hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> {t.back}</Link>

      {sample && (
        <p className="mt-2 rounded-card border border-dashed border-border bg-surface px-4 py-3 text-sm text-muted">
          <span className="font-medium text-text">{t.sample}.</span> {t.sampleNote}
        </p>
      )}

      {/* header */}
      <section className="mt-3 rounded-card border border-border bg-surface p-4 sm:p-6">
        <div className="flex gap-4 sm:gap-6">
          <DoctorAvatar name={d.name} photo={d.photo} size="lg" />
          <div className="min-w-0 flex-1">
            <h1 className="flex flex-wrap items-center gap-x-2 text-2xl font-semibold leading-tight sm:text-3xl">
              {doctorName(d, lang)}
              {d.verified && <BadgeCheck className="h-6 w-6 text-primary-ink" aria-label={t.verified} />}
            </h1>
            <p className="mt-1 text-lg font-medium text-primary-ink">{sp ? (lang === "bn" ? sp.title.bn : sp.title.en) : specialtyLabel(d.specialty, lang)}</p>
            {d.degrees && <p className="mt-1 text-muted">{d.degrees}</p>}
            {(d.designation || d.hospital) && (
              <p className="mt-2 flex items-start gap-2"><Building2 className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden /> {[d.designation, d.hospital].filter(Boolean).join(", ")}</p>
            )}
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
          <section className="rounded-card border border-border bg-surface p-4 sm:p-6">
            <h2 className="font-heading text-lg font-semibold">{t.about}</h2>
            {about && <p className="mt-2 whitespace-pre-line">{about}</p>}
            <dl className="mt-3 space-y-1.5 text-[0.95rem]">
              {d.degrees && <div><dt className="inline text-muted">{t.qualifications}: </dt><dd className="inline">{d.degrees}</dd></div>}
              {d.bmdc_no && <div><dt className="inline text-muted">{t.bmdc}: </dt><dd className="inline">{d.bmdc_no}</dd></div>}
              {d.chamber && <div><dt className="inline text-muted">{t.chamber}: </dt><dd className="inline">{d.chamber}</dd></div>}
            </dl>
            {treats.length > 0 && (
              <>
                <h3 className="mt-5 flex items-center gap-2 font-medium"><Stethoscope className="h-4 w-4 text-primary-ink" aria-hidden /> {t.treats}</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {treats.map((x) => (
                    <li key={x}><Link href={`/doctors?q=${encodeURIComponent(x)}`} className="inline-flex min-h-9 items-center rounded-full border border-border px-3 text-[0.95rem] hover:border-primary hover:text-primary-ink">{x}</Link></li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <Reviews lang={lang} reviews={reviews} rating={rating} count={count} doctorId={d.id} sample={sample} loggedIn={!!user} />
        </div>

        <aside id="contact" className="space-y-3 lg:sticky lg:top-32 lg:self-start">
          {sample ? <RequestForm lang={lang} general district={d.district} /> : <RequestForm lang={lang} doctorId={d.id} district={d.district} />}
          <p className="flex items-start gap-2 px-1 text-sm text-muted"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {t.private}</p>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 font-heading text-xl font-semibold">{sample ? t.more : t.similar}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => (
              <li key={s.id} className="flex min-w-0">
                {sample ? <DoctorCard d={s} lang={lang} sample={s as unknown as (typeof sampleDoctors)[number]} /> : <DoctorCard d={s} lang={lang} near={d.district} />}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function Reviews({ lang, reviews, rating, count, doctorId, sample, loggedIn }: { lang: Lang; reviews: Review[]; rating: number | null; count: number; doctorId: number; sample: boolean; loggedIn: boolean }) {
  const t = T[lang];
  const dist = [5, 4, 3, 2, 1].map((s) => ({ s, n: reviews.filter((r) => r.rating === s).length }));
  const fmtDate = (iso: string) => new Date(iso).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
  return (
    <section id="reviews" className="scroll-mt-32 rounded-card border border-border bg-surface p-4 sm:p-6">
      <h2 className="font-heading text-lg font-semibold">{t.reviews}</h2>

      {count > 0 && rating != null ? (
        <>
          <div className="mt-3 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
            <div className="flex items-center gap-3 sm:block sm:text-center">
              <p className="font-heading text-4xl font-semibold">{fmtRating(lang, rating)}</p>
              <div>
                <Stars value={rating} count={count} lang={lang} showCount={false} showValue={false} className="sm:mt-1 sm:justify-center" />
                <p className="text-sm text-muted">{t.basedOn(num(lang, count))}</p>
              </div>
            </div>
            <ul className="space-y-1">
              {dist.map(({ s, n }) => (
                <li key={s} className="flex items-center gap-3 text-sm">
                  <span className="w-3 text-muted">{num(lang, s)}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-background">
                    <span className="block h-full rounded-full bg-rating" style={{ width: `${reviews.length ? (n / reviews.length) * 100 : 0}%` }} />
                  </span>
                  <span className="w-5 text-right text-muted">{num(lang, n)}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="mt-4 divide-y divide-border border-t border-border">
            {reviews.map((r) => (
              <li key={r.id} className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-soft font-medium text-primary-ink">{r.author[0]}</span>
                    <div>
                      <p className="font-medium leading-tight">{r.author}</p>
                      <p className="flex items-center gap-1 text-sm text-muted"><BadgeCheck className="h-3.5 w-3.5 text-primary-ink" aria-hidden /> {r.visited ? t.visited : t.approved}</p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <Stars value={r.rating} count={1} lang={lang} showCount={false} showValue={false} />
                    <p className="text-sm text-muted">{fmtDate(r.created_at)}</p>
                  </div>
                </div>
                {r.comment && <p className="mt-2 whitespace-pre-line">{r.comment}</p>}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-2 text-muted">{t.noReviews}. {t.noReviewsText}</p>
      )}

      <div className="mt-4">
        <ReviewForm lang={lang} doctorId={doctorId} sample={sample} loggedIn={loggedIn} back={sample ? `/doctors/sample-${-doctorId}` : `/doctors/${doctorId}`} />
      </div>
    </section>
  );
}
