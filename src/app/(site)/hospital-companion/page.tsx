import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ChevronDown } from "lucide-react";
import CompanionForm from "@/components/companion/CompanionForm";
import { getLang } from "@/lib/lang";
import { isDistrict, LOCATION_COOKIE } from "@/lib/districts";
import { num } from "@/lib/i18n";

/*
 * হাসপাতাল সঙ্গী পাতা (২০২৭-০১-০১) — নার্স পাতার নকশা, কাঠামো, ফন্ট আর অ্যানিমেশন হুবহু (ইউজারের সিদ্ধান্ত):
 * আইকন/ইমোজি নেই, নম্বর আর পাতলা দাগ; ফর্ম ৪ ধাপের (?service=<help>#request দিলে আগে থেকে বাছাই)।
 * সঙ্গী চিকিৎসা দেন না; কোনো দাম/তালিকা নেই — ভুয়া তথ্য নয়। টাকা নেওয়া নয়। অনুরোধ companion_requests-এ যায়।
 */
const T = {
  en: {
    metaTitle: "Hospital Companion", metaDesc: "A Dukhee companion stays with elderly and village patients at the hospital — ticket, serial, tests, reports and the doctor visit.",
    eyebrow: "Dukhee Hospital Companion", title: "Hospital companion", sub: "No one to go with your parent to the hospital? Our companion stays beside the patient all day — ticket, serial, tests, reports and the doctor visit.",
    ask: "Ask for a companion", second: "What the companion does",
    facts: ["For elderly and village patients", "Family gets updates by phone", "No payment on this site"],
    servicesT: "What the companion does", pickS: "A companion helps — but does not give treatment",
    services: [
      { t: "Ticket and serial", d: "Gets the ticket and waits in the queue for the patient." },
      { t: "With the doctor", d: "Goes in with the patient and helps explain the problem." },
      { t: "Tests and reports", d: "Takes the patient to each counter and collects the reports." },
      { t: "Walking and wheelchair", d: "Helps the patient move safely between floors and rooms." },
      { t: "Explains the prescription", d: "Repeats the doctor’s advice slowly so nothing is missed." },
      { t: "Updates the family", d: "Calls the family during the visit and after it ends." },
    ],
    forT: "Who it is for",
    forList: [{ t: "Elderly parents", d: "When children work or live far away" }, { t: "Patients from villages", d: "Who don’t know the big hospital" }, { t: "Families living abroad", d: "Book for parents back home" }, { t: "Anyone going alone", d: "No one free to go with them" }],
    stepsT: "How it works",
    steps: [{ t: "You send a request", d: "Which day, which hospital, what help" }, { t: "We call you", d: "We fix the time and the companion" }, { t: "The companion comes", d: "Meets the patient and stays until the end" }],
    formT: "Ask our team for a companion", formS: "Four short steps. Takes about a minute.",
    infoT: "Good to know",
    checkT: "Before the day", check: ["Keep old prescriptions, reports and the NID together", "Tell us the doctor’s name and serial time if you have it", "Keep a family phone number switched on"],
    feeT: "About the fee", fee: ["Fee depends on hours and the kind of help", "A whole day costs more than one doctor visit", "Agree on the fee before the day, and ask for a receipt"],
    homeT: "The companion will not", home: ["Give medicine or any treatment", "Take decisions in place of the family", "Keep the patient’s money or valuables"],
    faqT: "Questions",
    faq: [
      { q: "Is the companion a nurse or doctor?", a: "No. A companion helps with the hospital work and stays beside the patient. Treatment is given only by the hospital’s doctors and nurses." },
      { q: "Can I book for my parents from abroad?", a: "Yes. Send the request with your number; our team will call you and keep you updated during the visit." },
      { q: "Does the request cost money?", a: "No. Sending a request is free, and no payment is taken on this site." },
    ],
    joinT: "Want to work as a companion?", joinS: "Soon you can join Dukhee and help patients in your area.", join: "Join as a provider",
  },
  bn: {
    metaTitle: "হাসপাতাল সঙ্গী", metaDesc: "বয়স্ক আর গ্রামের রোগীর সাথে দূঃখির সঙ্গী সারাদিন হাসপাতালে থাকেন — টিকিট, সিরিয়াল, টেস্ট, রিপোর্ট থেকে ডাক্তার দেখানো পর্যন্ত।",
    eyebrow: "দূঃখি হাসপাতাল সঙ্গী", title: "হাসপাতাল সঙ্গী", sub: "বাবা-মাকে নিয়ে হাসপাতালে যাওয়ার কেউ নেই? আমাদের সঙ্গী সারাদিন রোগীর পাশে থাকবেন — টিকিট, সিরিয়াল, টেস্ট, রিপোর্ট থেকে ডাক্তার দেখানো পর্যন্ত।",
    ask: "সঙ্গী চাই", second: "সঙ্গী কী কী করেন",
    facts: ["বয়স্ক আর গ্রামের রোগীর জন্য", "পরিবার ফোনে খবর পায়", "এই সাইটে কোনো টাকা লাগে না"],
    servicesT: "সঙ্গী কী কী করেন", pickS: "সঙ্গী সাহায্য করেন — চিকিৎসা দেন না",
    services: [
      { t: "টিকিট আর সিরিয়াল", d: "টিকিট কাটেন, রোগীর হয়ে লাইনে দাঁড়ান।" },
      { t: "ডাক্তারের কাছে", d: "রোগীর সাথে ভেতরে যান, সমস্যা বুঝিয়ে বলতে সাহায্য করেন।" },
      { t: "টেস্ট আর রিপোর্ট", d: "প্রতিটা কাউন্টারে নিয়ে যান, রিপোর্ট তুলে আনেন।" },
      { t: "চলাফেরা আর হুইলচেয়ার", d: "এক তলা থেকে আরেক তলায় নিরাপদে নিয়ে যান।" },
      { t: "প্রেসক্রিপশন বোঝানো", d: "ডাক্তারের কথা ধীরে ধীরে আবার বুঝিয়ে দেন, যাতে কিছু বাদ না যায়।" },
      { t: "পরিবারকে খবর", d: "হাসপাতালে থাকতে আর শেষে পরিবারকে ফোনে জানান।" },
    ],
    forT: "কাদের জন্য",
    forList: [{ t: "বয়স্ক বাবা-মা", d: "ছেলেমেয়ে কাজে বা দূরে থাকলে" }, { t: "গ্রামের রোগী", d: "যারা বড় হাসপাতাল চেনেন না" }, { t: "প্রবাসী পরিবার", d: "দেশে থাকা বাবা-মায়ের জন্য" }, { t: "যিনি একা যাচ্ছেন", d: "সাথে যাওয়ার মতো কেউ নেই" }],
    stepsT: "কীভাবে কাজ করে",
    steps: [{ t: "অনুরোধ পাঠান", d: "কোন দিন, কোন হাসপাতাল, কী সাহায্য" }, { t: "আমরা ফোন করি", d: "সময় আর সঙ্গী ঠিক করি" }, { t: "সঙ্গী আসেন", d: "রোগীর সাথে দেখা করে শেষ পর্যন্ত থাকেন" }],
    formT: "টিমকে সঙ্গীর কথা জানান", formS: "চারটা ছোট ধাপ, এক মিনিটের মতো লাগবে।",
    infoT: "জেনে রাখুন",
    checkT: "যাওয়ার আগে", check: ["পুরনো প্রেসক্রিপশন, রিপোর্ট আর এনআইডি একসাথে রাখুন", "ডাক্তারের নাম আর সিরিয়ালের সময় জানা থাকলে আমাদের বলুন", "পরিবারের একটা ফোন নম্বর খোলা রাখুন"],
    feeT: "খরচ নিয়ে", fee: ["খরচ নির্ভর করে সময় আর কী সাহায্য লাগবে তার উপর", "সারাদিনের খরচ একবার ডাক্তার দেখানোর চেয়ে বেশি", "আগেই খরচ ঠিক করুন, রসিদ চেয়ে নিন"],
    homeT: "সঙ্গী যা করবেন না", home: ["ওষুধ খাওয়ানো বা কোনো চিকিৎসা", "পরিবারের বদলে কোনো সিদ্ধান্ত নেওয়া", "রোগীর টাকা-পয়সা বা দামি জিনিস নিজের কাছে রাখা"],
    faqT: "প্রশ্ন ও উত্তর",
    faq: [
      { q: "সঙ্গী কি নার্স বা ডাক্তার?", a: "না। সঙ্গী হাসপাতালের কাজে সাহায্য করেন আর রোগীর পাশে থাকেন। চিকিৎসা দেন শুধু হাসপাতালের ডাক্তার আর নার্স।" },
      { q: "বিদেশ থেকে বাবা-মায়ের জন্য কি অনুরোধ করা যায়?", a: "হ্যাঁ। আপনার নম্বর দিয়ে অনুরোধ পাঠান; আমাদের টিম আপনাকে ফোন করবে আর হাসপাতালে থাকার সময় খবর জানাবে।" },
      { q: "অনুরোধ পাঠাতে কি টাকা লাগে?", a: "না। অনুরোধ পাঠানো ফ্রি, এই সাইটে কোনো টাকা নেওয়া হয় না।" },
    ],
    joinT: "সঙ্গী হিসেবে কাজ করতে চান?", joinS: "শীঘ্রই দূঃখিতে যোগ দিয়ে আপনার এলাকার রোগীদের সাহায্য করতে পারবেন।", join: "সেবাদাতা হিসেবে যোগ দিন",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.metaTitle, description: t.metaDesc };
}

const HELP_KEYS = ["full_day", "doctor", "tests", "admitted"];
const W = "mx-auto max-w-6xl px-4";
type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function CompanionPage({ searchParams }: { searchParams: SP }) {
  const lang = await getLang();
  const t = T[lang];
  const sp = await searchParams;
  const raw = Array.isArray(sp.service) ? sp.service[0] : sp.service;
  const service = raw && HELP_KEYS.includes(raw) ? raw : null;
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
          <p className="text-sm tracking-wide text-primary-ink">{t.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-medium leading-tight tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{t.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#request" className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary-ink px-9 font-medium text-surface transition hover:bg-text">{t.ask}</a>
            <a href="#services" className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary-ink/30 bg-surface px-7 font-medium text-primary-ink transition hover:border-primary-ink">{t.second}</a>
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
      <section data-no-reveal id="services" className={`${W} scroll-mt-32 py-14`}>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="font-heading text-2xl font-medium sm:text-3xl">{t.servicesT}</h2>
          <p className="text-[0.95rem] text-muted">{t.pickS}</p>
        </div>
        <ul data-stagger className="mt-8 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {t.services.map((x, i) => (
            <li key={x.t} className="bg-surface">
              <div className="flex h-full gap-4 p-5 sm:p-6">
                <span className="font-heading text-sm text-muted">{n2(i)}</span>
                <span className="min-w-0">
                  <span className="block font-medium">{x.t}</span>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{x.d}</span>
                </span>
              </div>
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
            <CompanionForm key={service ?? "none"} lang={lang} district={district} service={service} />
          </div>
        </div>
      </section>

      {/* ৫. কাদের জন্য */}
      <section data-no-reveal className="border-t border-border bg-surface">
        <div className={`${W} py-14`}>
          <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{t.forT}</h2>
          <dl data-stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.forList.map((x, i) => (
              <div key={x.t} className="draw-line pt-4">
                <dt className="font-heading text-sm text-primary-ink">{n2(i)}</dt>
                <dd className="mt-1 font-medium">{x.t}</dd>
                <dd className="mt-1 text-[0.95rem] text-muted">{x.d}</dd>
              </div>
            ))}
          </dl>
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
