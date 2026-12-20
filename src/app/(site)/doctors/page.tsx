import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { BadgeCheck, Headset, MessageSquareHeart, SearchX, Stethoscope, WifiOff } from "lucide-react";
import DoctorSearch from "@/components/doctors/DoctorSearch";
import DoctorFilters, { type FilterState } from "@/components/doctors/DoctorFilters";
import DoctorCard from "@/components/doctors/DoctorCard";
import RequestForm from "@/components/doctors/RequestForm";
import HealthIcon from "@/components/icons/HealthIcon";
import { getLang } from "@/lib/lang";
import { searchDoctors, type SearchResult } from "@/lib/doctors";
import { specialties, specialtyByName } from "@/lib/specialties";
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
    bySpecialty: "Or pick a specialty",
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
    bySpecialty: "অথবা বিভাগ বেছে নিন",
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

  return (
    <div className="pb-16">
      {/* Search band */}
      <section data-no-reveal className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
          <p className="flex items-center gap-2 text-sm font-semibold text-primary-ink"><Stethoscope className="h-4 w-4" aria-hidden /> {t.eyebrow}</p>
          <h1 className="mt-2 text-[2rem] font-extrabold leading-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted">{t.sub}</p>
          <div className="mt-6 max-w-3xl">
            <DoctorSearch key={q} lang={lang} q={q} keep={keep} />
          </div>
          <div className="mt-5">
            <p className="text-sm font-semibold text-muted">{t.popular}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {POPULAR[lang].map((p) => (
                <li key={p}>
                  <Link href={`/doctors?q=${encodeURIComponent(p)}`} className="inline-flex min-h-10 items-center rounded-full border border-border bg-background px-4 text-[0.95rem] font-medium text-text transition hover:border-primary hover:bg-primary-soft hover:text-primary-ink">
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* trust strip */}
        <div className="border-t border-border">
        <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-4 sm:grid-cols-3">
          {t.trust.map(([h, d], i) => {
            const Icon = [BadgeCheck, MessageSquareHeart, Headset][i];
            return (
              <li key={h} className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-ink"><Icon className="h-5 w-5" aria-hidden /></span>
                <span><span className="block font-semibold">{h}</span><span className="block text-sm text-muted">{d}</span></span>
              </li>
            );
          })}
        </ul>
        </div>
      </section>

      <div className="mx-auto mt-6 max-w-6xl px-4">
        <DoctorFilters lang={lang} state={state} />
      </div>

      <div className="mx-auto mt-6 grid max-w-6xl gap-6 px-4 lg:grid-cols-[1fr_360px]">
        <section data-no-reveal aria-live="polite">
          {!res.ok ? (
            <StateBox icon={<WifiOff className="h-8 w-8" aria-hidden />} title={t.errTitle} text={t.errText} />
          ) : res.totalPublished === 0 ? (
            <>
              <StateBox icon={<Stethoscope className="h-8 w-8" aria-hidden />} title={t.emptyTitle} text={t.emptyText} />
              <SpecialtyGrid lang={lang} title={t.bySpecialty} />
            </>
          ) : (
            <>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-heading text-xl font-bold">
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
                <ul className="grid gap-4 md:grid-cols-2">
                  {res.doctors.map((d) => (
                    <li key={d.id} className="flex"><DoctorCard d={d} lang={lang} near={district} /></li>
                  ))}
                </ul>
              )}
            </>
          )}
        </section>

        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-card border border-border bg-surface p-5 shadow-soft">
            <h2 className="font-heading text-lg font-bold">{t.how}</h2>
            <ol className="mt-3 space-y-3">
              {t.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary font-heading font-bold text-surface">{num(lang, i + 1)}</span>
                  <span className="pt-1">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          {res.ok && <RequestForm lang={lang} general district={district} />}
        </aside>
      </div>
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

function SpecialtyGrid({ lang, title }: { lang: Lang; title: string }) {
  return (
    <div className="mt-6">
      <h2 className="mb-3 font-heading text-lg font-bold">{title}</h2>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {specialties.slice(0, 12).map((s) => (
          <li key={s.name}>
            <Link href={`/doctors?specialty=${encodeURIComponent(s.name)}`} className="flex min-h-14 items-center gap-3 rounded-card border border-border bg-surface px-3 py-2 transition hover:border-primary hover:bg-primary-soft">
              <HealthIcon name={s.icon} className="h-7 w-7 shrink-0 text-primary-ink" />
              <span className="font-semibold leading-tight">{lang === "bn" ? s.bn[0] : s.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
