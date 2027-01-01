import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ChevronDown } from "lucide-react";
import NurseForm from "@/components/nurses/NurseForm";
import HospitalNurseForm from "@/components/nurses/HospitalNurseForm";
import { getLang } from "@/lib/lang";
import { isDistrict, LOCATION_COOKIE } from "@/lib/districts";
import { num } from "@/lib/i18n";

/*
 * নার্স ও হোম কেয়ার পাতা (২০২৭-০১-০১, দ্বিতীয় নকশা) — ছবি/আইকন/ইমোজি ছাড়া, শুধু লেখা, নম্বর আর পাতলা দাগে সাজানো;
 * পুরো চওড়া; সেবায় চাপলে ফর্মে সেই সেবা বাছাই হয়ে যায় (?service=…#request); ফর্ম ৪ ধাপের।
 * এখনো কোনো নার্সের তালিকা/দাম নেই — ভুয়া তথ্য নয়। টাকা নেওয়া নয়। অনুরোধ nurse_requests-এ যায়।
 */
const T = {
  en: {
    metaTitle: "Nurse & Home Care", metaDesc: "Need a nurse or carer at home? Tell the Dukhee team — elderly care, care after an operation, injections and dressing, bedridden patients, mother and newborn care.",
    title: "Nurse & home care", sub: "Care for your loved one at home. Tell us what the patient needs — our team calls you and helps find a suitable nurse or carer.",
    ask: "Ask for a nurse", forHosp: "Nurses for hospitals",
    facts: ["Request from any of the 64 districts", "Our team calls you back", "No payment on this site"],
    servicesT: "Care we can help with", pickS: "Tap one to start your request",
    services: [
      { t: "Elderly care", d: "Daily help for older parents — bathing, food, medicine on time." },
      { t: "After an operation", d: "Wound care, medicine and rest at home after hospital." },
      { t: "Injection, saline, dressing", d: "A trained nurse comes home for short tasks." },
      { t: "Bedridden patient", d: "Turning, feeding tube, catheter and keeping the bed clean." },
      { t: "Mother & newborn", d: "Help for a new mother and baby in the first weeks." },
      { t: "Patient attendant", d: "Someone to stay with the patient at home or in hospital." },
    ],
    stepsT: "How it works",
    steps: [{ t: "You send a request", d: "What care, for how long, where" }, { t: "We call you", d: "We understand the patient’s needs" }, { t: "Care starts", d: "Agree on hours and fee before starting" }],
    formT: "Ask our team for a nurse", formS: "Four short steps. Takes about a minute.",
    hospT: "Nurses for hospitals and clinics", hospS: "Short of nurses? We help hospitals, clinics and diagnostic centres find nurses — for a few days, monthly, or as permanent staff.",
    hospPoints: [{ t: "Any ward", d: "General ward, ICU/CCU, operation theatre, emergency" }, { t: "Day or night", d: "Day shift, night duty or 24-hour cover" }, { t: "Short or long term", d: "A few days, monthly, or permanent staff" }],
    hospFormT: "Tell us what your hospital needs",
    infoT: "Good to know",
    checkT: "Before care starts", check: ["Ask to see the nurse’s certificate or BNMC registration", "Agree on working hours and the fee", "Show the doctor’s prescription and reports"],
    feeT: "About the fee", fee: ["Fee depends on the care, hours and number of days", "24-hour care costs more than a few hours", "Pay only for the agreed work, and ask for a receipt"],
    homeT: "At home, keep ready", home: ["Medicines and the prescription in one place", "A clean bed and a place for the carer to rest", "Family phone numbers written down"],
    faqT: "Questions",
    faq: [
      { q: "Is Dukhee a nursing agency?", a: "No. We help you find a suitable nurse or carer near you. Hours and fee are agreed between you and the nurse or agency." },
      { q: "Is a nurse and a carer the same?", a: "No. A nurse is trained for medical work like injections, saline and dressing. A carer or attendant helps with daily needs like bathing, food and moving." },
      { q: "Does the request cost money?", a: "No. Sending a request is free, and no payment is taken on this site." },
    ],
    joinT: "Are you a nurse or carer?", joinS: "Soon you can join Dukhee so families near you can find you.", join: "Join as a provider",
  },
  bn: {
    metaTitle: "নার্স ও হোম কেয়ার", metaDesc: "বাসায় নার্স বা কেয়ারগিভার লাগবে? দূঃখি টিমকে জানান — বয়স্কদের যত্ন, অপারেশনের পরের যত্ন, ইনজেকশন-ড্রেসিং, শয্যাশায়ী রোগী, মা ও নবজাতকের যত্ন।",
    title: "নার্স ও হোম কেয়ার", sub: "প্রিয় মানুষের যত্ন হোক বাসাতেই। রোগীর কী লাগবে জানান — আমাদের টিম ফোন করে উপযুক্ত নার্স বা কেয়ারগিভার খুঁজে দিতে সাহায্য করবে।",
    ask: "নার্স চাই", forHosp: "হাসপাতালের জন্য নার্স",
    facts: ["৬৪ জেলা থেকেই অনুরোধ করা যায়", "আমাদের টিম আপনাকে ফোন করে", "এই সাইটে কোনো টাকা লাগে না"],
    servicesT: "যেসব সেবায় সাহায্য করি", pickS: "যেটা লাগবে চাপুন, অনুরোধ সেখান থেকেই শুরু হবে",
    services: [
      { t: "বয়স্কদের যত্ন", d: "বাবা-মায়ের প্রতিদিনের কাজে সাহায্য — গোসল, খাবার, সময়মতো ওষুধ।" },
      { t: "অপারেশনের পরে", d: "হাসপাতাল থেকে ফেরার পর বাসায় ক্ষতের যত্ন, ওষুধ আর বিশ্রাম।" },
      { t: "ইনজেকশন, স্যালাইন, ড্রেসিং", d: "ছোট কাজের জন্য প্রশিক্ষিত নার্স বাসায় আসবেন।" },
      { t: "শয্যাশায়ী রোগী", d: "পাশ ফেরানো, নলে খাবার, ক্যাথেটার আর বিছানা পরিষ্কার রাখা।" },
      { t: "মা ও নবজাতক", d: "প্রথম কয়েক সপ্তাহে নতুন মা আর শিশুর যত্নে সাহায্য।" },
      { t: "রোগীর সহকারী", d: "বাসায় বা হাসপাতালে রোগীর পাশে থাকার মানুষ।" },
    ],
    stepsT: "কীভাবে কাজ করে",
    steps: [{ t: "অনুরোধ পাঠান", d: "কেমন সেবা, কতক্ষণ, কোথায়" }, { t: "আমরা ফোন করি", d: "রোগীর কী লাগবে ভালো করে বুঝি" }, { t: "সেবা শুরু", d: "শুরুর আগে সময় আর খরচ ঠিক করে নিন" }],
    formT: "টিমকে নার্সের কথা জানান", formS: "চারটা ছোট ধাপ, এক মিনিটের মতো লাগবে।",
    hospT: "হাসপাতাল ও ক্লিনিকের জন্য নার্স", hospS: "নার্সের ঘাটতি? হাসপাতাল, ক্লিনিক আর ডায়াগনস্টিক সেন্টারের জন্য আমরা নার্স খুঁজে দিতে সাহায্য করি — কয়েক দিন, মাসিক বা স্থায়ী কর্মী হিসেবে।",
    hospPoints: [{ t: "যেকোনো ওয়ার্ডে", d: "সাধারণ ওয়ার্ড, আইসিইউ/সিসিইউ, অপারেশন থিয়েটার, ইমার্জেন্সি" }, { t: "দিনে বা রাতে", d: "দিনের শিফট, রাতের ডিউটি বা ২৪ ঘণ্টা" }, { t: "অল্প বা লম্বা সময়", d: "কয়েক দিন, মাসিক বা স্থায়ী কর্মী" }],
    hospFormT: "আপনার হাসপাতালের কী লাগবে জানান",
    infoT: "জেনে রাখুন",
    checkT: "সেবা শুরুর আগে", check: ["নার্সের সার্টিফিকেট বা নার্সিং কাউন্সিলের (BNMC) নিবন্ধন দেখতে চান", "কাজের সময় আর খরচ আগেই ঠিক করুন", "ডাক্তারের প্রেসক্রিপশন আর রিপোর্ট দেখান"],
    feeT: "খরচ নিয়ে", fee: ["খরচ নির্ভর করে সেবার ধরন, সময় আর কত দিন তার উপর", "২৪ ঘণ্টার সেবার খরচ কয়েক ঘণ্টার চেয়ে বেশি", "ঠিক করা কাজের টাকাই দিন, রসিদ চেয়ে নিন"],
    homeT: "বাসায় তৈরি রাখুন", home: ["ওষুধ আর প্রেসক্রিপশন এক জায়গায়", "পরিষ্কার বিছানা, কেয়ারগিভারের বিশ্রামের জায়গা", "পরিবারের লোকের ফোন নম্বর লিখে রাখুন"],
    faqT: "প্রশ্ন ও উত্তর",
    faq: [
      { q: "দূঃখি কি নার্সিং এজেন্সি?", a: "না। আমরা আপনার কাছের উপযুক্ত নার্স বা কেয়ারগিভার খুঁজে দিতে সাহায্য করি। সময় আর খরচ আপনার ও নার্স বা এজেন্সির মধ্যে ঠিক হয়।" },
      { q: "নার্স আর কেয়ারগিভার কি এক?", a: "না। নার্স চিকিৎসার কাজে প্রশিক্ষিত — ইনজেকশন, স্যালাইন, ড্রেসিং। কেয়ারগিভার বা সহকারী প্রতিদিনের কাজে সাহায্য করেন — গোসল, খাবার, চলাফেরা।" },
      { q: "অনুরোধ পাঠাতে কি টাকা লাগে?", a: "না। অনুরোধ পাঠানো ফ্রি, এই সাইটে কোনো টাকা নেওয়া হয় না।" },
    ],
    joinT: "আপনি কি নার্স বা কেয়ারগিভার?", joinS: "শীঘ্রই দূঃখিতে যোগ দিতে পারবেন, যাতে কাছের পরিবার আপনাকে খুঁজে পায়।", join: "সেবাদাতা হিসেবে যোগ দিন",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.metaTitle, description: t.metaDesc };
}

const SERVICE_KEYS = ["elderly", "postop", "injection", "bedridden", "mother_baby", "attendant"];
const W = "mx-auto max-w-6xl px-4";
type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function NursesPage({ searchParams }: { searchParams: SP }) {
  const lang = await getLang();
  const t = T[lang];
  const sp = await searchParams;
  const raw = Array.isArray(sp.service) ? sp.service[0] : sp.service;
  const service = raw && SERVICE_KEYS.includes(raw) ? raw : null;
  const saved = (await cookies()).get(LOCATION_COOKIE)?.value ?? "";
  const district = isDistrict(saved) ? saved : null;
  const infos = [
    { title: t.checkT, list: t.check },
    { title: t.feeT, list: t.fee },
    { title: t.homeT, list: t.home },
  ];
  const n2 = (i: number) => num(lang, String(i + 1).padStart(2, "0"));

  return (
    <div>
      {/* ১. মাথা — হালকা টিল আভা, বড় লেখা */}
      <section className="border-b border-border bg-[linear-gradient(180deg,var(--color-primary-soft)_0%,var(--color-surface)_100%)]">
        <div className={`${W} py-14 sm:py-20`}>
          <p className="text-sm tracking-wide text-primary-ink">{lang === "bn" ? "দূঃখি হোম কেয়ার" : "Dukhee Home Care"}</p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-medium leading-tight tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{t.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#request" className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary-ink px-9 font-medium text-surface transition hover:bg-text">{t.ask}</a>
            <a href="#hospitals" className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary-ink/30 bg-surface px-7 font-medium text-primary-ink transition hover:border-primary-ink">{t.forHosp}</a>
          </div>
          <dl className="mt-12 grid gap-6 sm:grid-cols-3">
            {t.facts.map((f, i) => (
              <div key={f} className="border-t border-border pt-4">
                <dt className="font-heading text-sm text-primary-ink">{n2(i)}</dt>
                <dd className="mt-1 text-[0.95rem] text-text/80">{f}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ২. সেবা — নম্বর আর দাগে, চাপলে ফর্মে বাছাই */}
      <section data-no-reveal className={`${W} py-14`}>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="font-heading text-2xl font-medium sm:text-3xl">{t.servicesT}</h2>
          <p className="text-[0.95rem] text-muted">{t.pickS}</p>
        </div>
        <ul data-stagger className="mt-8 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {t.services.map((x, i) => (
            <li key={x.t} className="bg-surface">
              <a href={`?service=${SERVICE_KEYS[i]}#request`} className="group flex h-full gap-4 p-5 transition hover:bg-primary-soft/50 sm:p-6">
                <span className="font-heading text-sm text-muted">{n2(i)}</span>
                <span className="min-w-0">
                  <span className="block font-medium transition group-hover:text-primary-ink">{x.t}</span>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{x.d}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* ৩. কীভাবে কাজ করে */}
      <section data-no-reveal className="border-y border-border bg-surface">
        <div className={`${W} py-14`}>
          <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{t.stepsT}</h2>
          <ol data-stagger className="mt-8 grid gap-8 sm:grid-cols-3">
            {t.steps.map((s, i) => (
              <li key={s.t} className="draw-line draw-line-primary pt-4">
                <p className="font-heading text-sm text-primary-ink">{n2(i)}</p>
                <p className="mt-1 text-lg font-medium">{s.t}</p>
                <p className="mt-1 text-[0.95rem] text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ৪. ফর্ম — ৪ ধাপ */}
      <section data-no-reveal id="request" className={`${W} scroll-mt-40 py-14`}>
        <div className="mx-auto max-w-4xl">
          <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{t.formT}</h2>
          <p data-reveal className="mt-1 text-muted">{t.formS}</p>
          <div data-reveal="rise" className="mt-8 rounded-card border border-border bg-surface p-5 shadow-soft sm:p-8">
            <NurseForm key={service ?? "none"} lang={lang} district={district} service={service} />
          </div>
        </div>
      </section>

      {/* ৫. হাসপাতাল ও ক্লিনিকের জন্য — আলাদা অংশ */}
      <section data-no-reveal id="hospitals" className="scroll-mt-32 border-t border-border bg-surface">
        <div className={`${W} py-14`}>
          <p data-reveal className="text-sm tracking-wide text-primary-ink">{lang === "bn" ? "প্রতিষ্ঠানের জন্য" : "For institutions"}</p>
          <h2 data-reveal className="mt-2 max-w-3xl font-heading text-2xl font-medium sm:text-3xl">{t.hospT}</h2>
          <p data-reveal className="mt-3 max-w-2xl leading-relaxed text-muted">{t.hospS}</p>
          <dl data-stagger className="mt-8 grid gap-6 sm:grid-cols-3">
            {t.hospPoints.map((x, i) => (
              <div key={x.t} className="draw-line pt-4">
                <dt className="font-heading text-sm text-primary-ink">{n2(i)}</dt>
                <dd className="mt-1 font-medium">{x.t}</dd>
                <dd className="mt-1 text-[0.95rem] text-muted">{x.d}</dd>
              </div>
            ))}
          </dl>
          <div data-reveal="rise" className="mt-10 rounded-card border border-border bg-background p-5 sm:p-8">
            <h3 className="font-heading text-xl font-medium">{t.hospFormT}</h3>
            <div className="mt-6"><HospitalNurseForm lang={lang} /></div>
          </div>
        </div>
      </section>

      {/* ৬. জেনে রাখুন — তিন ভাগ, বাক্স নয় */}
      <section data-no-reveal className="border-t border-border">
        <div className={`${W} py-14`}>
          <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{t.infoT}</h2>
          <div data-stagger className="mt-8 grid gap-10 md:grid-cols-3">
            {infos.map(({ title, list }) => (
              <div key={title}>
                <h3 className="border-b border-border pb-3 font-medium">{title}</h3>
                <ul className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-muted">
                  {list.map((s) => <li key={s} className="flex gap-3"><span aria-hidden className="mt-[0.7rem] h-px w-3 shrink-0 bg-primary" />{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ৭. প্রশ্ন ও উত্তর + সেবাদাতা */}
      <section data-no-reveal className="border-t border-border bg-surface"><div className={`${W} py-14`}>
        <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{t.faqT}</h2>
          <div data-stagger className="divide-y divide-border border-y border-border">
            {t.faq.map((f) => (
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
            <p className="font-heading text-lg font-medium">{t.joinT}</p>
            <p className="mt-1 text-[0.95rem] text-text/75">{t.joinS}</p>
          </div>
          <Link href="/join" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-surface px-7 font-medium text-primary-ink transition hover:bg-primary-ink hover:text-surface">{t.join}</Link>
        </div>
      </div></section>
    </div>
  );
}
