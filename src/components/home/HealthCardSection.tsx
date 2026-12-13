import { ShieldCheck } from "lucide-react";
import Badge from "../Badge";
import SectionTitle from "../SectionTitle";
import { KanthaPattern, Lotus, PulseStitch } from "../decor/Kantha";

const perks = ["ডাক্তার ও ডায়াগনস্টিকে ছাড়", "কিছু সেবা বিনামূল্যে", "মেডিকেল ক্যাম্পে অগ্রাধিকার"];

export default function HealthCardSection() {
  return (
    <section id="health-card" className="scroll-mt-20 bg-surface py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
        <div>
          <SectionTitle align="left" eyebrow="সুবিধাবঞ্চিতদের পাশে" title="দূঃখি হেলথ কার্ড" subtitle="চিকিৎসার খরচ কমাতে একটি কার্ড।" className="mb-5" />
          <ul className="space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green-soft text-green-strong">
                  <ShieldCheck className="h-5 w-5" aria-hidden />
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <Badge variant="soon" className="mt-6">আবেদন শীঘ্রই চালু হবে</Badge>
        </div>

        {/* কার্ডের নকশা — নমুনা, আসল তথ্য নয় */}
        <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm" aria-hidden>
          <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-[20px] bg-green-soft" />
          <div className="group relative aspect-[1.6/1] -rotate-2 overflow-hidden rounded-[20px] bg-gradient-to-br from-primary via-primary to-green p-5 text-surface shadow-lift transition-transform duration-500 hover:rotate-0">
            <KanthaPattern id="card-kantha" className="text-surface opacity-[0.09]" />
            <Lotus className="absolute -right-10 -top-10 h-44 w-44 text-surface/20" />
            <span className="absolute inset-2 rounded-[14px] border-[1.5px] border-dashed border-surface/30" />
            <div className="relative flex h-full flex-col justify-between p-1">
              <div className="flex items-start justify-between">
                <span className="font-heading font-wide text-2xl font-bold">দূঃখি</span>
                <span className="rounded-full bg-surface/15 px-3 py-0.5 text-sm">হেলথ কার্ড</span>
              </div>
              <PulseStitch className="h-6 w-40 text-rating [animation:none] [clip-path:none]" />
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-mono text-lg tracking-[0.2em]">DK •••• ••••</p>
                  <p className="text-sm text-surface/75">নমুনা নকশা</p>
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
