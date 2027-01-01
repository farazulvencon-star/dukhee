import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { Ambulance, BedDouble, ClipboardList, HandHeart, HeartPulse, Phone, Snowflake } from "lucide-react";
import AmbulanceForm from "@/components/ambulance/AmbulanceForm";
import { getLang } from "@/lib/lang";
import { EMERGENCY_TEL } from "@/lib/nav";
import { isDistrict, LOCATION_COOKIE } from "@/lib/districts";
import { num } from "@/lib/i18n";

/*
 * অ্যাম্বুলেন্স পাতা (২০২৭-০১-০১) — হালকা নকশা। এখনো কোনো অ্যাম্বুলেন্স সেবাদাতার তালিকা নেই (ভুয়া তালিকা নয়):
 * ১) জীবন ঝুঁকিতে → ৯৯৯  ২) টিমকে জানান (ambulance_requests)  ৩) কোন অ্যাম্বুলেন্স কখন  ৪) ফোনে কী বলবেন, আসা পর্যন্ত কী করবেন
 * টাকা নেওয়া/বুকিং নয় — আইনি অনুমতির আগে পেমেন্ট নিষেধ।
 */
const T = {
  en: {
    metaTitle: "Ambulance", metaDesc: "Need an ambulance? Call 999 in a life-threatening emergency, or tell the Dukhee team and we will help find an ambulance near you.",
    title: "Ambulance", sub: "Tell us where the patient is — our team calls you and helps find an ambulance nearby.",
    urgentT: "Is the patient’s life in danger?", urgentS: "Don’t wait — call the national emergency service. The call is free.", call: "Call 999",
    formT: "Ask our team for an ambulance", formS: "Fill in a few things. We call you back.",
    typesT: "Which ambulance do you need?",
    types: [
      { t: "Regular", d: "Patient can sit or lie down, stable. For going to hospital or coming home." },
      { t: "AC", d: "Same as regular, but cool — good for long trips and hot days." },
      { t: "ICU / life support", d: "Serious patient — needs oxygen, monitor and trained staff on the way." },
      { t: "Freezer van", d: "To carry a body home with respect. Tell our team and we help arrange it." },
    ],
    sayT: "When you call, say", say: ["Where the patient is — area, road, a landmark", "What happened and how the patient is now", "A phone number that stays on"],
    waitT: "Until the ambulance comes", wait: ["Keep the patient still; don’t move them if they fell or were in an accident", "If they are unconscious but breathing, turn them on their side", "Don’t give food or water to someone who is unconscious", "Press a clean cloth on bleeding", "Keep prescriptions, reports and the NID ready"],
    joinT: "Do you run an ambulance service?", joinS: "Soon you can join Dukhee so people nearby can find you.", join: "Join as a provider",
  },
  bn: {
    metaTitle: "অ্যাম্বুলেন্স", metaDesc: "অ্যাম্বুলেন্স লাগবে? জীবন ঝুঁকিতে থাকলে ৯৯৯-এ ফোন করুন, অথবা দূঃখি টিমকে জানান — আমরা কাছের অ্যাম্বুলেন্স খুঁজে দিতে সাহায্য করব।",
    title: "অ্যাম্বুলেন্স", sub: "রোগী কোথায় আছেন জানান — আমাদের টিম ফোন করে কাছের অ্যাম্বুলেন্স খুঁজে দিতে সাহায্য করবে।",
    urgentT: "রোগীর জীবন কি ঝুঁকিতে?", urgentS: "দেরি করবেন না — জাতীয় জরুরি সেবায় ফোন করুন। কল ফ্রি।", call: "৯৯৯-এ কল করুন",
    formT: "টিমকে অ্যাম্বুলেন্সের কথা জানান", formS: "কয়েকটা তথ্য দিন, আমরা আপনাকে ফোন করব।",
    typesT: "কোন অ্যাম্বুলেন্স লাগবে?",
    types: [
      { t: "সাধারণ", d: "রোগী বসে বা শুয়ে যেতে পারেন, অবস্থা স্থির। হাসপাতালে যাওয়া বা বাড়ি ফেরার জন্য।" },
      { t: "এসি", d: "সাধারণের মতোই, তবে ঠান্ডা — দূরের পথ আর গরমের দিনে ভালো।" },
      { t: "আইসিইউ / লাইফ সাপোর্ট", d: "রোগী গুরুতর — পথে অক্সিজেন, মনিটর আর প্রশিক্ষিত লোক লাগবে।" },
      { t: "ফ্রিজার ভ্যান", d: "মৃতদেহ সম্মানের সাথে বাড়ি নিতে। টিমকে জানালে ব্যবস্থা করতে সাহায্য করব।" },
    ],
    sayT: "ফোনে যা বলবেন", say: ["রোগী কোথায় — এলাকা, রাস্তা, চেনা কোনো জায়গা", "কী হয়েছে, রোগী এখন কেমন আছেন", "এমন একটা নম্বর যেটা খোলা থাকবে"],
    waitT: "অ্যাম্বুলেন্স আসা পর্যন্ত", wait: ["রোগীকে স্থির রাখুন; পড়ে গেলে বা দুর্ঘটনায় বেশি নাড়াবেন না", "অজ্ঞান কিন্তু শ্বাস চলছে — একপাশে কাত করে শোয়ান", "অজ্ঞান রোগীকে কিছু খাওয়াবেন না, পানিও না", "রক্ত পড়লে পরিষ্কার কাপড় দিয়ে চেপে ধরুন", "প্রেসক্রিপশন, রিপোর্ট আর এনআইডি হাতের কাছে রাখুন"],
    joinT: "আপনার কি অ্যাম্বুলেন্স সেবা আছে?", joinS: "শীঘ্রই দূঃখিতে যোগ দিতে পারবেন, যাতে কাছের মানুষ আপনাকে খুঁজে পায়।", join: "সেবাদাতা হিসেবে যোগ দিন",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.metaTitle, description: t.metaDesc };
}

const typeIcons = [Ambulance, Ambulance, HeartPulse, Snowflake];

export default async function AmbulancePage() {
  const lang = await getLang();
  const t = T[lang];
  const saved = (await cookies()).get(LOCATION_COOKIE)?.value ?? "";
  const district = isDistrict(saved) ? saved : null;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:pt-10">
      <header className="max-w-2xl">
        <h1 className="font-heading text-2xl font-medium tracking-tight text-text sm:text-3xl">{t.title}</h1>
        <p className="mt-1.5 text-muted">{t.sub}</p>
      </header>

      {/* ১. জীবন ঝুঁকিতে → ৯৯৯ */}
      <section className="mt-5 flex flex-col gap-4 rounded-card border border-emergency/20 bg-surface p-4 sm:mt-6 sm:flex-row sm:items-center sm:gap-5 sm:px-6">
        <span aria-hidden className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-emergency-soft text-emergency sm:grid"><Phone className="h-5 w-5" /></span>
        <div className="min-w-0 flex-1">
          <p className="font-medium">{t.urgentT}</p>
          <p className="text-[0.95rem] text-muted">{t.urgentS}</p>
        </div>
        <a href={EMERGENCY_TEL} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-emergency px-6 font-medium text-surface transition hover:bg-emergency-hover">
          <Phone className="h-5 w-5" aria-hidden /> {t.call}
        </a>
      </section>

      {/* ২. ফর্ম + পাশে ফোনে যা বলবেন / আসা পর্যন্ত */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
        <section id="request" className="scroll-mt-40 rounded-card border border-border bg-surface p-5 sm:p-7">
          <h2 className="font-heading text-xl font-medium">{t.formT}</h2>
          <p className="mt-1 text-[0.95rem] text-muted">{t.formS}</p>
          <div className="mt-5"><AmbulanceForm lang={lang} district={district} /></div>
        </section>

        <aside className="grid gap-4">
          <div className="rounded-card border border-border bg-surface p-5">
            <h2 className="flex items-center gap-2 font-medium"><ClipboardList className="h-5 w-5 text-primary-ink" aria-hidden /> {t.sayT}</h2>
            <ol className="mt-3 space-y-2.5 text-[0.95rem] text-muted">
              {t.say.map((s, i) => (
                <li key={s} className="flex gap-2.5"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-background text-xs font-medium text-text">{num(lang, i + 1)}</span>{s}</li>
              ))}
            </ol>
          </div>
          <div className="rounded-card border border-border bg-surface p-5">
            <h2 className="flex items-center gap-2 font-medium"><BedDouble className="h-5 w-5 text-primary-ink" aria-hidden /> {t.waitT}</h2>
            <ul className="mt-3 space-y-2.5 text-[0.95rem] text-muted">
              {t.wait.map((s) => <li key={s} className="flex gap-2.5"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{s}</li>)}
            </ul>
          </div>
        </aside>
      </div>

      {/* ৩. কোন অ্যাম্বুলেন্স */}
      <section className="mt-12">
        <h2 className="font-heading text-xl font-medium">{t.typesT}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {t.types.map((x, i) => {
            const Icon = typeIcons[i];
            return (
              <li key={x.t} className="rounded-card border border-border bg-surface p-5">
                <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-primary-ink"><Icon className="h-5 w-5" /></span>
                <p className="mt-3 font-medium">{x.t}</p>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{x.d}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ৪. সেবাদাতা */}
      <section className="mt-12 flex flex-col gap-4 rounded-card border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="flex items-start gap-3">
          <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-ink"><HandHeart className="h-5 w-5" /></span>
          <div>
            <p className="font-medium">{t.joinT}</p>
            <p className="text-[0.95rem] text-muted">{t.joinS}</p>
          </div>
        </div>
        <Link href="/join" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border border-border px-6 font-medium text-primary-ink transition hover:border-primary hover:bg-primary-soft">{t.join}</Link>
      </section>
    </div>
  );
}
