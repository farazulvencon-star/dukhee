import { Check } from "lucide-react";
import Badge from "../Badge";
import SectionTitle from "../SectionTitle";
import { PulseStitch } from "../decor/Kantha";

const perks = ["ডাক্তার ও ডায়াগনস্টিকে ছাড়", "কিছু সেবা বিনামূল্যে", "মেডিকেল ক্যাম্পে অগ্রাধিকার"];

export default function HealthCardSection() {
  return (
    <section id="health-card" className="scroll-mt-20 overflow-hidden bg-primary py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2 md:gap-16">
        <div>
          <SectionTitle tone="light" align="left" eyebrow="সুবিধাবঞ্চিতদের পাশে" title="দূঃখি হেলথ কার্ড" subtitle="চিকিৎসার খরচ কমাতে একটি কার্ড।" />
          <ul className="space-y-4">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-lg text-surface">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-surface/15">
                  <Check className="h-4 w-4" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Badge variant="warning" className="mt-8">আবেদন শীঘ্রই চালু হবে</Badge>
        </div>

        {/* কার্ডের নকশা — নমুনা, আসল তথ্য নয় */}
        <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-sm" aria-hidden>
          <div className="absolute inset-x-6 -bottom-5 top-6 rounded-[22px] bg-green/60 blur-2xl" />
          <div className="relative aspect-[1.586/1] -rotate-3 overflow-hidden rounded-[22px] bg-gradient-to-br from-surface to-primary-soft p-5 text-primary shadow-lift transition-transform duration-500 hover:rotate-0 sm:p-6">
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="font-heading font-wide text-2xl font-bold">দূঃখি</span>
                <span className="rounded-full bg-primary px-3 py-0.5 text-sm font-semibold text-surface">হেলথ কার্ড</span>
              </div>
              <PulseStitch className="h-7 w-44 text-green [animation:none] [clip-path:none]" />
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-mono text-lg tracking-[0.18em] text-text">DK •••• ••••</p>
                  <p className="text-sm text-muted">নমুনা নকশা</p>
                </div>
                <span className="h-9 w-12 rounded-md bg-gradient-to-br from-rating to-rating/60" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
