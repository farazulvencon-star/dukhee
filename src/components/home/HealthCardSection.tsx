import { Check, HeartPulse } from "lucide-react";
import Badge from "../Badge";
import Button from "../Button";
import SectionTitle from "../SectionTitle";
import { lp, type Lang } from "@/lib/i18n";

const T = {
  en: {
    eyebrow: "For underserved people", title: "Dukhee Health Card", sub: "One card to lower the cost of care.",
    perks: ["Discounts at doctors and diagnostics", "Some services free of charge", "Priority at medical camps"],
    more: "Learn more", soon: "Applications open soon", card: "Health Card", sample: "Sample design",
  },
  bn: {
    eyebrow: "অসহায় ও সুবিধাবঞ্চিত মানুষের জন্য", title: "দূঃখি হেলথ কার্ড", sub: "একটি কার্ডেই চিকিৎসার খরচ কমবে।",
    perks: ["ডাক্তার দেখানো আর টেস্টে ছাড়", "কিছু সেবা একদম বিনামূল্যে", "মেডিকেল ক্যাম্পে আগে সুযোগ"],
    more: "বিস্তারিত জানুন", soon: "আবেদন শীঘ্রই শুরু হবে", card: "হেলথ কার্ড", sample: "নমুনা ডিজাইন",
  },
};

export default function HealthCardSection({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section id="health-card" className="mx-auto max-w-6xl scroll-mt-40 px-4">
      <div className="grid items-center gap-12 overflow-hidden rounded-[24px] bg-gradient-to-br from-primary-soft via-surface to-background p-6 sm:p-12 md:grid-cols-2 md:gap-16">
        <div>
          <SectionTitle align="left" eyebrow={t.eyebrow} title={t.title} subtitle={t.sub} className="mb-6" />
          <ul className="space-y-3">
            {t.perks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-lg">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-surface">
                  <Check className="h-4 w-4" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={lp(lang, "/health-card")} variant="outline">{t.more}</Button>
            <Badge variant="soon">{t.soon}</Badge>
          </div>
        </div>

        {/* Card design — a sample, not real data */}
        <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-sm" aria-hidden>
          <div className="relative aspect-[1.586/1] -rotate-3 overflow-hidden rounded-[20px] bg-gradient-to-br from-primary to-primary-hover p-5 text-surface shadow-lift transition-transform duration-500 hover:rotate-0 sm:p-6">
            <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-surface/10" />
            <span className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-surface/10" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="flex items-center gap-2 font-heading text-xl font-extrabold"><HeartPulse className="h-6 w-6" /> Dukhee</span>
                <span className="rounded-full bg-surface/20 px-3 py-0.5 text-sm font-semibold">{t.card}</span>
              </div>
              <span className="h-8 w-11 rounded-md bg-surface/40" />
              <div>
                <p className="font-mono text-lg tracking-[0.18em]">DK •••• ••••</p>
                <p className="text-sm text-surface/80">{t.sample}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
