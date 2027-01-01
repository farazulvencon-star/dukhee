import Link from "next/link";
import FinderFilters from "./FinderFilters";
import { doctorName } from "@/components/doctors/DoctorCard";
import { serialDoctors, serialFilters, type DoctorCardData } from "@/lib/doctors";
import { districtLabel } from "@/lib/districts";
import { specialtyLabel } from "@/lib/specialties";
import { num, type Lang } from "@/lib/i18n";

/*
 * সিরিয়াল পাতা: "কোন ডাক্তারের সিরিয়াল?" — জেলা → উপজেলা/এলাকা → বিভাগ দিয়ে published ডাক্তার খোঁজা।
 * "এই ডাক্তারের সিরিয়াল চাই" → ?doctor=<id>#request, ফর্মে সেই ডাক্তার বসে যায়। কোনো ফোন নম্বর দেখানো হয় না।
 * ডাক্তার না থাকলে সৎ লেখা — ভুয়া ডাক্তার নয়; ফর্মে সমস্যা লিখলে টিম খুঁজে দেবে।
 */
const T = {
  en: {
    title: "Which doctor’s serial?", sub: "Choose your district and upazila to see doctors near you. Only doctors added and checked by Dukhee are shown.",
    pick: "Select your district to see doctors.", count: (n: string) => `${n} doctors found`,
    none: "No doctor has been added in this area yet.", noneSub: "Don’t worry — write the problem in the form below, and our team will find a doctor near you.", toForm: "Go to the form",
    error: "The doctor list could not be loaded right now. You can still send a request with the form below.",
    want: "I want this doctor’s serial", profile: "Profile", verified: "BMDC verified", fee: "Fee",
  },
  bn: {
    title: "কোন ডাক্তারের সিরিয়াল?", sub: "জেলা আর উপজেলা বাছুন, আপনার কাছের ডাক্তার দেখুন। শুধু দূঃখিতে যোগ করা ও দেখে নেওয়া ডাক্তার দেখানো হয়।",
    pick: "ডাক্তার দেখতে আগে জেলা বাছুন।", count: (n: string) => `${n} জন ডাক্তার পাওয়া গেছে`,
    none: "এই এলাকায় এখনো কোনো ডাক্তার যোগ হয়নি।", noneSub: "চিন্তা করবেন না — নিচের ফর্মে সমস্যাটা লিখুন, আমাদের টিম আপনার কাছের ডাক্তার খুঁজে দেবে।", toForm: "ফর্মে যান",
    error: "এখন ডাক্তারের তালিকা আনা গেল না। নিচের ফর্মে তবুও অনুরোধ পাঠাতে পারবেন।",
    want: "এই ডাক্তারের সিরিয়াল চাই", profile: "প্রোফাইল", verified: "BMDC যাচাই করা", fee: "ফি",
  },
};

export default async function SerialDoctorFinder({ lang, district, area, specialty, picked }: { lang: Lang; district: string; area: string; specialty: string; picked: number | null }) {
  const t = T[lang];
  const f = district ? await serialFilters(district) : { areas: [], specialties: [] };
  const a = f.areas.includes(area) ? area : "";
  const s = f.specialties.includes(specialty) ? specialty : "";
  const list: DoctorCardData[] | null = district ? await serialDoctors(district, a || null, s || null) : [];
  const qs = (id: number) => { const p = new URLSearchParams(); if (district) p.set("fd", district); if (a) p.set("fa", a); if (s) p.set("fs", s); p.set("doctor", String(id)); return `?${p.toString()}#request`; };

  return (
    <section data-no-reveal id="find" className="mx-auto max-w-6xl scroll-mt-32 px-4 py-14">
      <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{t.title}</h2>
      <p data-reveal className="mt-1 max-w-2xl text-muted">{t.sub}</p>
      <div data-reveal="rise" className="mt-8 rounded-card border border-border bg-surface p-5 shadow-soft sm:p-6">
        <FinderFilters
          lang={lang} district={district} area={a} specialty={s}
          areas={f.areas.map((x) => ({ value: x, label: x }))}
          specialties={f.specialties.map((x) => ({ value: x, label: specialtyLabel(x, lang) }))}
        />
      </div>

      {!district ? (
        <p className="mt-6 text-muted">{t.pick}</p>
      ) : list === null ? (
        <p className="mt-6 text-muted">{t.error}</p>
      ) : list.length === 0 ? (
        <div className="mt-6 rounded-card border border-dashed border-border bg-surface px-6 py-7">
          <p className="font-medium">{t.none}</p>
          <p className="mt-1 text-muted">{t.noneSub}</p>
          <a href="#request" className="mt-4 inline-flex min-h-11 items-center rounded-full border border-primary-ink/30 px-5 font-medium text-primary-ink hover:border-primary-ink">{t.toForm}</a>
        </div>
      ) : (
        <>
          <p className="mt-6 text-[0.95rem] text-muted">{t.count(num(lang, list.length))} · {districtLabel(district, lang)}{a ? ` · ${a}` : ""}</p>
          <ul data-stagger className="mt-3 divide-y divide-border border-y border-border">
            {list.map((d) => (
              <li key={d.id} className={`flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between ${picked === d.id ? "bg-primary-soft/40 px-3" : ""}`}>
                <div className="min-w-0">
                  <p className="text-lg font-medium">{doctorName(d, lang)}</p>
                  <p className="text-[0.95rem] text-primary-ink">{specialtyLabel(d.specialty, lang)}{d.verified ? ` · ${t.verified}` : ""}</p>
                  <p className="mt-1 text-[0.95rem] text-muted">
                    {[d.degrees, [d.area, districtLabel(d.district, lang)].filter(Boolean).join(", "), d.hospital ?? d.chamber].filter(Boolean).join(" · ")}
                  </p>
                  {d.fee != null && <p className="mt-1 text-[0.95rem] text-muted">{t.fee}: ৳{num(lang, d.fee.toLocaleString("en-US"))}</p>}
                </div>
                <div className="flex shrink-0 gap-2">
                  <Link href={`/doctors/${d.id}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-5 text-[0.95rem] font-medium text-text hover:border-primary-ink hover:text-primary-ink">{t.profile}</Link>
                  <a href={qs(d.id)} className="inline-flex min-h-11 items-center rounded-full bg-primary-ink px-5 text-[0.95rem] font-medium text-surface hover:bg-text">{t.want}</a>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
