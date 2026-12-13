import Link from "next/link";
import { Droplet, ShieldCheck } from "lucide-react";
import Button from "../Button";
import { bloodGroups } from "@/lib/blood";

export default function BloodCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <div className="grid items-center gap-8 rounded-[24px] bg-emergency-soft p-6 sm:p-10 md:grid-cols-2 md:gap-12">
        <div>
          <span className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-emergency text-surface">
            <Droplet className="h-6 w-6" aria-hidden />
          </span>
          <h2 className="text-[1.75rem] font-bold leading-tight sm:text-4xl">রক্ত দিন, জীবন বাঁচান</h2>
          <p className="mt-3 text-lg text-muted">রক্তদাতা হিসেবে নাম লেখান। দরকারে মানুষ আপনাকে খুঁজে পাবে।</p>
          <p className="mt-4 flex items-center gap-2 font-medium">
            <ShieldCheck className="h-5 w-5 shrink-0 text-green-strong" aria-hidden /> অনুমতি ছাড়া ফোন নম্বর দেখানো হবে না
          </p>
          <Button href="/blood" variant="emergency" size="lg" className="mt-7" icon={<Droplet />}>রক্তদাতা হোন</Button>
        </div>
        <div className="rounded-[20px] bg-surface p-5 sm:p-6">
          <p className="mb-4 font-semibold">কোন গ্রুপের রক্ত দরকার?</p>
          <ul className="grid grid-cols-4 gap-2 sm:gap-3">
            {bloodGroups.map((g) => (
              <li key={g}>
                <Link href={`/blood?group=${encodeURIComponent(g)}`} aria-label={`${g} রক্তদাতা খুঁজুন`} className="grid aspect-square min-h-14 place-items-center rounded-card border border-emergency/20 font-heading text-xl font-bold text-emergency transition hover:border-emergency hover:bg-emergency hover:text-surface">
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
