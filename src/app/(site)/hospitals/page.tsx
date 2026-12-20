import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowRight, Phone, SearchX, Siren, TriangleAlert, WifiOff } from "lucide-react";
import DoctorSearch from "@/components/doctors/DoctorSearch";
import { LocationPicker, ResultControls, type FilterState } from "@/components/doctors/DoctorFilters";
import HelpFab from "@/components/doctors/HelpFab";
import HospitalCard from "@/components/hospitals/HospitalCard";
import ServiceIcon from "@/components/hospitals/ServiceIcon";
import HealthIcon from "@/components/icons/HealthIcon";
import { getLang } from "@/lib/lang";
import { HOSPITAL_TYPES, isHospitalType, matchServices, searchHospitals, type HospitalSearchResult } from "@/lib/hospitals";
import { isUrgent, matchWithTerms } from "@/lib/specialties";
import { filterSampleHospitals } from "@/content/sampleHospitals";
import { districtLabel, isDistrict, LOCATION_COOKIE } from "@/lib/districts";
import { num } from "@/lib/i18n";

const T = {
  en: {
    metaTitle: "Hospitals & Diagnostic Centres", metaDesc: "Find hospitals, diagnostic centres and clinics near you in Bangladesh. See services, approximate costs and patient reviews, and contact them through the Dukhee team.",
    title: "Hospitals & labs", all: "All", emergency: "24h emergency",
    found: (n: string) => `${n} place${n === "1" ? "" : "s"}`, inArea: (d: string) => `in ${d}`, allBd: "in Bangladesh",
    why: "Why these results", youWrote: "You wrote", service: "service", doctorsFor: "doctors for",
    urgent: "If this is sudden or severe, do not wait — call 999 now or go to the nearest hospital.", call: "Call 999",
    widened: (d: string) => `Nothing in ${d} yet — showing other districts.`,
    noneTitle: "Nothing found", noneText: "Try another word, or let our team find the right place for you.", clear: "Show all",
    sampleNote: "Real hospitals are being verified. These are sample cards — not real hospitals.",
    errTitle: "The list could not load", errText: "Please try again in a little while. For an emergency, call 999.",
  },
  bn: {
    metaTitle: "হাসপাতাল ও ডায়াগনস্টিক সেন্টার", metaDesc: "আপনার এলাকার হাসপাতাল, ডায়াগনস্টিক সেন্টার ও ক্লিনিক খুঁজুন। কী কী সেবা আছে, আনুমানিক খরচ আর রোগীদের রিভিউ দেখুন, দূঃখি টিমের মাধ্যমে যোগাযোগ করুন।",
    title: "হাসপাতাল ও ল্যাব", all: "সব", emergency: "২৪ ঘণ্টা জরুরি",
    found: (n: string) => `${n}টি জায়গা`, inArea: (d: string) => `${d}-এ`, allBd: "সারা দেশে",
    why: "কেন এই ফলাফল", youWrote: "আপনি লিখেছেন", service: "সেবা", doctorsFor: "যেখানে বসেন",
    urgent: "হঠাৎ বা খুব বেশি হলে দেরি করবেন না — এখনই ৯৯৯-এ ফোন করুন বা কাছের হাসপাতালে যান।", call: "৯৯৯-এ ফোন",
    widened: (d: string) => `${d}-এ এখনো কিছু নেই — অন্য জেলার দেখানো হচ্ছে।`,
    noneTitle: "কিছু পাওয়া যায়নি", noneText: "অন্য শব্দ লিখে দেখুন, অথবা আমাদের টিমকে বলুন — আমরা ঠিক জায়গা খুঁজে দেব।", clear: "সব দেখুন",
    sampleNote: "আসল হাসপাতালগুলোর যাচাই চলছে। এগুলো নমুনা কার্ড — আসল হাসপাতাল নয়।",
    errTitle: "তালিকা আনা গেল না", errText: "একটু পরে আবার চেষ্টা করুন। জরুরি হলে ৯৯৯-এ ফোন করুন।",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.metaTitle, description: t.metaDesc };
}

type SP = Promise<Record<string, string | string[] | undefined>>;
const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function HospitalsPage({ searchParams }: { searchParams: SP }) {
  const lang = await getLang();
  const t = T[lang];
  const bn = lang === "bn";
  const sp = await searchParams;

  const q = str(sp.q).trim().slice(0, 100);
  const type = isHospitalType(str(sp.type)) ? str(sp.type) : "";
  const emergency = str(sp.emergency) === "1";
  const sort = str(sp.sort) === "rating" ? "rating" : "best";

  // এলাকা: আগে URL ("all" = সব), না থাকলে মনে রাখা এলাকা (কুকি) — ডাক্তারের পাতার সাথে একই
  const dParam = str(sp.district);
  const remembered = decodeURIComponent((await cookies()).get(LOCATION_COOKIE)?.value ?? "");
  const district = dParam === "all" ? null : isDistrict(dParam) ? dParam : isDistrict(remembered) ? remembered : null;

  const input = { q, near: district, type: type ? (type as "hospital") : null, emergency, sort: sort as "best" | "rating" };
  let res: HospitalSearchResult = await searchHospitals({ ...input, district });
  let widened = false;
  if (res.ok && res.hospitals.length === 0 && district && res.totalPublished > 0) {
    const wider = await searchHospitals({ ...input, district: null });
    if (wider.ok && wider.hospitals.length) { res = wider; widened = true; }
  }

  const state: FilterState = { q, district: district ?? "all", type, emergency: emergency ? "1" : "", sort };
  const keep = { district: dParam || "", type, emergency: emergency ? "1" : "", sort: sort === "best" ? "" : sort };
  const place = district ? districtLabel(district, lang) : null;

  const samples = res.ok && res.totalPublished === 0;
  const sample = samples ? filterSampleHospitals({ q, type, emergency, district, sort }) : null;
  if (sample?.widened) widened = true;
  const shownCount = sample ? sample.list.length : res.ok ? res.hospitals.length : 0;
  const whySv = q ? matchServices(q, 3) : [];
  const whySp = q ? matchWithTerms(q, 2) : [];
  const urgent = isUrgent(q);

  // ধরন/জরুরি পিল — অন্য ফিল্টার রেখে লিংক
  const link = (patch: Record<string, string>) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...keep, q, ...patch })) if (v) p.set(k, v);
    return `/hospitals${p.size ? `?${p}` : ""}`;
  };
  const pill = (on: boolean) => `inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[0.95rem] font-medium transition ${on ? "border-primary bg-primary text-surface" : "border-border bg-surface text-text hover:border-primary"}`;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-6 sm:pt-10">
      <h1 className="text-[1.75rem] font-semibold sm:text-4xl">{t.title}</h1>

      <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_15rem]">
        <DoctorSearch key={q} lang={lang} q={q} keep={keep} hospital />
        <LocationPicker lang={lang} state={state} path="/hospitals" />
      </div>

      <nav aria-label={bn ? "ধরন" : "Type"} className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        <Link href={link({ type: "", emergency: "" })} className={pill(!type && !emergency)}>{t.all}</Link>
        {HOSPITAL_TYPES.map((x) => (
          <Link key={x.key} href={link({ type: type === x.key ? "" : x.key })} aria-current={type === x.key ? "page" : undefined} className={pill(type === x.key)}>
            <HealthIcon name={x.key === "diagnostic" ? "microscope" : x.key === "clinic" ? "clinic" : "hospital"} className={`h-5 w-5 ${type === x.key ? "" : "text-primary-ink"}`} />
            {x.plural[lang]}
          </Link>
        ))}
        <Link href={link({ emergency: emergency ? "" : "1" })} aria-pressed={emergency} className={pill(emergency)}>
          <Siren className={`h-5 w-5 ${emergency ? "" : "text-primary-ink"}`} aria-hidden /> {t.emergency}
        </Link>
      </nav>

      <section data-no-reveal aria-live="polite" className="mt-6">
        {!res.ok ? (
          <StateBox icon={<WifiOff className="h-7 w-7" aria-hidden />} title={t.errTitle} text={t.errText} />
        ) : (
          <>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-semibold">
                {t.found(num(lang, shownCount))}{" "}
                <span className="font-normal text-muted">{widened || !place ? t.allBd : t.inArea(place)}</span>
              </h2>
              <ResultControls lang={lang} state={state} hospital />
            </div>

            {samples && <p className="mb-3 text-sm text-muted">{t.sampleNote}</p>}
            {q && urgent && (
              <p role="alert" className="mb-3 flex flex-wrap items-center gap-3 rounded-card border border-emergency bg-emergency-soft px-4 py-3">
                <TriangleAlert className="h-5 w-5 shrink-0 text-emergency" aria-hidden />
                <span className="min-w-[14rem] flex-1 text-[0.95rem] text-text">{t.urgent}</span>
                <a href="tel:999" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-emergency px-4 font-medium text-surface hover:bg-emergency-hover"><Phone className="h-4 w-4" aria-hidden /> {t.call}</a>
              </p>
            )}
            {q && (whySv.length > 0 || whySp.length > 0) && (
              <div className="mb-3 rounded-card border border-border bg-surface px-4 py-3 text-[0.95rem]">
                <p className="text-sm font-medium text-muted">{t.why}</p>
                <ul className="mt-1 space-y-1">
                  {whySv.map(({ s, term }) => (
                    <li key={s.key} className="flex flex-wrap items-center gap-x-2">
                      <span className="text-muted">{t.youWrote}</span><span className="rounded bg-background px-1.5">“{term}”</span>
                      <ArrowRight className="h-4 w-4 text-muted" aria-hidden />
                      <span className="inline-flex items-center gap-1 font-medium text-primary-ink"><ServiceIcon name={s.key} className="h-4 w-4" /> {bn ? s.bn : s.en}</span>
                      <span className="text-muted">({t.service})</span>
                    </li>
                  ))}
                  {whySp.map(({ s, term }) => (
                    <li key={s.name} className="flex flex-wrap items-center gap-x-2">
                      <span className="text-muted">{t.youWrote}</span><span className="rounded bg-background px-1.5">“{term}”</span>
                      <ArrowRight className="h-4 w-4 text-muted" aria-hidden />
                      <span className="inline-flex items-center gap-1 font-medium text-primary-ink"><HealthIcon name={s.icon} className="h-4 w-4" /> {bn ? s.title.bn : s.title.en}</span>
                      <span className="text-muted">— {t.doctorsFor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {widened && place && <p className="mb-3 text-sm text-muted">{t.widened(place)}</p>}

            {shownCount === 0 ? (
              <StateBox icon={<SearchX className="h-7 w-7" aria-hidden />} title={t.noneTitle} text={t.noneText}>
                <Link href="/hospitals?district=all" className="mt-4 inline-flex min-h-11 items-center rounded-full border border-border px-5 font-semibold text-primary-ink hover:border-primary">{t.clear}</Link>
              </StateBox>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sample
                  ? sample.list.map((h) => <li key={h.id} className="flex min-w-0"><HospitalCard h={h} lang={lang} near={district} sample areaBn={h.area_bn} /></li>)
                  : res.hospitals.map((h) => <li key={h.id} className="flex min-w-0"><HospitalCard h={h} lang={lang} near={district} /></li>)}
              </ul>
            )}
          </>
        )}
      </section>

      {res.ok && <HelpFab lang={lang} district={district} />}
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
