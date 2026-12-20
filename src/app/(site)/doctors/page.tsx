import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { BadgeCheck, CheckCircle2, Headset, MessageSquareHeart, PhoneCall, Search, SearchX, ShieldCheck, Stethoscope, UserRound, WifiOff } from "lucide-react";
import DoctorSearch from "@/components/doctors/DoctorSearch";
import DoctorFilters, { type FilterState } from "@/components/doctors/DoctorFilters";
import DoctorCard from "@/components/doctors/DoctorCard";
import RequestForm from "@/components/doctors/RequestForm";
import HealthIcon from "@/components/icons/HealthIcon";
import { getLang } from "@/lib/lang";
import { searchDoctors, type SearchResult } from "@/lib/doctors";
import { specialties, specialtyByName } from "@/lib/specialties";
import { sampleDoctors } from "@/content/sampleDoctors";
import { districtLabel, isDistrict, LOCATION_COOKIE } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";

const T = {
  en: {
    metaTitle: "Find a Doctor", metaDesc: "Find verified specialist doctors near you in Bangladesh. Search by your problem, see qualifications and patient reviews, and book through the Dukhee team.",
    eyebrow: "Doctors", title: "Find the right doctor", sub: "Write your problem or a specialty. See each doctor’s qualifications and real patient reviews — then our team books the serial for you.",
    popular: "Common problems",
    trust: [["BMDC-verified doctors", "We check every doctor’s registration."], ["Approved reviews only", "Reviews are checked before they show."], ["Booking through our team", "Doctors’ numbers stay private — we arrange it for you."]],
    found: (n: string) => `${n} doctor${n === "1" ? "" : "s"}`, inArea: (d: string) => `in ${d}`, allBd: "across Bangladesh",
    matched: "Matched to your problem:", widened: (d: string) => `No doctor in ${d} yet for this — showing doctors from other districts.`,
    noneTitle: "No doctor matches this yet", noneText: "Try another word, clear the filters, or tell our team — we will find a doctor for you.", clear: "Show all doctors",
    emptyTitle: "Verified doctors are being added", emptyText: "We are checking each doctor’s BMDC registration before listing them. Meanwhile, tell us your problem — our team will find a doctor and call you.",
    errTitle: "The doctor list could not load", errText: "Please try again in a little while. For an emergency, call 999.",
    how: "How booking works", steps: ["Choose a doctor and press “Get appointment”.", "Leave your name and mobile number.", "Our team calls you and books the serial."],
    bySpecialty: "Browse by specialty", swipe: "Swipe to see more →",
    step: (n: string) => `Step ${n}`, private: "Doctors’ phone numbers are never shown. Our team talks to the doctor for you.",
    sampleNote: "The cards below are samples to show how doctors will appear — they are not real doctors.",
    helpTitle: "Can’t find the right doctor?", helpText: "Write your problem. Our team will find a suitable doctor near you and call you back.",
    helpPoints: ["A person from the Dukhee team helps you", "We suggest the right specialist for your problem", "Serial booked at a time that suits you"],
  },
  bn: {
    metaTitle: "ডাক্তার খুঁজুন — বিশেষজ্ঞ ডাক্তারের সিরিয়াল", metaDesc: "আপনার এলাকার যাচাই করা বিশেষজ্ঞ ডাক্তার খুঁজুন। রোগের কথা লিখে খুঁজুন, ডাক্তারের যোগ্যতা ও রোগীদের রিভিউ দেখুন, দূঃখি টিমের মাধ্যমে সিরিয়াল নিন।",
    eyebrow: "ডাক্তার", title: "ঠিক ডাক্তার খুঁজুন", sub: "আপনার সমস্যা বা ডাক্তারের বিভাগ লিখুন। প্রত্যেক ডাক্তারের যোগ্যতা আর রোগীদের সত্যিকারের রিভিউ দেখুন — তারপর আমাদের টিম আপনার সিরিয়াল করে দেবে।",
    popular: "যেসব সমস্যা বেশি হয়",
    trust: [["BMDC যাচাই করা ডাক্তার", "প্রত্যেক ডাক্তারের নিবন্ধন আমরা দেখে নিই।"], ["শুধু অনুমোদিত রিভিউ", "রিভিউ দেখে তারপর প্রকাশ করা হয়।"], ["সিরিয়াল আমাদের টিমের মাধ্যমে", "ডাক্তারের নম্বর গোপন থাকে — আমরা ব্যবস্থা করে দিই।"]],
    found: (n: string) => `${n} জন ডাক্তার`, inArea: (d: string) => `${d}-এ`, allBd: "সারা বাংলাদেশে",
    matched: "আপনার সমস্যার সাথে মিলেছে:", widened: (d: string) => `${d}-এ এই সমস্যার ডাক্তার এখনো নেই — অন্য জেলার ডাক্তার দেখানো হচ্ছে।`,
    noneTitle: "এর সাথে মেলে এমন ডাক্তার এখনো নেই", noneText: "অন্য শব্দ লিখে দেখুন, ফিল্টার মুছে দিন, অথবা আমাদের টিমকে জানান — আমরা ডাক্তার খুঁজে দেব।", clear: "সব ডাক্তার দেখুন",
    emptyTitle: "যাচাই করা ডাক্তার যুক্ত হচ্ছেন", emptyText: "তালিকায় তোলার আগে প্রত্যেক ডাক্তারের BMDC নিবন্ধন আমরা যাচাই করছি। এর মধ্যে আপনার সমস্যাটা জানান — আমাদের টিম ডাক্তার খুঁজে আপনাকে ফোন করবে।",
    errTitle: "ডাক্তারের তালিকা আনা গেল না", errText: "একটু পরে আবার চেষ্টা করুন। জরুরি হলে ৯৯৯-এ ফোন করুন।",
    how: "সিরিয়াল যেভাবে হয়", steps: ["ডাক্তার বেছে “সিরিয়াল নিন” চাপুন।", "আপনার নাম আর মোবাইল নম্বর দিন।", "আমাদের টিম ফোন করে সিরিয়াল করে দেবে।"],
    bySpecialty: "বিভাগ দেখে খুঁজুন", swipe: "আরও দেখতে পাশে টানুন →",
    step: (n: string) => `ধাপ ${n}`, private: "ডাক্তারের ফোন নম্বর কখনো দেখানো হয় না। আপনার হয়ে আমাদের টিম ডাক্তারের সাথে কথা বলে।",
    sampleNote: "নিচের কার্ডগুলো নমুনা — ডাক্তার কেমন দেখাবে তা বোঝানোর জন্য। এরা আসল ডাক্তার নন।",
    helpTitle: "ঠিক ডাক্তার খুঁজে পাচ্ছেন না?", helpText: "আপনার সমস্যাটা লিখুন। আমাদের টিম আপনার কাছের মানানসই ডাক্তার খুঁজে আপনাকে ফোন করবে।",
    helpPoints: ["দূঃখি টিমের একজন মানুষ আপনাকে সাহায্য করবে", "সমস্যা শুনে ঠিক বিশেষজ্ঞ বলে দিই", "আপনার সুবিধার সময়ে সিরিয়াল"],
  },
};

// common problems → smart search (the words people type)
const POPULAR: Record<Lang, string[]> = {
  en: ["Fever", "Chest pain", "Child fever", "Pregnancy", "Diabetes", "Gastric", "Skin allergy", "Toothache", "Back pain", "Eye problem"],
  bn: ["জ্বর", "বুকে ব্যথা", "বাচ্চার জ্বর", "গর্ভকালীন", "ডায়াবেটিস", "গ্যাস্ট্রিক", "চুলকানি", "দাঁতে ব্যথা", "কোমর ব্যথা", "চোখের সমস্যা"],
};

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.metaTitle, description: t.metaDesc };
}

type SP = Promise<Record<string, string | string[] | undefined>>;
const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function DoctorsPage({ searchParams }: { searchParams: SP }) {
  const lang = await getLang();
  const t = T[lang];
  const sp = await searchParams;

  const q = str(sp.q).trim().slice(0, 100);
  const specialty = specialtyByName(str(sp.specialty)) ? str(sp.specialty) : "";
  const gender = ["male", "female"].includes(str(sp.gender)) ? (str(sp.gender) as "male" | "female") : null;
  const sortRaw = str(sp.sort);
  const sort = (["rating", "experience", "fee"].includes(sortRaw) ? sortRaw : "best") as "best" | "rating" | "experience" | "fee";

  // location: URL first ("all" = none), else the remembered one (cookie)
  const dParam = str(sp.district);
  const remembered = decodeURIComponent((await cookies()).get(LOCATION_COOKIE)?.value ?? "");
  const district = dParam === "all" ? null : isDistrict(dParam) ? dParam : isDistrict(remembered) ? remembered : null;

  let res: SearchResult = await searchDoctors({ q, district, near: district, specialty, gender, sort });
  let widened = false;
  if (res.ok && res.doctors.length === 0 && district && res.totalPublished > 0) {
    const wider = await searchDoctors({ q, district: null, near: district, specialty, gender, sort });
    if (wider.ok && wider.doctors.length) { res = wider; widened = true; }
  }

  const state: FilterState = { q, district: district ?? "all", specialty, gender: gender ?? "", sort };
  const keep = { district: dParam || "", gender: gender ?? "", sort: sort === "best" ? "" : sort };
  const place = district ? districtLabel(district, lang) : null;

  const samples = res.ok && res.totalPublished === 0;

  return (
    <div className="pb-16">
      {/* Hero: search + how booking works */}
      <section data-no-reveal className="mx-auto max-w-6xl px-4 pt-5 sm:pt-8">
        <div className="relative overflow-hidden rounded-[20px] bg-primary-soft px-5 py-7 sm:px-10 sm:py-10">
          <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-surface opacity-50" />
          <span aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-surface opacity-40" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1 text-sm font-semibold text-primary-ink shadow-soft">
                <Stethoscope className="h-4 w-4" aria-hidden /> {t.eyebrow}
              </p>
              <h1 className="mt-4 text-[2rem] font-extrabold leading-[1.1] sm:text-[2.75rem]">{t.title}</h1>
              <p className="mt-3 max-w-xl text-lg text-muted">{t.sub}</p>
              <div className="mt-6">
                <DoctorSearch key={q} lang={lang} q={q} keep={keep} />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm font-semibold text-muted">{t.popular}:</span>
                {POPULAR[lang].map((p) => (
                  <Link key={p} href={`/doctors?q=${encodeURIComponent(p)}`} className="inline-flex min-h-9 items-center rounded-full bg-surface px-3.5 text-[0.95rem] font-medium text-text shadow-soft transition hover:bg-primary hover:text-surface">
                    {p}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-card bg-surface p-5 shadow-lift sm:p-6">
              <h2 className="font-heading text-lg font-bold">{t.how}</h2>
              <ol className="mt-4 space-y-4">
                {t.steps.map((s, i) => {
                  const Icon = [Search, UserRound, PhoneCall][i];
                  return (
                    <li key={s} className="relative flex items-start gap-3">
                      {i < 2 && <span aria-hidden className="absolute left-5 top-11 h-[calc(100%-1.75rem)] w-px bg-border" />}
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-surface"><Icon className="h-5 w-5" aria-hidden /></span>
                      <span className="pt-0.5">
                        <span className="block text-xs font-bold uppercase tracking-wide text-primary-ink">{t.step(num(lang, i + 1))}</span>
                        <span className="block font-medium">{s}</span>
                      </span>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-5 flex items-start gap-2 rounded-btn bg-background px-3 py-2.5 text-sm text-muted">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {t.private}
              </p>
            </div>
          </div>
        </div>

        {/* trust strip */}
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {t.trust.map(([h, d], i) => {
            const Icon = [BadgeCheck, MessageSquareHeart, Headset][i];
            return (
              <li key={h} className="flex items-center gap-3 rounded-card border border-border bg-surface px-4 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-ink"><Icon className="h-5 w-5" aria-hidden /></span>
                <span><span className="block font-semibold leading-tight">{h}</span><span className="block text-sm text-muted">{d}</span></span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Browse by specialty */}
      <section data-no-reveal className="mx-auto mt-8 max-w-6xl px-4">
        <div className="flex items-end justify-between gap-3">
          <h2 className="font-heading text-xl font-bold sm:text-2xl">{t.bySpecialty}</h2>
          <p className="hidden text-sm text-muted sm:block">{t.swipe}</p>
        </div>
        <ul className="no-scrollbar -mx-4 mt-3 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {specialties.map((s) => {
            const active = specialty === s.name;
            return (
              <li key={s.name} className="snap-start">
                <Link
                  href={active ? "/doctors" : `/doctors?specialty=${encodeURIComponent(s.name)}`}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-full w-[7.5rem] flex-col items-center gap-2 rounded-card border px-2 py-3 text-center transition ${active ? "border-primary bg-primary-soft" : "border-border bg-surface hover:border-primary hover:shadow-soft"}`}
                >
                  <span className={`grid h-12 w-12 place-items-center rounded-full ${active ? "bg-primary text-surface" : "bg-primary-soft text-primary-ink"}`}>
                    <HealthIcon name={s.icon} className="h-7 w-7" />
                  </span>
                  <span className="text-sm font-semibold leading-tight">{lang === "bn" ? s.bn[0] : s.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mx-auto mt-6 max-w-6xl px-4">
        <DoctorFilters lang={lang} state={state} />
      </div>

      {/* Results */}
      <section data-no-reveal aria-live="polite" className="mx-auto mt-6 max-w-6xl px-4">
        {!res.ok ? (
          <StateBox icon={<WifiOff className="h-8 w-8" aria-hidden />} title={t.errTitle} text={t.errText} />
        ) : samples ? (
          <>
            <div className="mb-5 flex flex-col gap-3 rounded-card border border-dashed border-primary bg-surface p-4 sm:flex-row sm:items-center sm:p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-ink"><Stethoscope className="h-6 w-6" aria-hidden /></span>
              <div>
                <h2 className="font-heading text-lg font-bold">{t.emptyTitle}</h2>
                <p className="mt-1 text-muted">{t.emptyText}</p>
                <p className="mt-2 text-sm font-semibold text-primary-ink">{t.sampleNote}</p>
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sampleDoctors.map((d) => (
                <li key={d.id} className="flex"><DoctorCard d={d} lang={lang} sample={d} /></li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-heading text-xl font-bold sm:text-2xl">
                {t.found(num(lang, res.doctors.length))} <span className="font-normal text-muted">{widened || !place ? t.allBd : t.inArea(place)}</span>
              </h2>
            </div>
            {res.matched.length > 0 && !specialty && (
              <p className="mb-4 flex flex-wrap items-center gap-2 rounded-card bg-primary-soft px-4 py-3 text-[0.95rem]">
                <span className="font-semibold text-primary-ink">{t.matched}</span>
                {res.matched.map((m) => (
                  <Link key={m.name} href={`/doctors?specialty=${encodeURIComponent(m.name)}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-surface px-3 font-semibold text-text hover:text-primary-ink">
                    <HealthIcon name={m.icon} className="h-5 w-5 text-primary-ink" /> {lang === "bn" ? m.title.bn : m.title.en}
                  </Link>
                ))}
              </p>
            )}
            {widened && place && <p className="mb-4 rounded-card border border-border bg-surface px-4 py-3 text-[0.95rem] text-muted">{t.widened(place)}</p>}
            {res.doctors.length === 0 ? (
              <StateBox icon={<SearchX className="h-8 w-8" aria-hidden />} title={t.noneTitle} text={t.noneText}>
                <Link href="/doctors?district=all" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-primary-soft px-5 font-semibold text-primary-ink hover:bg-primary hover:text-surface">{t.clear}</Link>
              </StateBox>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {res.doctors.map((d) => (
                  <li key={d.id} className="flex"><DoctorCard d={d} lang={lang} near={district} /></li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>

      {/* Help band: tell our team */}
      {res.ok && (
        <section data-no-reveal className="mx-auto mt-10 max-w-6xl px-4">
          <div className="grid gap-6 rounded-[20px] bg-primary-soft p-4 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div>
              <span className="grid h-14 w-14 place-items-center rounded-full bg-surface text-primary-ink"><Headset className="h-7 w-7" aria-hidden /></span>
              <h2 className="mt-4 font-heading text-2xl font-bold sm:text-3xl">{t.helpTitle}</h2>
              <p className="mt-2 max-w-md text-lg text-muted">{t.helpText}</p>
              <ul className="mt-4 space-y-2">
                {t.helpPoints.map((h) => (
                  <li key={h} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-ink" aria-hidden /> {h}</li>
                ))}
              </ul>
            </div>
            <RequestForm lang={lang} general district={district} />
          </div>
        </section>
      )}
    </div>
  );
}

function StateBox({ icon, title, text, children }: { icon: React.ReactNode; title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-card border border-dashed border-border bg-surface px-6 py-10 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary-soft text-primary-ink">{icon}</span>
      <h2 className="mt-4 font-heading text-xl font-bold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-muted">{text}</p>
      {children}
    </div>
  );
}
