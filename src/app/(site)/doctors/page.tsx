import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowRight, Headset, Phone, SearchX, TriangleAlert, WifiOff } from "lucide-react";
import DoctorSearch from "@/components/doctors/DoctorSearch";
import { LocationPicker, ResultControls, type FilterState } from "@/components/doctors/DoctorFilters";
import DoctorCard from "@/components/doctors/DoctorCard";
import RequestForm from "@/components/doctors/RequestForm";
import HealthIcon from "@/components/icons/HealthIcon";
import { getLang } from "@/lib/lang";
import { searchDoctors, type SearchResult } from "@/lib/doctors";
import { isUrgent, matchWithTerms, specialties, specialtyByName } from "@/lib/specialties";
import { filterSamples } from "@/content/sampleDoctors";
import { districtLabel, isDistrict, LOCATION_COOKIE } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";

const T = {
  en: {
    metaTitle: "Find a Doctor", metaDesc: "Find verified specialist doctors near you in Bangladesh. Search by your problem, see qualifications and patient reviews, and book through the Dukhee team.",
    title: "Find a doctor", allSp: "All",
    found: (n: string) => `${n} doctor${n === "1" ? "" : "s"}`, inArea: (d: string) => `in ${d}`, allBd: "in Bangladesh",
    why: "Why these doctors", youWrote: "You wrote", notDiagnosis: "This only suggests which doctor to see — it is not a diagnosis.", noMatch: "No specialty matched your words, so we searched names and details.", urgent: "If this is sudden or severe, do not wait — call 999 now or go to the nearest hospital.", call: "Call 999", widened: (d: string) => `No doctor in ${d} yet — showing other districts.`,
    noneTitle: "No doctor found", noneText: "Try another word, or let our team find one for you.", clear: "Show all doctors",
    sampleNote: "Real doctors are being verified. These are sample cards — not real doctors.",
    errTitle: "The doctor list could not load", errText: "Please try again in a little while. For an emergency, call 999.",
    helpTitle: "Not sure which doctor to see?", helpText: "Tell us your problem — our team will call you.", helpBtn: "Ask our team",
  },
  bn: {
    metaTitle: "ডাক্তার খুঁজুন — বিশেষজ্ঞ ডাক্তারের সিরিয়াল", metaDesc: "আপনার এলাকার যাচাই করা বিশেষজ্ঞ ডাক্তার খুঁজুন। রোগের কথা লিখে খুঁজুন, ডাক্তারের যোগ্যতা ও রোগীদের রিভিউ দেখুন, দূঃখি টিমের মাধ্যমে সিরিয়াল নিন।",
    title: "ডাক্তার খুঁজুন", allSp: "সব",
    found: (n: string) => `${n} জন ডাক্তার`, inArea: (d: string) => `${d}-এ`, allBd: "সারা দেশে",
    why: "কেন এই ডাক্তার", youWrote: "আপনি লিখেছেন", notDiagnosis: "এটা শুধু কোন ডাক্তার দেখাবেন তার পরামর্শ — রোগ নির্ণয় নয়।", noMatch: "আপনার লেখার সাথে কোনো বিভাগ মেলেনি, তাই নাম ও তথ্য দিয়ে খোঁজা হয়েছে।", urgent: "হঠাৎ বা খুব বেশি হলে দেরি করবেন না — এখনই ৯৯৯-এ ফোন করুন বা কাছের হাসপাতালে যান।", call: "৯৯৯-এ ফোন", widened: (d: string) => `${d}-এ এখনো ডাক্তার নেই — অন্য জেলার ডাক্তার দেখানো হচ্ছে।`,
    noneTitle: "কোনো ডাক্তার পাওয়া যায়নি", noneText: "অন্য শব্দ লিখে দেখুন, অথবা আমাদের টিমকে বলুন — আমরা খুঁজে দেব।", clear: "সব ডাক্তার দেখুন",
    sampleNote: "আসল ডাক্তারদের যাচাই চলছে। এগুলো নমুনা কার্ড — আসল ডাক্তার নন।",
    errTitle: "ডাক্তারের তালিকা আনা গেল না", errText: "একটু পরে আবার চেষ্টা করুন। জরুরি হলে ৯৯৯-এ ফোন করুন।",
    helpTitle: "কোন ডাক্তার দেখাবেন বুঝতে পারছেন না?", helpText: "সমস্যাটা জানান — আমাদের টিম আপনাকে ফোন করবে।", helpBtn: "টিমকে জানান",
  },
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
  const why = q ? matchWithTerms(q, 3) : [];
  const urgent = isUrgent(q);
  const sample = samples ? filterSamples({ q, matched: res.matched.map((m) => m.name), specialty, gender: gender ?? "", district, sort }) : null;
  if (sample?.widened) widened = true;
  const shown = sample ? sample.list : res.ok ? res.doctors : [];
  const pill = (on: boolean) => `inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[0.95rem] font-medium transition ${on ? "border-primary bg-primary text-surface" : "border-border bg-surface text-text hover:border-primary"}`;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:pt-10">
      <h1 className="text-[1.75rem] font-semibold sm:text-4xl">{t.title}</h1>

      {/* search + area */}
      <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_15rem]">
        <DoctorSearch key={q} lang={lang} q={q} keep={keep} />
        <LocationPicker lang={lang} state={state} />
      </div>

      {/* specialty pills */}
      <nav aria-label={lang === "bn" ? "বিভাগ" : "Specialty"} className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        <Link href="/doctors" className={pill(!specialty && !q)}>{t.allSp}</Link>
        {specialties.map((s) => {
          const on = specialty === s.name;
          return (
            <Link key={s.name} href={on ? "/doctors" : `/doctors?specialty=${encodeURIComponent(s.name)}`} aria-current={on ? "page" : undefined} className={pill(on)}>
              <HealthIcon name={s.icon} className={`h-5 w-5 ${on ? "" : "text-primary-ink"}`} />
              {lang === "bn" ? s.bn[0] : s.name}
            </Link>
          );
        })}
      </nav>

      {/* results */}
      <section data-no-reveal aria-live="polite" className="mt-6">
        {!res.ok ? (
          <StateBox icon={<WifiOff className="h-7 w-7" aria-hidden />} title={t.errTitle} text={t.errText} />
        ) : (
          <>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-semibold">
                {t.found(num(lang, shown.length))}{" "}
                <span className="font-normal text-muted">{widened || !place ? t.allBd : t.inArea(place)}</span>
              </h2>
              <ResultControls lang={lang} state={state} />
            </div>

            {samples && <p className="mb-3 text-sm text-muted">{t.sampleNote}</p>}
            {q && urgent && (
              <p role="alert" className="mb-3 flex flex-wrap items-center gap-3 rounded-card border border-emergency bg-emergency-soft px-4 py-3">
                <TriangleAlert className="h-5 w-5 shrink-0 text-emergency" aria-hidden />
                <span className="min-w-[14rem] flex-1 text-[0.95rem] text-text">{t.urgent}</span>
                <a href="tel:999" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-emergency px-4 font-medium text-surface hover:bg-emergency-hover"><Phone className="h-4 w-4" aria-hidden /> {t.call}</a>
              </p>
            )}
            {q && !specialty && (
              <div className="mb-3 rounded-card border border-border bg-surface px-4 py-3 text-[0.95rem]">
                <p className="text-sm font-medium text-muted">{t.why}</p>
                {why.length > 0 ? (
                  <ul className="mt-1 space-y-1">
                    {why.map(({ s: m, term }) => (
                      <li key={m.name} className="flex flex-wrap items-center gap-x-2">
                        <span className="text-muted">{t.youWrote}</span>
                        <span className="rounded bg-background px-1.5">“{term}”</span>
                        <ArrowRight className="h-4 w-4 text-muted" aria-hidden />
                        <Link href={`/doctors?specialty=${encodeURIComponent(m.name)}`} className="inline-flex items-center gap-1 font-medium text-primary-ink underline-offset-4 hover:underline">
                          <HealthIcon name={m.icon} className="h-4 w-4" /> {lang === "bn" ? m.title.bn : m.title.en}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : <p className="mt-1">{t.noMatch}</p>}
                {why.length > 0 && <p className="mt-2 text-sm text-muted">{t.notDiagnosis}</p>}
              </div>
            )}
            {widened && place && <p className="mb-3 text-sm text-muted">{t.widened(place)}</p>}

            {shown.length === 0 ? (
              <StateBox icon={<SearchX className="h-7 w-7" aria-hidden />} title={t.noneTitle} text={t.noneText}>
                <Link href="/doctors?district=all" className="mt-4 inline-flex min-h-11 items-center rounded-full border border-border px-5 font-semibold text-primary-ink hover:border-primary">{t.clear}</Link>
              </StateBox>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sample
                  ? sample.list.map((d) => <li key={d.id} className="flex min-w-0"><DoctorCard d={d} lang={lang} near={district} sample={d} /></li>)
                  : res.ok && res.doctors.map((d) => <li key={d.id} className="flex min-w-0"><DoctorCard d={d} lang={lang} near={district} /></li>)}
              </ul>
            )}
          </>
        )}
      </section>

      {/* help: one quiet line, form opens on tap */}
      {res.ok && (
        <details className="group mt-8 rounded-card border border-border bg-surface">
          <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-ink"><Headset className="h-5 w-5" aria-hidden /></span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{t.helpTitle}</span>
              <span className="block text-sm text-muted">{t.helpText}</span>
            </span>
            <span className="inline-flex min-h-11 items-center rounded-full border border-primary px-5 font-medium text-primary-ink group-open:hidden">{t.helpBtn}</span>
          </summary>
          <div className="border-t border-border p-4 sm:p-5">
            <RequestForm lang={lang} general bare district={district} className="max-w-xl" />
          </div>
        </details>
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
