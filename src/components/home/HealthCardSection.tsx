import { ShieldCheck } from "lucide-react";
import Badge from "../Badge";

const perks = ["ডাক্তার ও ডায়াগনস্টিকে ছাড়", "কিছু সেবা বিনামূল্যে", "মেডিকেল ক্যাম্পে অগ্রাধিকার"];

export default function HealthCardSection() {
  return (
    <section id="health-card" className="scroll-mt-20 bg-surface py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-primary sm:text-3xl">দূঃখি হেলথ কার্ড</h2>
          <p className="mt-3 text-muted">সুবিধাবঞ্চিত মানুষের চিকিৎসা খরচ কমাতে একটি কার্ড।</p>
          <ul className="mt-5 space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-green" aria-hidden /> <span>{p}</span>
              </li>
            ))}
          </ul>
          <Badge variant="soon" className="mt-6">আবেদন শীঘ্রই চালু হবে</Badge>
        </div>

        {/* কার্ডের নকশা — নমুনা, আসল তথ্য নয় */}
        <div className="mx-auto w-full max-w-sm" aria-hidden>
          <div className="relative aspect-[1.6/1] -rotate-2 overflow-hidden rounded-[20px] bg-gradient-to-br from-primary via-primary to-green p-6 text-surface shadow-lift transition-transform duration-500 hover:rotate-0">
            <span className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-surface/10" />
            <span className="absolute -bottom-14 -left-8 h-36 w-36 rounded-full bg-rating/25" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="font-heading text-2xl font-bold">দূঃখি</span>
                <span className="rounded-full bg-surface/15 px-3 py-0.5 text-sm">হেলথ কার্ড</span>
              </div>
              <span className="h-8 w-11 rounded-md bg-gradient-to-br from-rating to-rating/60" />
              <div>
                <p className="font-mono text-lg tracking-[0.2em]">DK •••• ••••</p>
                <p className="text-sm text-surface/75">নমুনা নকশা</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
