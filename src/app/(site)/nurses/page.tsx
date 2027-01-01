import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { Accessibility, Baby, BadgeCheck, BedDouble, ChevronDown, ClipboardList, HandHeart, HeartHandshake, PhoneCall, Send, Syringe, UserRound, Wallet, Scissors } from "lucide-react";
import NurseForm from "@/components/nurses/NurseForm";
import { getLang } from "@/lib/lang";
import { isDistrict, LOCATION_COOKIE } from "@/lib/districts";
import { num } from "@/lib/i18n";

/*
 * নার্স ও হোম কেয়ার পাতা (২০২৭-০১-০১) — অ্যাম্বুলেন্স পাতার মতো পুরো চওড়ার হালকা ব্যান্ড (সাইডবার নয়)।
 * এখনো কোনো নার্সের তালিকা/দাম নেই — ভুয়া তথ্য নয়। টাকা নেওয়া নয়। অনুরোধ nurse_requests-এ যায়।
 */
const T = {
  en: {
    metaTitle: "Nurse & Home Care", metaDesc: "Need a nurse or carer at home? Tell the Dukhee team — elderly care, care after an operation, injections and dressing, bedridden patients, mother and newborn care.",
    title: "Nurse & home care", sub: "Care for your loved one at home. Tell us what the patient needs — our team calls you and helps find a suitable nurse or carer.",
    ask: "Ask for a nurse",
    facts: ["Request from any of the 64 districts", "Our team calls you back", "No payment on this site"],
    servicesT: "Care we can help with",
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
    formT: "Ask our team for a nurse", formS: "Fill in every box — it helps us find the right person quickly.",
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
    ask: "নার্স চাই",
    facts: ["৬৪ জেলা থেকেই অনুরোধ করা যায়", "আমাদের টিম আপনাকে ফোন করে", "এই সাইটে কোনো টাকা লাগে না"],
    servicesT: "যেসব সেবায় সাহায্য করি",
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
    formT: "টিমকে নার্সের কথা জানান", formS: "সব ঘর পূরণ করুন — এতে ঠিক মানুষটি তাড়াতাড়ি খুঁজে দিতে পারব।",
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

const serviceIcons = [UserRound, Scissors, Syringe, BedDouble, Baby, Accessibility];
const stepIcons = [Send, PhoneCall, HeartHandshake];
const W = "mx-auto max-w-6xl px-4";

export default async function NursesPage() {
  const lang = await getLang();
  const t = T[lang];
  const saved = (await cookies()).get(LOCATION_COOKIE)?.value ?? "";
  const district = isDistrict(saved) ? saved : null;
  const infos = [
    { Icon: BadgeCheck, title: t.checkT, list: t.check },
    { Icon: Wallet, title: t.feeT, list: t.fee },
    { Icon: ClipboardList, title: t.homeT, list: t.home },
  ];

  return (
    <div>
      {/* ১. মাথা */}
      <section className="border-b border-border bg-surface">
        <div className={`${W} py-10 sm:py-14`}>
          <span aria-hidden className="grid h-12 w-12 place-items-center rounded-full bg-primary-soft text-primary-ink"><HandHeart className="h-6 w-6" /></span>
          <h1 className="mt-4 font-heading text-3xl font-medium tracking-tight sm:text-4xl">{t.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted">{t.sub}</p>
          <a href="#request" className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary-ink px-8 font-medium text-surface transition hover:bg-text sm:w-auto">{t.ask}</a>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[0.95rem] text-muted">
            {t.facts.map((f) => <li key={f} className="flex items-center gap-2"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />{f}</li>)}
          </ul>
        </div>
      </section>

      {/* ২. সেবা */}
      <section className={`${W} py-12`}>
        <h2 className="font-heading text-2xl font-medium">{t.servicesT}</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {t.services.map((x, i) => {
            const Icon = serviceIcons[i];
            return (
              <li key={x.t} className="rounded-card border border-border bg-surface p-4 sm:p-5">
                <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-primary-ink"><Icon className="h-5 w-5" /></span>
                <p className="mt-3 font-medium leading-snug">{x.t}</p>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{x.d}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ৩. কীভাবে কাজ করে */}
      <section className="border-y border-border bg-surface">
        <div className={`${W} py-12`}>
          <h2 className="font-heading text-2xl font-medium">{t.stepsT}</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {t.steps.map((s, i) => {
              const Icon = stepIcons[i];
              return (
                <li key={s.t} className="flex gap-4">
                  <span aria-hidden className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-background text-primary-ink ring-1 ring-border">
                    <Icon className="h-5 w-5" />
                    <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-primary text-xs font-medium text-surface">{num(lang, i + 1)}</span>
                  </span>
                  <div>
                    <p className="font-medium">{s.t}</p>
                    <p className="mt-0.5 text-[0.95rem] text-muted">{s.d}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ৪. ফর্ম */}
      <section id="request" className={`${W} scroll-mt-40 py-12`}>
        <div className="rounded-card border border-border bg-surface p-5 sm:p-8">
          <h2 className="font-heading text-2xl font-medium">{t.formT}</h2>
          <p className="mt-1 text-muted">{t.formS}</p>
          <div className="mt-6"><NurseForm lang={lang} district={district} /></div>
        </div>
      </section>

      {/* ৫. জেনে রাখুন */}
      <section className={`${W} pb-12`}>
        <h2 className="font-heading text-2xl font-medium">{t.infoT}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {infos.map(({ Icon, title, list }) => (
            <div key={title} className="rounded-card border border-border bg-surface p-5">
              <h3 className="flex items-center gap-2 font-medium"><Icon className="h-5 w-5 text-primary-ink" aria-hidden /> {title}</h3>
              <ul className="mt-3 space-y-2.5 text-[0.95rem] text-muted">
                {list.map((s) => <li key={s} className="flex gap-2.5"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ৬. প্রশ্ন ও উত্তর + সেবাদাতা */}
      <section className="border-t border-border bg-surface">
        <div className={`${W} py-12`}>
          <h2 className="font-heading text-2xl font-medium">{t.faqT}</h2>
          <div className="mt-5 divide-y divide-border border-y border-border">
            {t.faq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-muted transition group-open:rotate-180" aria-hidden />
                </summary>
                <p className="pb-4 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium">{t.joinT}</p>
              <p className="text-[0.95rem] text-muted">{t.joinS}</p>
            </div>
            <Link href="/join" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border border-border px-6 font-medium text-primary-ink transition hover:border-primary hover:bg-primary-soft">{t.join}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
