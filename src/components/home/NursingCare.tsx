import { ArrowRight, BadgeCheck, Check, Clock, MapPin } from "lucide-react";
import HealthIcon, { type HealthIconName } from "../icons/HealthIcon";
import Button from "../Button";
import { lp, type Lang } from "@/lib/i18n";

/*
 * Nursing & home care — an animated picture story for people who read little:
 * a nurse walks to the patient's house, the door lights up, a heartbeat shows in the
 * window and the visit is marked done. Loops every 10s while on screen
 * (keyframes "nc-*" in globals.css; with reduced motion it shows the final picture).
 * The service is not live yet, so the button goes to the "Coming soon" page.
 */

const icons: HealthIconName[] = ["nurse", "family", "stitches", "pills", "baby", "heart"];

const T = {
  en: {
    eyebrow: "Nurses & home care", title: "A trained nurse, right at your home",
    lead: "No need to travel when someone is sick. Book a verified nurse to come and care for them at home.",
    items: [
      { title: "Nurse visit at home", text: "Check-ups and care at your door" },
      { title: "Elderly & bed-rest care", text: "Daily help for older patients" },
      { title: "Dressing after surgery", text: "Wound care and stitches" },
      { title: "Injections & saline", text: "As your doctor prescribed" },
      { title: "Mother & newborn care", text: "Support after delivery" },
      { title: "BP & sugar checks", text: "Regular checks at home" },
    ],
    cta: "Explore nursing care", soon: "Booking is coming soon",
    scene: "A nurse walks to a patient's home and the visit is done",
    chip1: "Nurse on the way", chip2: "Verified nurse at your door", chip3: "Care done at home",
  },
  bn: {
    eyebrow: "নার্স ও হোম কেয়ার", title: "প্রশিক্ষিত নার্স, আপনার বাড়িতেই",
    lead: "অসুস্থ মানুষকে নিয়ে দূরে ছোটাছুটির দরকার নেই। যাচাই করা নার্স বাড়িতে এসেই যত্ন নেবেন।",
    items: [
      { title: "বাসায় নার্সের সেবা", text: "ঘরে বসেই চেকআপ আর যত্ন" },
      { title: "বয়স্ক ও শয্যাশায়ী রোগীর যত্ন", text: "প্রতিদিনের দেখাশোনা" },
      { title: "অপারেশনের পর ড্রেসিং", text: "ক্ষত পরিষ্কার আর সেলাইয়ের যত্ন" },
      { title: "ইনজেকশন ও স্যালাইন", text: "ডাক্তারের দেওয়া প্রেসক্রিপশন মতো" },
      { title: "মা ও নবজাতকের যত্ন", text: "প্রসবের পরে পাশে থাকা" },
      { title: "প্রেশার ও ডায়াবেটিস মাপা", text: "নিয়মিত বাসায় এসে মাপা" },
    ],
    cta: "নার্সিং সেবা দেখুন", soon: "বুকিং শীঘ্রই চালু হবে",
    scene: "একজন নার্স রোগীর বাড়িতে হেঁটে যান, সেবা শেষ হয়",
    chip1: "নার্স আসছেন", chip2: "যাচাই করা নার্স আপনার দরজায়", chip3: "বাসাতেই সেবা শেষ",
  },
};
type Tx = (typeof T)["en"];

export default function NursingCare({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section id="nursing" className="scroll-mt-40 bg-background py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        {/* Animated scene */}
        <div className="relative order-first mx-auto w-full max-w-[520px] lg:order-last">
          <NurseScene t={t} />
        </div>

        <div>
          <p className="text-sm font-semibold text-primary-ink">{t.eyebrow}</p>
          <h2 className="mt-2 text-[1.75rem] font-bold leading-tight sm:text-4xl">{t.title}</h2>
          <p className="mt-3 max-w-xl text-lg text-muted">
            {t.lead}
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {t.items.map((s, i) => (
              <li key={s.title} className="group flex items-center gap-3 rounded-card border border-border bg-surface p-3 transition hover:-translate-y-0.5 hover:border-primary hover:shadow-soft">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary-ink transition group-hover:bg-primary group-hover:text-surface">
                  <HealthIcon name={icons[i]} className="h-7 w-7" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold leading-snug">{s.title}</span>
                  <span className="block text-sm text-muted">{s.text}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button href={lp(lang, "/nurses")} size="lg" className="rounded-full" icon={<ArrowRight />}>
              {t.cta}
            </Button>
            <span className="inline-flex items-center gap-1.5 text-muted">
              <Clock className="h-4 w-4" aria-hidden /> {t.soon}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function NurseScene({ t }: { t: Tx }) {
  return (
    <div className="relative" aria-label={t.scene} role="img">
      <svg viewBox="0 0 420 340" className="h-auto w-full" aria-hidden>
        {/* soft backdrop + ground */}
        <circle cx="230" cy="175" r="150" className="fill-primary-soft" />
        <path d="M20 292h380" className="stroke-border" strokeWidth="4" strokeLinecap="round" />
        {/* path dots the nurse walks along */}
        <g className="fill-primary/30">
          {[40, 70, 100, 130, 160].map((x) => (
            <circle key={x} cx={x} cy="300" r="3" />
          ))}
        </g>

        {/* tree */}
        <rect x="370" y="236" width="8" height="56" rx="3" className="fill-primary-ink/60" />
        <circle cx="374" cy="222" r="24" className="fill-primary/50" />

        {/* house */}
        <rect x="240" y="150" width="128" height="142" rx="6" className="fill-surface stroke-border" strokeWidth="3" />
        <path d="M226 158 304 92 382 158Z" className="fill-primary" strokeLinejoin="round" />
        <path d="M226 158 304 92 382 158" fill="none" className="stroke-primary-ink" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        {/* door + glow when the nurse arrives */}
        <rect x="256" y="214" width="40" height="78" rx="5" className="fill-primary-soft stroke-primary-ink" strokeWidth="2.5" />
        <rect x="256" y="214" width="40" height="78" rx="5" className="nc-door fill-primary" />
        <circle cx="288" cy="256" r="3" className="fill-primary-ink" />
        {/* window with a heartbeat */}
        <rect x="310" y="178" width="46" height="40" rx="5" className="fill-primary-soft stroke-primary-ink" strokeWidth="2.5" />
        <polyline
          points="314,200 323,200 328,188 334,212 340,194 345,200 352,200"
          fill="none"
          className="nc-beat stroke-primary-ink"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
        />

        {/* nurse (walks in from the left) */}
        <g className="nc-walk">
          <g className="nc-bob">
            {/* legs */}
            <rect x="192" y="260" width="7" height="30" rx="3" className="fill-text" />
            <rect x="203" y="260" width="7" height="30" rx="3" className="fill-text" />
            {/* uniform */}
            <rect x="186" y="218" width="30" height="48" rx="10" className="fill-primary" />
            <path d="M201 222v40" className="stroke-primary-ink" strokeWidth="2" />
            {/* arm + bag */}
            <path d="M214 230l8 16" className="stroke-primary" strokeWidth="7" strokeLinecap="round" />
            <rect x="214" y="244" width="22" height="17" rx="4" className="fill-surface stroke-primary-ink" strokeWidth="2.5" />
            <path d="M225 248v9M220.5 252.5h9" className="stroke-primary-ink" strokeWidth="2.5" strokeLinecap="round" />
            {/* head + cap */}
            <circle cx="201" cy="202" r="13" style={{ fill: "var(--avatar-skin-1)" }} />
            <path d="M188 200c0-9 6-14 13-14s13 5 13 14c-3-4-7-6-13-6s-10 2-13 6z" style={{ fill: "var(--avatar-hair)" }} />
            <rect x="189" y="183" width="24" height="9" rx="3" className="fill-surface stroke-border" strokeWidth="1.5" />
            <path d="M201 184.5v6M198 187.5h6" className="stroke-primary-ink" strokeWidth="2" strokeLinecap="round" />
            <circle cx="197" cy="203" r="1.6" style={{ fill: "var(--avatar-hair)" }} />
            <circle cx="206" cy="203" r="1.6" style={{ fill: "var(--avatar-hair)" }} />
            <path d="M197.5 208.5c2 1.6 4.5 1.6 6.5 0" fill="none" style={{ stroke: "var(--avatar-hair)" }} strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </g>
      </svg>

      {/* status chips that change as the story plays */}
      <span className="nc-chip nc-chip-1 absolute left-0 top-[8%] inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-sm font-semibold shadow-lift">
        <span className="relative grid h-6 w-6 place-items-center rounded-full bg-primary-soft text-primary-ink">
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          <span className="nc-ping absolute inset-0 rounded-full border-2 border-primary" />
        </span>
        {t.chip1}
      </span>
      <span className="nc-chip nc-chip-2 absolute left-0 top-[8%] inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-sm font-semibold shadow-lift">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-primary-soft text-primary-ink">
          <BadgeCheck className="h-4 w-4" aria-hidden />
        </span>
        {t.chip2}
      </span>
      <span className="nc-chip nc-chip-3 absolute left-0 top-[8%] inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-sm font-semibold shadow-lift">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-surface">
          <Check className="h-4 w-4" aria-hidden />
        </span>
        {t.chip3}
      </span>
    </div>
  );
}
