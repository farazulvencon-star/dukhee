import Link from "next/link";
import { Droplet, ShieldCheck } from "lucide-react";
import Button from "../Button";
import { StitchLine } from "../decor/Kantha";
import { bloodGroups } from "@/lib/blood";

export default function BloodCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="stitched relative grid items-center gap-8 overflow-hidden rounded-card bg-emergency-soft p-6 [--stitch:var(--color-emergency)] sm:p-10 md:grid-cols-[1.2fr_1fr]">
        <Droplet aria-hidden className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 text-emergency/[0.07]" strokeWidth={1} />
        <div className="relative">
          <span className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-emergency text-surface">
            <Droplet className="h-6 w-6" aria-hidden />
          </span>
          <h2 className="text-2xl font-bold sm:text-3xl">রক্ত দিন, জীবন বাঁচান</h2>
          <p className="mt-2 text-muted">রক্তদাতা হিসেবে নাম লেখান। দরকারে মানুষ আপনাকে খুঁজে পাবে।</p>
          <p className="mt-3 flex items-center gap-2 text-sm font-medium">
            <ShieldCheck className="h-4 w-4 text-green-strong" aria-hidden /> আপনার অনুমতি ছাড়া ফোন নম্বর দেখানো হবে না
          </p>
          <Button href="/blood" variant="emergency" size="lg" className="mt-6" icon={<Droplet />}>রক্তদাতা হোন</Button>
        </div>
        <div className="relative">
          <p className="mb-3 font-semibold">কোন গ্রুপ দরকার?</p>
          <ul className="grid grid-cols-4 gap-2">
            {bloodGroups.map((g) => (
              <li key={g}>
                <Link href={`/blood?group=${encodeURIComponent(g)}`} className="grid min-h-14 place-items-center rounded-btn border border-emergency/20 bg-surface font-heading text-xl font-bold text-emergency transition hover:-translate-y-0.5 hover:border-emergency hover:shadow-soft" aria-label={`${g} রক্তদাতা খুঁজুন`}>
                  {g}
                </Link>
              </li>
            ))}
          </ul>
          <StitchLine className="mt-4 text-emergency/30" />
        </div>
      </div>
    </section>
  );
}
