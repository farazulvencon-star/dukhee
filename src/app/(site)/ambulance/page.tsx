import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { Ambulance, BedDouble, ChevronDown, ClipboardList, HeartPulse, Phone, PhoneCall, Send, Snowflake, Wallet, Wind } from "lucide-react";
import AmbulanceForm from "@/components/ambulance/AmbulanceForm";
import { getLang } from "@/lib/lang";
import { EMERGENCY_TEL } from "@/lib/nav";
import { isDistrict, LOCATION_COOKIE } from "@/lib/districts";
import { num } from "@/lib/i18n";

/*
 * অ্যাম্বুলেন্স পাতা (২০২৭-০১-০১) — পুরো চওড়ার হালকা ব্যান্ড, একটার নিচে একটা (সাইডবার নয়; ইউজারের সিদ্ধান্ত)।
 * এখনো কোনো অ্যাম্বুলেন্স সেবাদাতার তালিকা/ভাড়া নেই — ভুয়া তথ্য নয়। টাকা নেওয়া/বুকিং নয় (আইনি অনুমতির আগে নিষেধ)।
 * অনুরোধ ambulance_requests-এ যায়, টিম ফোন করে কাছের অ্যাম্বুলেন্স খুঁজে দেয়।
 */
const T = {
  en: {
    metaTitle: "Ambulance", metaDesc: "Need an ambulance? Call 999 in a life-threatening emergency, or tell the Dukhee team and we will help find an ambulance near you.",
    title: "Ambulance", sub: "Tell us where the patient is. Our team calls you and helps find a nearby ambulance — regular, AC, ICU or freezer van.",
    ask: "Ask for an ambulance", urgent: "Life in danger? Call 999",
    facts: ["Request from any of the 64 districts", "Our team calls you back", "No payment on this site"],
    typesT: "Types of ambulance", typesS: "Not sure which one? Choose “Not sure” in the form — our team will help.",
    types: [
      { t: "Regular", d: "Stable patient who can sit or lie down. Going to hospital or coming home." },
      { t: "AC", d: "Same as regular but cool. Better for long trips and hot days." },
      { t: "ICU / life support", d: "Serious patient. Oxygen, monitor and trained staff on the way." },
      { t: "Freezer van", d: "To carry a body home with respect, over a long distance." },
    ],
    stepsT: "How it works",
    steps: [{ t: "You send a request", d: "Where the patient is and which ambulance" }, { t: "We call you", d: "Our team calls back and finds one nearby" }, { t: "The ambulance comes", d: "Agree on the fare with the driver before leaving" }],
    formT: "Ask our team for an ambulance", formS: "Only a few details. The more you tell us, the faster we can help.",
    infoT: "Good to know",
    fareT: "About the fare", fare: ["Fare depends on distance, ambulance type and time of day", "ICU ambulances cost more than regular ones", "Agree on the fare before the patient gets in"],
    sayT: "When you call, say", say: ["Where the patient is — area, road, a landmark", "What happened and how the patient is now", "A phone number that stays on"],
    waitT: "Until it arrives", wait: ["Keep the patient still after a fall or accident", "Don’t give food or water to someone unconscious", "Keep prescriptions and reports ready"],
    faqT: "Questions",
    faq: [
      { q: "Is Dukhee an ambulance company?", a: "No. We help you find an ambulance near you. Fare and service are agreed between you and the ambulance provider." },
      { q: "Does the request cost money?", a: "No. Sending a request is free, and no payment is taken on this site." },
      { q: "When should I call 999 instead?", a: "If the patient is not breathing, unconscious, badly bleeding or in a serious accident — call 999 first." },
    ],
    joinT: "Do you run an ambulance service?", joinS: "Soon you can join Dukhee so people near you can find you.", join: "Join as a provider",
  },
  bn: {
    metaTitle: "অ্যাম্বুলেন্স", metaDesc: "অ্যাম্বুলেন্স লাগবে? জীবন ঝুঁকিতে থাকলে ৯৯৯-এ ফোন করুন, অথবা দূঃখি টিমকে জানান — আমরা কাছের অ্যাম্বুলেন্স খুঁজে দিতে সাহায্য করব।",
    title: "অ্যাম্বুলেন্স", sub: "রোগী কোথায় আছেন জানান। আমাদের টিম ফোন করে কাছের অ্যাম্বুলেন্স খুঁজে দিতে সাহায্য করবে — সাধারণ, এসি, আইসিইউ বা ফ্রিজার ভ্যান।",
    ask: "অ্যাম্বুলেন্স চাই", urgent: "জীবন ঝুঁকিতে? ৯৯৯-এ কল করুন",
    facts: ["৬৪ জেলা থেকেই অনুরোধ করা যায়", "আমাদের টিম আপনাকে ফোন করে", "এই সাইটে কোনো টাকা লাগে না"],
    typesT: "কেমন অ্যাম্বুলেন্স আছে", typesS: "কোনটা লাগবে বুঝতে পারছেন না? ফর্মে “জানি না” দিন — আমাদের টিম বুঝিয়ে দেবে।",
    types: [
      { t: "সাধারণ", d: "রোগী বসে বা শুয়ে যেতে পারেন, অবস্থা স্থির। হাসপাতালে যাওয়া বা বাড়ি ফেরা।" },
      { t: "এসি", d: "সাধারণের মতোই, তবে ঠান্ডা। দূরের পথ আর গরমের দিনে ভালো।" },
      { t: "আইসিইউ / লাইফ সাপোর্ট", d: "রোগী গুরুতর। পথে অক্সিজেন, মনিটর আর প্রশিক্ষিত লোক থাকে।" },
      { t: "ফ্রিজার ভ্যান", d: "মৃতদেহ সম্মানের সাথে দূরে বাড়ি নিয়ে যেতে।" },
    ],
    stepsT: "কীভাবে কাজ করে",
    steps: [{ t: "অনুরোধ পাঠান", d: "রোগী কোথায়, কেমন অ্যাম্বুলেন্স লাগবে" }, { t: "আমরা ফোন করি", d: "টিম ফোন করে কাছের অ্যাম্বুলেন্স খোঁজে" }, { t: "অ্যাম্বুলেন্স আসে", d: "রওনার আগে চালকের সাথে ভাড়া ঠিক করে নিন" }],
    formT: "টিমকে অ্যাম্বুলেন্সের কথা জানান", formS: "অল্প কয়েকটা তথ্য। যত ভালো করে জানাবেন, তত তাড়াতাড়ি সাহায্য করতে পারব।",
    infoT: "জেনে রাখুন",
    fareT: "ভাড়া নিয়ে", fare: ["ভাড়া নির্ভর করে দূরত্ব, অ্যাম্বুলেন্সের ধরন আর সময়ের উপর", "আইসিইউ অ্যাম্বুলেন্সের ভাড়া সাধারণের চেয়ে বেশি", "রোগী ওঠানোর আগেই ভাড়া ঠিক করে নিন"],
    sayT: "ফোনে যা বলবেন", say: ["রোগী কোথায় — এলাকা, রাস্তা, চেনা কোনো জায়গা", "কী হয়েছে, রোগী এখন কেমন আছেন", "এমন একটা নম্বর যেটা খোলা থাকবে"],
    waitT: "অ্যাম্বুলেন্স আসা পর্যন্ত", wait: ["পড়ে গেলে বা দুর্ঘটনায় রোগীকে বেশি নাড়াবেন না", "অজ্ঞান রোগীকে কিছু খাওয়াবেন না, পানিও না", "প্রেসক্রিপশন আর রিপোর্ট হাতের কাছে রাখুন"],
    faqT: "প্রশ্ন ও উত্তর",
    faq: [
      { q: "দূঃখি কি অ্যাম্বুলেন্স কোম্পানি?", a: "না। আমরা আপনার কাছের অ্যাম্বুলেন্স খুঁজে দিতে সাহায্য করি। ভাড়া আর সেবা আপনার ও অ্যাম্বুলেন্সের মালিকের মধ্যে ঠিক হয়।" },
      { q: "অনুরোধ পাঠাতে কি টাকা লাগে?", a: "না। অনুরোধ পাঠানো ফ্রি, এই সাইটে কোনো টাকা নেওয়া হয় না।" },
      { q: "কখন আগে ৯৯৯-এ ফোন করব?", a: "রোগী শ্বাস নিচ্ছেন না, অজ্ঞান, খুব রক্ত পড়ছে বা বড় দুর্ঘটনা হলে — আগে ৯৯৯-এ ফোন করুন।" },
    ],
    joinT: "আপনার কি অ্যাম্বুলেন্স সেবা আছে?", joinS: "শীঘ্রই দূঃখিতে যোগ দিতে পারবেন, যাতে কাছের মানুষ আপনাকে খুঁজে পায়।", join: "সেবাদাতা হিসেবে যোগ দিন",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.metaTitle, description: t.metaDesc };
}

const typeIcons = [Ambulance, Wind, HeartPulse, Snowflake];
const stepIcons = [Send, PhoneCall, Ambulance];
const W = "mx-auto max-w-6xl px-4";

export default async function AmbulancePage() {
  const lang = await getLang();
  const t = T[lang];
  const saved = (await cookies()).get(LOCATION_COOKIE)?.value ?? "";
  const district = isDistrict(saved) ? saved : null;
  const infos = [
    { Icon: Wallet, title: t.fareT, list: t.fare },
    { Icon: ClipboardList, title: t.sayT, list: t.say },
    { Icon: BedDouble, title: t.waitT, list: t.wait },
  ];

  return (
    <div>
      {/* ১. মাথা — পুরো চওড়া সাদা ব্যান্ড */}
      <section className="border-b border-border bg-surface">
        <div className={`${W} py-10 sm:py-14`}>
          <span aria-hidden className="grid h-12 w-12 place-items-center rounded-full bg-emergency-soft text-emergency"><Ambulance className="h-6 w-6" /></span>
          <h1 className="mt-4 font-heading text-3xl font-medium tracking-tight sm:text-4xl">{t.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted">{t.sub}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="#request" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-emergency px-7 font-medium text-surface transition hover:bg-emergency-hover">{t.ask}</a>
            <a href={EMERGENCY_TEL} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-emergency/40 px-6 font-medium text-emergency transition hover:bg-emergency-soft"><Phone className="h-5 w-5" aria-hidden /> {t.urgent}</a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[0.95rem] text-muted">
            {t.facts.map((f) => <li key={f} className="flex items-center gap-2"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />{f}</li>)}
          </ul>
        </div>
      </section>

      {/* ২. ধরন */}
      <section className={`${W} py-12`}>
        <h2 className="font-heading text-2xl font-medium">{t.typesT}</h2>
        <p className="mt-1 text-muted">{t.typesS}</p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {t.types.map((x, i) => {
            const Icon = typeIcons[i];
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

      {/* ৩. কীভাবে কাজ করে — সাদা ব্যান্ড */}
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

      {/* ৪. ফর্ম — পুরো চওড়া কার্ড */}
      <section id="request" className={`${W} scroll-mt-40 py-12`}>
        <div className="rounded-card border border-border bg-surface p-5 sm:p-8">
          <h2 className="font-heading text-2xl font-medium">{t.formT}</h2>
          <p className="mt-1 text-muted">{t.formS}</p>
          <div className="mt-6"><AmbulanceForm lang={lang} district={district} /></div>
        </div>
      </section>

      {/* ৫. জেনে রাখুন — তিনটি সমান ভাগ */}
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

      {/* ৬. প্রশ্ন ও উত্তর */}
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

          {/* ৭. সেবাদাতা */}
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
