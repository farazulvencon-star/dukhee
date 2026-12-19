import type { CSSProperties } from "react";
import { Droplet, HeartHandshake, PhoneCall, ShieldCheck, UserPlus } from "lucide-react";
import Button from "../Button";
import { lp, num, type Lang } from "@/lib/i18n";

/*
 * Blood donor network — how it works, told with an animated picture:
 * donors join the network around Dukhee (they pop in one by one), then a patient needs
 * B+ blood, the matching donor lights up, a red line runs donor → Dukhee → patient and
 * the chips say "Donor found" → "Blood arranged". The request part loops every 10s
 * ("bn-*" keyframes in globals.css; reduced motion shows the final picture).
 * No numbers are claimed. A donor's phone number is shared only with their consent.
 */

const CX = 210;
const CY = 168;
const R = 122;
const groups = ["A+", "O+", "AB+", "B+", "O-", "A-", "B-"];
const MATCH = "B+";
const PATIENT = { x: 210, y: 306 };

const donors = groups.map((g, i) => {
  const a = ((-172 + (i * 164) / (groups.length - 1)) * Math.PI) / 180;
  return { g, x: +(CX + R * Math.cos(a)).toFixed(1), y: +(CY + R * Math.sin(a)).toFixed(1) };
});
const match = donors.find((d) => d.g === MATCH)!;

const stepIcons = [UserPlus, ShieldCheck, PhoneCall, HeartHandshake];

const T = {
  en: {
    eyebrow: "Blood donor network", title: "When you need blood, we find a donor for you",
    lead: "We build a network of blood donors — and when someone needs blood, our team finds a matching donor and helps arrange it.",
    steps: [
      { title: "We collect donors", text: "Willing people join with their blood group and area." },
      { title: "We keep the network ready", text: "Donors are checked and asked again before each request." },
      { title: "You ask for blood", text: "Tell us the blood group, hospital and when you need it." },
      { title: "We arrange a donor", text: "Our team finds a nearby match and connects you — with the donor's consent." },
    ],
    consent: "A donor's phone number is never shown or shared without their consent.",
    donor: "Become a donor", request: "Request blood", soon: "Online sign-up and requests are coming soon.",
    scene: "Blood donors are connected through Dukhee; a matching B+ donor is found for a patient", hub: "Dukhee",
    chip1: "Patient needs B+ blood", chip2: "B+ donor found nearby", chip3: "Blood arranged ✓",
  },
  bn: {
    eyebrow: "রক্তদাতা নেটওয়ার্ক", title: "রক্ত লাগলে, রক্তদাতা খুঁজে দিই আমরা",
    lead: "আমরা রক্তদাতাদের একটি নেটওয়ার্ক গড়ছি। কারো রক্ত লাগলে আমাদের টিম মিলে যাওয়া গ্রুপের রক্তদাতা খুঁজে রক্তের ব্যবস্থা করে দেয়।",
    steps: [
      { title: "রক্তদাতা সংগ্রহ", text: "ইচ্ছুক মানুষ রক্তের গ্রুপ আর এলাকা দিয়ে নাম লেখান।" },
      { title: "নেটওয়ার্ক সবসময় তৈরি", text: "রক্তদাতাদের যাচাই করা হয়, প্রতিবার অনুরোধের আগে আবার জিজ্ঞেস করা হয়।" },
      { title: "আপনি রক্ত চান", text: "রক্তের গ্রুপ, হাসপাতাল আর কখন লাগবে — আমাদের জানান।" },
      { title: "আমরা রক্তদাতা মিলিয়ে দিই", text: "টিম কাছের মিলে যাওয়া রক্তদাতা খুঁজে আপনার সাথে যোগাযোগ করিয়ে দেয় — রক্তদাতার সম্মতিতে।" },
    ],
    consent: "রক্তদাতার অনুমতি ছাড়া তাঁর ফোন নম্বর কখনো দেখানো বা কাউকে দেওয়া হয় না।",
    donor: "রক্তদাতা হোন", request: "রক্তের অনুরোধ করুন", soon: "অনলাইনে নাম লেখানো আর অনুরোধ শীঘ্রই চালু হবে।",
    scene: "রক্তদাতারা দূঃখির মাধ্যমে যুক্ত; একজন রোগীর জন্য B+ রক্তদাতা পাওয়া গেছে", hub: "দূঃখি",
    chip1: "রোগীর B+ রক্ত লাগবে", chip2: "কাছেই B+ রক্তদাতা পাওয়া গেছে", chip3: "রক্তের ব্যবস্থা হয়েছে ✓",
  },
};
type Tx = (typeof T)["en"];

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function BloodNetwork({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section id="blood-network" className="scroll-mt-40 bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <p className="mb-2 inline-flex items-center gap-1.5 text-sm font-semibold text-emergency">
            <Droplet className="h-4 w-4" aria-hidden /> {t.eyebrow}
          </p>
          <h2 className="text-[1.75rem] font-bold leading-tight sm:text-4xl">{t.title}</h2>
          <p className="mt-3 text-lg text-muted">
            {t.lead}
          </p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div className="relative mx-auto w-full max-w-[520px]">
            <NetworkScene t={t} />
          </div>

          <div>
            <ol className="relative space-y-3">
              {t.steps.map(({ title, text }, i) => {
                const Icon = stepIcons[i];
                return (
                <li key={title} className="relative flex gap-4 rounded-card border border-border bg-surface p-4 transition hover:border-emergency/40 hover:shadow-soft">
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emergency-soft text-emergency">
                    <Icon className="h-6 w-6" aria-hidden />
                    <span className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full bg-emergency text-xs font-bold text-surface">{num(lang, i + 1)}</span>
                  </span>
                  <span>
                    <span className="block text-lg font-semibold leading-snug">{title}</span>
                    <span className="block text-muted">{text}</span>
                  </span>
                </li>
                );
              })}
            </ol>

            <p className="mt-5 flex items-start gap-2 font-medium">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-strong" aria-hidden />
              {t.consent}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={lp(lang, "/blood")} variant="emergency" size="lg" className="rounded-full" icon={<Droplet />}>
                {t.donor}
              </Button>
              <Button href={lp(lang, "/blood")} variant="outline" size="lg" className="rounded-full">
                {t.request}
              </Button>
            </div>
            <p className="mt-3 text-sm text-muted">{t.soon}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function NetworkScene({ t }: { t: Tx }) {
  return (
    <div className="relative pb-12 lg:pb-0" role="img" aria-label={t.scene}>
      <svg viewBox="0 0 420 350" className="h-auto w-full" aria-hidden>
        <circle cx={CX} cy={CY} r={R + 34} className="fill-emergency-soft/60" />
        <circle cx={CX} cy={CY} r={R} fill="none" className="stroke-emergency/15" strokeWidth="2" strokeDasharray="4 8" />

        {/* network lines: every donor is linked to Dukhee */}
        {donors.map((d, i) => (
          <line key={`l${d.g}`} x1={CX} y1={CY} x2={d.x} y2={d.y} className="bn-link stroke-border" strokeWidth="2.5" pathLength={1} style={delay(0.2 + i * 0.18)} />
        ))}
        {/* hub → patient */}
        <line x1={CX} y1={CY} x2={PATIENT.x} y2={PATIENT.y} className="stroke-border" strokeWidth="2.5" strokeDasharray="5 6" />

        {/* the match: red route donor → Dukhee → patient */}
        <polyline
          points={`${match.x},${match.y} ${CX},${CY} ${PATIENT.x},${PATIENT.y}`}
          fill="none"
          className="bn-route stroke-emergency"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
        />

        {/* donors */}
        {donors.map((d, i) => {
          const isMatch = d.g === MATCH;
          return (
            <g key={d.g} className="bn-node" style={{ ...delay(0.2 + i * 0.18), transformOrigin: `${d.x}px ${d.y}px` }}>
              {isMatch && <circle cx={d.x} cy={d.y} r="22" className="bn-ring fill-none stroke-emergency" strokeWidth="3" style={{ transformOrigin: `${d.x}px ${d.y}px` }} />}
              <circle cx={d.x} cy={d.y} r="22" className={isMatch ? "bn-match fill-emergency" : "fill-surface stroke-emergency/30"} strokeWidth="2" />
              <text
                x={d.x}
                y={d.y + 5}
                textAnchor="middle"
                className={`font-heading text-[14px] font-extrabold ${isMatch ? "bn-match-text fill-surface" : "fill-emergency"}`}
              >
                {d.g}
              </text>
            </g>
          );
        })}

        {/* Dukhee hub */}
        <circle cx={CX} cy={CY} r="40" className="bn-hub-ring fill-none stroke-primary" strokeWidth="3" style={{ transformOrigin: `${CX}px ${CY}px` }} />
        <circle cx={CX} cy={CY} r="38" className="fill-primary" />
        <path
          d={`M${CX} ${CY + 9}c-9-7-15-12-15-19a7.5 7.5 0 0 1 15-3 7.5 7.5 0 0 1 15 3c0 7-6 12-15 19z`}
          className="fill-surface"
        />
        <text x={CX} y={CY + 26} textAnchor="middle" className="fill-surface font-heading text-[11px] font-bold">{t.hub}</text>

        {/* patient in hospital */}
        <g>
          <circle cx={PATIENT.x} cy={PATIENT.y} r="30" className="bn-patient-ring fill-none stroke-emergency" strokeWidth="3" style={{ transformOrigin: `${PATIENT.x}px ${PATIENT.y}px` }} />
          <rect x={PATIENT.x - 28} y={PATIENT.y - 24} width="56" height="48" rx="12" className="fill-surface stroke-emergency/40" strokeWidth="2.5" />
          {/* bed + person */}
          <rect x={PATIENT.x - 18} y={PATIENT.y + 4} width="36" height="6" rx="3" className="fill-emergency/70" />
          <rect x={PATIENT.x - 18} y={PATIENT.y - 4} width="5" height="16" rx="2" className="fill-emergency/70" />
          <circle cx={PATIENT.x - 6} cy={PATIENT.y - 2} r="5" style={{ fill: "var(--avatar-skin-1)" }} />
          <rect x={PATIENT.x} y={PATIENT.y - 4} width="16" height="8" rx="4" className="fill-emergency-soft" />
          {/* plus sign */}
          <path d={`M${PATIENT.x + 13} ${PATIENT.y - 19}v10M${PATIENT.x + 8} ${PATIENT.y - 14}h10`} className="stroke-emergency" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>

      {/* chips that tell the story (all in one spot; below the picture on small screens) */}
      <div className="absolute inset-x-0 bottom-0 grid justify-items-center lg:bottom-[2%] lg:justify-items-end">
      <span className="bn-chip bn-chip-1 col-start-1 row-start-1 inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-sm font-semibold shadow-lift">
        <span className="relative grid h-6 w-6 place-items-center rounded-full bg-emergency text-surface">
          <Droplet className="h-3.5 w-3.5" aria-hidden />
        </span>
        {t.chip1}
      </span>
      <span className="bn-chip bn-chip-2 col-start-1 row-start-1 inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-sm font-semibold shadow-lift">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-emergency-soft text-emergency">
          <HeartHandshake className="h-3.5 w-3.5" aria-hidden />
        </span>
        {t.chip2}
      </span>
      <span className="bn-chip bn-chip-3 col-start-1 row-start-1 inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-sm font-semibold shadow-lift">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-green text-surface">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
        </span>
        {t.chip3}
      </span>
      </div>
    </div>
  );
}
