import Link from "next/link";
import { Droplet, ShieldCheck } from "lucide-react";
import Button from "../Button";
import { bloodGroups } from "@/lib/blood";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    title: "Give blood, save lives", lead: "Register as a blood donor so people can find you when it matters.",
    consent: "Your phone number is never shown — only our team calls you", cta: "Become a donor",
    need: "Which blood group do you need?", find: (g: string) => `Find ${g} blood donors`,
  },
  bn: {
    title: "রক্ত দিন, জীবন বাঁচান", lead: "রক্তদাতা হিসেবে নাম লেখান — বিপদের সময় মানুষ যেন আপনাকে খুঁজে পায়।",
    consent: "আপনার ফোন নম্বর কখনো দেখানো হয় না — শুধু আমাদের টিম ফোন করে", cta: "রক্তদাতা হোন",
    need: "কোন গ্রুপের রক্ত লাগবে?", find: (g: string) => `${g} গ্রুপের রক্তদাতা খুঁজুন`,
  },
};

export default function BloodCta({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <div className="grid items-center gap-8 rounded-[24px] border border-emergency/15 bg-emergency-soft/60 p-6 sm:p-10 md:grid-cols-2 md:gap-12">
        <div>
          <span className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-emergency text-surface">
            <Droplet className="h-6 w-6" aria-hidden />
          </span>
          <h2 className="text-[1.75rem] font-extrabold leading-tight sm:text-4xl">{t.title}</h2>
          <p className="mt-3 text-lg text-muted">{t.lead}</p>
          <p className="mt-4 flex items-center gap-2 font-medium">
            <ShieldCheck className="h-5 w-5 shrink-0 text-green-strong" aria-hidden /> {t.consent}
          </p>
          <Button href="/blood/register" variant="emergency" size="lg" className="mt-7 rounded-full" icon={<Droplet />}>{t.cta}</Button>
        </div>
        <div className="rounded-[20px] bg-surface p-5 shadow-soft sm:p-6">
          <p className="mb-4 font-semibold">{t.need}</p>
          <ul className="grid grid-cols-4 gap-2 sm:gap-3">
            {bloodGroups.map((g) => (
              <li key={g}>
                <Link href={`/blood?group=${encodeURIComponent(g)}`} aria-label={t.find(g)} className="grid aspect-square min-h-14 place-items-center rounded-card border border-emergency/20 font-heading text-xl font-bold text-emergency transition hover:border-emergency hover:bg-emergency hover:text-surface">
                  {g}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
