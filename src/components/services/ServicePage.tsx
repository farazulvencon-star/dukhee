import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ChevronDown } from "lucide-react";
import ServiceRequestForm, { type PickedDoctor } from "./ServiceRequestForm";
import SerialDoctorFinder from "./SerialDoctorFinder";
import MedicineShop from "@/components/medicine/MedicineShop";
import CartBar from "@/components/medicine/CartBar";
import { doctorName } from "@/components/doctors/DoctorCard";
import { serialDoctor } from "@/lib/doctors";
import { specialtyLabel } from "@/lib/specialties";
import { getLang } from "@/lib/lang";
import { districtLabel, isDistrict, LOCATION_COOKIE } from "@/lib/districts";
import { num } from "@/lib/i18n";
import { SERVICE_CHOICES, SERVICE_TEXT, type ServiceKey } from "@/lib/serviceConfig";

/*
 * সেবার পাতা (সিরিয়াল, ল্যাব টেস্ট, মা ও শিশু, ফিজিওথেরাপি, মেডিকেল ক্যাম্প) — নার্স পাতার নকশা, ফন্ট, কাঠামো আর
 * অ্যানিমেশন হুবহু (ইউজারের সিদ্ধান্ত): আইকন/ইমোজি নেই, নম্বর আর পাতলা দাগ। সব লেখা src/lib/serviceConfig.ts-এ।
 * ক্রম: মাথা → কী কী (চাপলে ফর্মে বাছাই, ?choice=) → কীভাবে কাজ করে → ৪ ধাপের ফর্ম → কাদের জন্য → জেনে রাখুন → প্রশ্ন → সেবাদাতা।
 */
type SP = Promise<Record<string, string | string[] | undefined>>;

// ডাক্তারের বিভাগ → সিরিয়াল ফর্মের ধাপ ১-এর বাছাই
const specialtyChoice = (sp: string) =>
  ["Internal Medicine", "General Physician", "Family Medicine", "Endocrinology", "Gastroenterology", "Nephrology"].includes(sp) ? "medicine"
  : sp === "Pediatrics" ? "child" : sp === "Gynaecology & Obstetrics" ? "gyne" : sp === "Cardiology" ? "heart"
  : ["Orthopedics", "Rheumatology", "Physical Medicine"].includes(sp) ? "bone" : "other";
const W = "mx-auto max-w-6xl px-4";

export function serviceMetadata(key: ServiceKey) {
  return async function generateMetadata(): Promise<Metadata> {
    const s = SERVICE_TEXT[key][await getLang()];
    return { title: s.metaTitle, description: s.metaDesc };
  };
}

export function servicePage(key: ServiceKey) {
  return async function ServicePage({ searchParams }: { searchParams: SP }) {
    const lang = await getLang();
    const s = SERVICE_TEXT[key][lang];
    const sp = await searchParams;
    const one = (k: string) => { const v = sp[k]; return (Array.isArray(v) ? v[0] : v) ?? ""; };
    const raw = one("choice");
    let choice = raw && SERVICE_CHOICES[key].includes(raw) ? raw : null;
    const saved = (await cookies()).get(LOCATION_COOKIE)?.value ?? "";
    // সিরিয়াল: খোঁজের জেলা (?fd=) আগে, না থাকলে হেডারে বাছাই করা এলাকা
    const fd = isDistrict(one("fd")) ? one("fd") : "";
    const district = fd || (isDistrict(saved) ? saved : null);
    let picked: PickedDoctor | null = null;
    const doctorId = key === "serial" ? Number(one("doctor")) : 0;
    if (doctorId > 0) {
      const d = await serialDoctor(doctorId);
      if (d) {
        const where = [d.area, districtLabel(d.district, lang)].filter(Boolean).join(", ");
        picked = { id: d.id, name: doctorName(d, lang), sub: [specialtyLabel(d.specialty, lang), where, d.hospital ?? d.chamber].filter(Boolean).join(" · "), place: [doctorName(d, lang), d.hospital ?? d.chamber].filter(Boolean).join(", ") };
        choice = choice ?? specialtyChoice(d.specialty);
      }
    }
    const n2 = (i: number) => num(lang, String(i + 1).padStart(2, "0"));
    const secondHref = key === "serial" ? "#find" : key === "consult" ? "/doctors" : key === "medicine" ? "#request" : "#list";
    const askHref = key === "medicine" ? "#shop" : "#request";
    const campNote = lang === "bn" ? { t: "আসন্ন ক্যাম্প", d: "এখনো কোনো ক্যাম্প ঘোষণা হয়নি। তারিখ ঠিক হলে এখানে জানানো হবে।" } : { t: "Upcoming camps", d: "No camp has been announced yet. Dates will be shown here once fixed." };
    const pickNote = lang === "bn" ? "বাছাই করা হয়েছে" : "Chosen";

    return (
      <div>
        {/* ১. মাথা */}
        <section className="border-b border-border bg-[linear-gradient(180deg,var(--color-primary-soft)_0%,var(--color-surface)_100%)]">
          <div className={`${W} py-14 sm:py-20`}>
            <p className="text-sm tracking-wide text-primary-ink">{s.eyebrow}</p>
            <h1 className="mt-3 max-w-3xl font-heading text-4xl font-medium leading-tight tracking-tight sm:text-5xl">{s.title}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{s.sub}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={askHref} className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary-ink px-9 font-medium text-surface transition hover:bg-text">{s.ask}</a>
              <Link href={secondHref} className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary-ink/30 bg-surface px-7 font-medium text-primary-ink transition hover:border-primary-ink">{s.second}</Link>
            </div>
            <dl className="mt-12 grid gap-6 sm:grid-cols-3">
              {s.facts.map((f, i) => (
                <div key={f} className="border-t border-border pt-4">
                  <dt className="font-heading text-sm text-primary-ink">{n2(i)}</dt>
                  <dd className="mt-1 text-[0.95rem] text-text/80">{f}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* সিরিয়াল: নির্দিষ্ট ডাক্তার খোঁজা (জেলা → উপজেলা → বিভাগ) */}
        {key === "serial" && <SerialDoctorFinder lang={lang} district={fd || (isDistrict(saved) ? saved : "")} area={one("fa")} specialty={one("fs")} picked={picked?.id ?? null} />}

        {/* ওষুধ: দোকান (খোঁজ, বিভাগ, কার্ট) */}
        {key === "medicine" && <MedicineShop lang={lang} q={one("q").slice(0, 80)} cat={one("cat")} page={Math.max(1, Math.min(500, Number(one("page")) || 1))} />}
        {key === "medicine" && <CartBar lang={lang} />}

        {/* ২. কী কী — চাপলে ফর্মে বাছাই (ওষুধে দোকানই সেই কাজ করে, তাই বাদ) */}
        {key !== "medicine" && <section data-no-reveal id="list" className={`${W} scroll-mt-32 py-14`}>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="font-heading text-2xl font-medium sm:text-3xl">{s.listT}</h2>
            <p className="text-[0.95rem] text-muted">{s.listS}</p>
          </div>
          <ul data-stagger className="mt-8 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CHOICES[key].map((k, i) => (
              <li key={k} className="bg-surface">
                <a href={`?choice=${k}#request`} className="group flex h-full gap-4 p-5 transition hover:bg-primary-soft/50 sm:p-6">
                  <span className="font-heading text-sm text-muted">{n2(i)}</span>
                  <span className="min-w-0">
                    <span className="block font-medium transition group-hover:text-primary-ink">{s.choices[k].t}</span>
                    <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{s.choices[k].d}</span>
                    {choice === k && <span className="mt-2 block text-sm text-primary-ink">{pickNote}</span>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>}

        {/* ক্যাম্প: আসন্ন ক্যাম্প — বানানো তারিখ নয় */}
        {key === "camp" && (
          <section data-no-reveal className={`${W} pb-14`}>
            <div data-reveal className="rounded-card border border-dashed border-border bg-surface px-6 py-8">
              <p className="font-heading text-xl font-medium">{campNote.t}</p>
              <p className="mt-1 text-muted">{campNote.d}</p>
            </div>
          </section>
        )}

        {/* ৩. কীভাবে কাজ করে */}
        <section data-no-reveal className="border-y border-border bg-surface">
          <div className={`${W} py-14`}>
            <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{lang === "bn" ? "কীভাবে কাজ করে" : "How it works"}</h2>
            <ol data-stagger className="mt-8 grid gap-8 sm:grid-cols-3">
              {s.steps.map((x, i) => (
                <li key={x.t} className="draw-line draw-line-primary pt-4">
                  <p className="font-heading text-sm text-primary-ink">{n2(i)}</p>
                  <p className="mt-1 text-lg font-medium">{x.t}</p>
                  <p className="mt-1 text-[0.95rem] text-muted">{x.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ৪. ফর্ম — ৪ ধাপ */}
        <section data-no-reveal id="request" className={`${W} scroll-mt-40 py-14`}>
          <div className="mx-auto max-w-4xl">
            <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{s.formT}</h2>
            <p data-reveal className="mt-1 text-muted">{s.formS}</p>
            <div data-reveal="rise" className="mt-8 rounded-card border border-border bg-surface p-5 shadow-soft sm:p-8">
              <ServiceRequestForm key={`${choice ?? "none"}-${picked?.id ?? 0}`} lang={lang} serviceKey={key} district={district} choice={choice} doctor={picked} />
            </div>
          </div>
        </section>

        {/* ৫. কাদের জন্য */}
        <section data-no-reveal className="border-t border-border bg-surface">
          <div className={`${W} py-14`}>
            <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{s.forT}</h2>
            <dl data-stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {s.forList.map((x, i) => (
                <div key={x.t} className="draw-line pt-4">
                  <dt className="font-heading text-sm text-primary-ink">{n2(i)}</dt>
                  <dd className="mt-1 font-medium">{x.t}</dd>
                  <dd className="mt-1 text-[0.95rem] text-muted">{x.d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ৬. জেনে রাখুন */}
        <section data-no-reveal className="border-t border-border">
          <div className={`${W} py-14`}>
            <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{s.infoT}</h2>
            <div data-stagger className="mt-8 grid gap-10 md:grid-cols-3">
              {s.info.map(({ t: title, list }) => (
                <div key={title}>
                  <h3 className="border-b border-border pb-3 font-medium">{title}</h3>
                  <ul className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-muted">
                    {list.map((x) => <li key={x} className="flex gap-3"><span aria-hidden className="mt-[0.7rem] h-px w-3 shrink-0 bg-primary" />{x}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ৭. প্রশ্ন ও উত্তর + সেবাদাতা */}
        <section data-no-reveal className="border-t border-border bg-surface"><div className={`${W} py-14`}>
          <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
            <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{s.faqT}</h2>
            <div data-stagger className="divide-y divide-border border-y border-border">
              {s.faq.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-muted transition group-open:rotate-180" aria-hidden />
                  </summary>
                  <p className="pb-5 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div data-reveal="rise" className="mt-14 flex flex-col gap-4 rounded-card bg-primary-soft px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="font-heading text-lg font-medium">{s.joinT}</p>
              <p className="mt-1 text-[0.95rem] text-text/75">{s.joinS}</p>
            </div>
            <Link href="/join" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-surface px-7 font-medium text-primary-ink transition hover:bg-primary-ink hover:text-surface">{s.join}</Link>
          </div>
        </div></section>
      </div>
    );
  };
}
