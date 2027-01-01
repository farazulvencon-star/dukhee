import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ChevronDown } from "lucide-react";
import HealthCardForm from "@/components/healthcard/HealthCardForm";
import { getLang } from "@/lib/lang";
import { isDistrict, LOCATION_COOKIE } from "@/lib/districts";
import { num } from "@/lib/i18n";

/*
 * হেলথ কার্ড পাতা (২০২৭-০১-০১) — নার্স পাতার নকশা, কাঠামো, ফন্ট আর অ্যানিমেশন (ইউজারের সিদ্ধান্ত):
 * আইকন/ইমোজি নেই, নম্বর আর পাতলা দাগ; মাথায় শুধু লেখার "নমুনা ডিজাইন" কার্ড; আবেদন ৪ ধাপের।
 * সঙ্গী চিকিৎসা দেন না; কোনো দাম/তালিকা নেই — ভুয়া তথ্য নয়। টাকা নেওয়া নয়। অনুরোধ companion_requests-এ যায়।
 */
const T = {
  en: {
    metaTitle: "Dukhee Health Card", metaDesc: "A health card for people who struggle to pay for treatment — discounts and some free services at partner doctors and hospitals. Applying is free.",
    eyebrow: "For underserved people", title: "Dukhee Health Card", sub: "For families who find treatment hard to afford. After checking, you get one card for lower costs and some free services at partner doctors and hospitals.",
    ask: "Apply for the card", second: "Who can apply",
    facts: ["Applying is free", "Card after our team checks", "Benefits at partner places"],
    card: "Health Card", sample: "Sample design", cardName: "Card holder’s name",
    servicesT: "What the card is for", pickS: "Partner list and discount amounts will be shown here once agreed",
    services: [
      { t: "Lower fee at the doctor", d: "Reduced consultation fee at partner doctors." },
      { t: "Lower cost for tests", d: "Discount on tests at partner diagnostic centres." },
      { t: "Some services free", d: "Certain check-ups free of charge for card holders." },
      { t: "First turn at medical camps", d: "Card holders are called first at Dukhee camps." },
      { t: "Help finding blood", d: "Our team helps you reach willing donors quickly." },
      { t: "One number for help", d: "Call the Dukhee team when you don’t know where to go." },
    ],
    forT: "Who can apply",
    forList: [{ t: "Low-income families", d: "Day labourers, farmers, small earners" }, { t: "Elderly living alone", d: "No one to look after them" }, { t: "People with disability", d: "Physical or other disability" }, { t: "Long-term patients", d: "Who need treatment again and again" }],
    stepsT: "How it works",
    steps: [{ t: "Send the application", d: "Four short steps, about two minutes" }, { t: "We call and check", d: "We ask a few questions and look at papers" }, { t: "You get the card", d: "We tell you how and where to use it" }],
    formT: "Apply for the Health Card", formS: "Four short steps. Applying is free.",
    infoT: "Good to know",
    checkT: "Keep these ready", check: ["National ID or birth certificate of the card holder", "Old prescriptions or reports, if any", "A phone number that stays switched on"],
    feeT: "How we check", fee: ["Our team calls you and asks a few questions", "We may ask to see papers or talk to a local person", "Wrong information means the application is cancelled"],
    homeT: "The card is not", home: ["Money or a loan", "Health insurance", "Valid at every hospital — only at partner places"],
    faqT: "Questions",
    faq: [
      { q: "Does the card cost money?", a: "No. Applying is free, and no payment is taken on this site." },
      { q: "Where can I use the card?", a: "Only at doctors and hospitals that agree to partner with Dukhee. The list and discounts will be shown on this page once agreed." },
      { q: "Can I apply for my parents?", a: "Yes. Choose “My father or mother” in the first step and give your own phone number." },
    ],
    joinT: "Doctor or hospital? Offer discounts to card holders", joinS: "Join Dukhee and help people who cannot afford treatment.", join: "Join as a provider",
  },
  bn: {
    metaTitle: "দূঃখি হেলথ কার্ড", metaDesc: "যাদের চিকিৎসার খরচ চালানো কঠিন, তাদের জন্য হেলথ কার্ড — চুক্তি হওয়া ডাক্তার আর হাসপাতালে ছাড় ও কিছু ফ্রি সেবা। আবেদন বিনামূল্যে।",
    eyebrow: "অসহায় ও সুবিধাবঞ্চিত মানুষের জন্য", title: "দূঃখি হেলথ কার্ড", sub: "যাদের চিকিৎসার খরচ চালানো কঠিন, তাদের জন্য। যাচাইয়ের পর একটা কার্ড পাবেন — চুক্তি হওয়া ডাক্তার আর হাসপাতালে খরচ কমবে, কিছু সেবা ফ্রি।",
    ask: "কার্ডের আবেদন করুন", second: "কারা আবেদন করতে পারবেন",
    facts: ["আবেদন বিনামূল্যে", "টিম যাচাই করে কার্ড দেয়", "সুবিধা চুক্তি হওয়া জায়গায়"],
    card: "হেলথ কার্ড", sample: "নমুনা ডিজাইন", cardName: "কার্ডধারীর নাম",
    servicesT: "কার্ড দিয়ে কী হবে", pickS: "কোন হাসপাতালে কত ছাড় — চুক্তি হলে এখানে তালিকা দেওয়া হবে",
    services: [
      { t: "ডাক্তার দেখাতে কম খরচ", d: "চুক্তি হওয়া ডাক্তারের কাছে ফি কম লাগবে।" },
      { t: "টেস্টে ছাড়", d: "চুক্তি হওয়া ডায়াগনস্টিক সেন্টারে টেস্টের খরচ কম।" },
      { t: "কিছু সেবা ফ্রি", d: "কার্ডধারীদের জন্য কিছু পরীক্ষা একদম বিনামূল্যে।" },
      { t: "মেডিকেল ক্যাম্পে আগে সুযোগ", d: "দূঃখির ক্যাম্পে কার্ডধারীদের আগে ডাকা হবে।" },
      { t: "রক্ত খুঁজতে সাহায্য", d: "রাজি রক্তদাতার কাছে দ্রুত পৌঁছাতে টিম সাহায্য করবে।" },
      { t: "সাহায্যের এক নম্বর", d: "কোথায় যাবেন বুঝতে না পারলে দূঃখি টিমকে ফোন করুন।" },
    ],
    forT: "কারা আবেদন করতে পারবেন",
    forList: [{ t: "কম আয়ের পরিবার", d: "দিনমজুর, কৃষক, অল্প আয়ের মানুষ" }, { t: "একা থাকা বয়স্ক", d: "দেখাশোনার কেউ নেই" }, { t: "প্রতিবন্ধী মানুষ", d: "শারীরিক বা অন্য প্রতিবন্ধিতা" }, { t: "লম্বা রোগের রোগী", d: "যাদের বারবার চিকিৎসা লাগে" }],
    stepsT: "কীভাবে কাজ করে",
    steps: [{ t: "আবেদন পাঠান", d: "চারটা ছোট ধাপ, দুই মিনিটের মতো" }, { t: "আমরা ফোন করে যাচাই করি", d: "কয়েকটা প্রশ্ন করি, কাগজ দেখি" }, { t: "কার্ড পান", d: "কোথায়, কীভাবে ব্যবহার করবেন জানিয়ে দিই" }],
    formT: "হেলথ কার্ডের আবেদন", formS: "চারটা ছোট ধাপ। আবেদন বিনামূল্যে।",
    infoT: "জেনে রাখুন",
    checkT: "এগুলো হাতের কাছে রাখুন", check: ["কার্ডধারীর এনআইডি বা জন্ম নিবন্ধন", "পুরনো প্রেসক্রিপশন বা রিপোর্ট থাকলে", "একটা ফোন নম্বর, যেটা খোলা থাকে"],
    feeT: "কীভাবে যাচাই হয়", fee: ["আমাদের টিম ফোন করে কয়েকটা প্রশ্ন করবে", "কাগজ দেখতে চাইতে পারি বা এলাকার কারো সাথে কথা বলতে পারি", "ভুল তথ্য দিলে আবেদন বাতিল হবে"],
    homeT: "কার্ড যা নয়", home: ["টাকা বা ঋণ নয়", "স্বাস্থ্য বিমা নয়", "সব হাসপাতালে চলবে না — শুধু চুক্তি হওয়া জায়গায়"],
    faqT: "প্রশ্ন ও উত্তর",
    faq: [
      { q: "কার্ড নিতে কি টাকা লাগে?", a: "না। আবেদন বিনামূল্যে, এই সাইটে কোনো টাকা নেওয়া হয় না।" },
      { q: "কার্ড কোথায় ব্যবহার করা যাবে?", a: "শুধু যেসব ডাক্তার আর হাসপাতাল দূঃখির সাথে চুক্তি করবে সেখানে। চুক্তি হলে তালিকা আর ছাড়ের পরিমাণ এই পাতায় দেওয়া হবে।" },
      { q: "বাবা-মায়ের জন্য কি আবেদন করা যায়?", a: "হ্যাঁ। প্রথম ধাপে \"বাবা বা মায়ের\" বাছুন, আর আপনার নিজের ফোন নম্বর দিন।" },
    ],
    joinT: "ডাক্তার বা হাসপাতাল? কার্ডধারীদের ছাড় দিন", joinS: "দূঃখিতে যোগ দিয়ে যারা চিকিৎসার খরচ চালাতে পারেন না তাদের পাশে দাঁড়ান।", join: "সেবাদাতা হিসেবে যোগ দিন",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.metaTitle, description: t.metaDesc };
}

const W = "mx-auto max-w-6xl px-4";

export default async function HealthCardPage() {
  const lang = await getLang();
  const t = T[lang];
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
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_22rem]">
          <div>
          <p className="text-sm tracking-wide text-primary-ink">{t.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-medium leading-tight tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{t.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#request" className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary-ink px-9 font-medium text-surface transition hover:bg-text">{t.ask}</a>
            <a href="#who" className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary-ink/30 bg-surface px-7 font-medium text-primary-ink transition hover:border-primary-ink">{t.second}</a>
          </div>
          </div>
          {/* নমুনা কার্ড — শুধু লেখা, আসল তথ্য নয় */}
          <div aria-hidden className="hc-float mx-auto w-full max-w-[18rem] sm:max-w-[22rem]">
            <div className="relative aspect-[1.586/1] overflow-hidden rounded-[20px] border border-primary/30 bg-[linear-gradient(135deg,var(--color-primary-ink)_0%,var(--color-primary)_100%)] p-6 text-surface shadow-lift">
              <span className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-surface/20" />
              <span className="absolute -right-4 -top-4 h-24 w-24 rounded-full border border-surface/20" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-heading text-xl font-medium">{lang === "bn" ? "দূঃখি" : "Dukhee"}</span>
                  <span className="rounded-full border border-surface/40 px-3 py-0.5 text-sm">{t.card}</span>
                </div>
                <div>
                  <p className="font-heading text-lg tracking-[0.2em]">DK •••• ••••</p>
                  <div className="mt-2 flex items-end justify-between gap-3 text-sm text-surface/80">
                    <span>{t.cardName}</span>
                    <span>{t.sample}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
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

      {/* ২. কার্ড দিয়ে কী হবে — নম্বর আর দাগে */}
      <section data-no-reveal className={`${W} py-14`}>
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
            <HealthCardForm lang={lang} district={district} />
          </div>
        </div>
      </section>

      {/* ৫. কারা আবেদন করতে পারবেন */}
      <section data-no-reveal id="who" className="scroll-mt-32 border-t border-border bg-surface">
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
