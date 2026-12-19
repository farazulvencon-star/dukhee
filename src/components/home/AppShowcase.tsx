import type { CSSProperties } from "react";
import { BadgeCheck, CalendarCheck, Droplet, IdCard, Siren, Tent, Search, HeartPulse, Check, type LucideIcon } from "lucide-react";
import HealthIcon, { type HealthIconName } from "../icons/HealthIcon";
import type { Lang } from "@/lib/i18n";

/*
 * Full-width primary band (like a "why our app" section): what Dukhee brings, with a phone on the right.
 * Content = our own planned services, launching step by step (no telemedicine/medicine/payments claims).
 * Phone screen is a SAMPLE design. Items/chips animate in via ScrollReveal's .is-visible (tr-rise / tr-float in globals.css).
 */
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const featureIcons: LucideIcon[] = [BadgeCheck, CalendarCheck, Droplet, IdCard, Siren, Tent];

const tiles: { icon: HealthIconName; red?: boolean }[] = [
  { icon: "stethoscope" }, { icon: "hospital" }, { icon: "bloodDrop", red: true },
  { icon: "ambulance", red: true }, { icon: "nurse" }, { icon: "healthCard" },
];

const T = {
  en: {
    title: "Easy healthcare for every village and town",
    lead: "Dukhee brings verified doctors, hospitals, blood donors and the Health Card together — in one simple place. Launching step by step.",
    features: [
      { title: "Verified doctors near you", text: "Find doctors by specialty, symptom, district or name — every one BMDC-checked." },
      { title: "Book your serial from home", text: "Pick a day and time on your phone. No more waiting in long lines." },
      { title: "Blood donors when you need them", text: "Search by blood group and district. Numbers are shared only with consent." },
      { title: "Dukhee Health Card", text: "Lower costs at doctors and diagnostics, and priority at medical camps." },
      { title: "Emergency help", text: "Call the national emergency number 999 in one tap, any time." },
      { title: "Free medical camps", text: "Know when a free health camp is coming to your area." },
    ],
    tiles: ["Doctors", "Hospitals", "Blood", "Ambulance", "Nurses", "Health Card"],
    hello: "Hello! How can we help?", search: "Search doctors, hospitals…", card: "Dukhee Health Card", cardText: "Lower cost care — coming soon",
    chip1: "Verified doctor", chip2: "Donor found", chip3: "Serial booked", sample: "Sample screen — the app is coming soon.",
  },
  bn: {
    title: "প্রতিটি গ্রাম আর শহরের জন্য সহজ চিকিৎসা",
    lead: "যাচাই করা ডাক্তার, হাসপাতাল, রক্তদাতা আর হেলথ কার্ড — সব এক সহজ জায়গায় এনে দিচ্ছে দূঃখি। সেবাগুলো ধাপে ধাপে চালু হচ্ছে।",
    features: [
      { title: "কাছেই যাচাই করা ডাক্তার", text: "বিভাগ, রোগের লক্ষণ, জেলা বা নাম দিয়ে ডাক্তার খুঁজুন — প্রত্যেকের BMDC নিবন্ধন যাচাই করা।" },
      { title: "ঘরে বসেই সিরিয়াল", text: "মোবাইলে দিন আর সময় বেছে নিন। লম্বা লাইনে আর দাঁড়াতে হবে না।" },
      { title: "দরকারের সময় রক্তদাতা", text: "রক্তের গ্রুপ আর জেলা দিয়ে খুঁজুন। অনুমতি ছাড়া কারো নম্বর দেওয়া হয় না।" },
      { title: "দূঃখি হেলথ কার্ড", text: "ডাক্তার দেখানো আর টেস্টে কম খরচ, মেডিকেল ক্যাম্পে আগে সুযোগ।" },
      { title: "জরুরি সাহায্য", text: "এক চাপেই জাতীয় জরুরি নম্বর ৯৯৯-এ ফোন — দিনে-রাতে যেকোনো সময়।" },
      { title: "ফ্রি মেডিকেল ক্যাম্প", text: "আপনার এলাকায় কবে ফ্রি স্বাস্থ্য ক্যাম্প আসছে, আগেই জেনে নিন।" },
    ],
    tiles: ["ডাক্তার", "হাসপাতাল", "রক্ত", "অ্যাম্বুলেন্স", "নার্স", "হেলথ কার্ড"],
    hello: "আসসালামু আলাইকুম! কী সাহায্য লাগবে?", search: "ডাক্তার, হাসপাতাল খুঁজুন…", card: "দূঃখি হেলথ কার্ড", cardText: "কম খরচে চিকিৎসা — শীঘ্রই আসছে",
    chip1: "যাচাই করা ডাক্তার", chip2: "রক্তদাতা পাওয়া গেছে", chip3: "সিরিয়াল হয়ে গেছে", sample: "নমুনা স্ক্রিন — অ্যাপ শীঘ্রই আসছে।",
  },
};
type Tx = (typeof T)["en"];

function Phone({ t }: { t: Tx }) {
  return (
    <div className="relative mx-auto w-fit">
      {/* soft glow */}
      <div aria-hidden className="absolute -inset-10 rounded-full bg-surface/10 blur-2xl" />
      <div className="relative h-[460px] w-[230px] rotate-[4deg] rounded-[38px] border-[9px] border-text bg-text shadow-lift">
        <span aria-hidden className="absolute left-1/2 top-1.5 z-20 h-4 w-16 -translate-x-1/2 rounded-full bg-text" />
        <div className="h-full w-full overflow-hidden rounded-[29px] bg-background text-text">
          <div className="bg-primary px-3 pb-4 pt-7 text-surface">
            <span className="flex items-center gap-1.5 font-heading text-[13px] font-extrabold">
              <span className="grid h-5 w-5 place-items-center rounded-md bg-surface text-primary-ink"><HeartPulse className="h-3 w-3" aria-hidden /></span>
              Dukhee
            </span>
            <span className="mt-2 block text-[15px] font-bold leading-snug">{t.hello}</span>
            <span className="mt-2 flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1.5 text-[11px] text-muted">
              <Search className="h-3.5 w-3.5 text-primary-ink" aria-hidden /> {t.search}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 p-2.5">
            {tiles.map(({ icon, red }, i) => (
              <span key={icon} className="flex flex-col items-center gap-1 rounded-xl bg-surface py-2 text-[10px] font-semibold shadow-soft">
                <span className={red ? "grid h-8 w-8 place-items-center rounded-lg bg-emergency-soft text-emergency" : "grid h-8 w-8 place-items-center rounded-lg bg-primary-soft text-primary-ink"}>
                  <HealthIcon name={icon} className="h-5 w-5" />
                </span>
                {t.tiles[i]}
              </span>
            ))}
          </div>
          <div className="mx-2.5 rounded-xl bg-primary-soft p-2.5">
            <span className="text-[11px] font-bold text-primary-ink">{t.card}</span>
            <span className="mt-0.5 block text-[10px] text-muted">{t.cardText}</span>
          </div>
          <div className="mx-2.5 mt-2 flex items-center gap-2 rounded-xl bg-surface p-2 shadow-soft">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-primary-soft text-primary-ink"><HealthIcon name="doctor" className="h-4 w-4" /></span>
            <span className="flex-1">
              <span className="block h-2 w-16 rounded-full bg-border" />
              <span className="mt-1 block h-2 w-10 rounded-full bg-border" />
            </span>
            <BadgeCheck className="h-4 w-4 text-primary-ink" aria-hidden />
          </div>
        </div>
      </div>

      {/* floating chips */}
      <div className="tr-rise absolute -left-8 top-28 sm:-left-24" style={d(0.6)}>
        <span className="tr-float flex items-center gap-2 whitespace-nowrap rounded-2xl bg-surface px-3 py-2 text-sm font-semibold text-text shadow-lift">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-surface"><BadgeCheck className="h-4 w-4" aria-hidden /></span>
          {t.chip1}
        </span>
      </div>
      <div className="tr-rise absolute -right-6 top-1/2 sm:-right-20" style={d(0.9)}>
        <span className="tr-float flex items-center gap-2 whitespace-nowrap rounded-2xl bg-surface px-3 py-2 text-sm font-semibold text-text shadow-lift [animation-delay:2.6s]">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-emergency-soft text-emergency"><Droplet className="h-4 w-4" aria-hidden /></span>
          {t.chip2}
        </span>
      </div>
      <div className="tr-rise absolute -left-4 bottom-14 sm:-left-16" style={d(1.2)}>
        <span className="tr-float flex items-center gap-2 whitespace-nowrap rounded-2xl bg-surface px-3 py-2 text-sm font-semibold text-text shadow-lift [animation-delay:3.2s]">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-surface"><Check className="h-4 w-4" strokeWidth={3} aria-hidden /></span>
          {t.chip3}
        </span>
      </div>
    </div>
  );
}

export default function AppShowcase({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section className="mt-4 overflow-hidden bg-primary text-surface">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 text-center sm:pt-20">
        <h2 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight text-surface sm:text-5xl">{t.title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-surface">
          {t.lead}
        </p>
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 lg:grid-cols-[1fr_auto] lg:gap-16">
        <ul className="grid min-w-0 gap-x-8 gap-y-8 sm:grid-cols-2">
          {t.features.map(({ title, text }, i) => {
            const Icon = featureIcons[i];
            return (
            <li key={title} className="tr-rise group flex gap-4" style={d(0.1 + i * 0.1)}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-surface/15 text-surface ring-1 ring-surface/25 transition duration-300 group-hover:scale-110 group-hover:bg-surface group-hover:text-primary-ink">
                <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              </span>
              <span>
                <span className="block text-lg font-bold">{title}</span>
                <span className="mt-1 block text-surface">{text}</span>
              </span>
            </li>
            );
          })}
        </ul>
        <div className="min-w-0 sm:px-24 lg:px-20">
          <Phone t={t} />
          <p className="mt-6 text-center text-sm text-surface">{t.sample}</p>
        </div>
      </div>
    </section>
  );
}
