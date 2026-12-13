import { ShieldCheck } from "lucide-react";

const perks = ["ডাক্তার ও ডায়াগনস্টিকে ছাড়", "নির্দিষ্ট কিছু বিনামূল্যে সেবা", "মেডিকেল ক্যাম্পে অগ্রাধিকার"];

export default function HealthCard() {
  return (
    <section id="health-card" className="scroll-mt-20 bg-white py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-brand sm:text-4xl">দূঃখি হেলথ কার্ড</h2>
          <p className="mt-3 leading-relaxed text-ink/75">
            সুবিধাবঞ্চিত মানুষের জন্য একটি কার্ড — যাতে চিকিৎসার খরচ কমে এবং প্রয়োজনীয় সেবা সহজে পাওয়া যায়।
          </p>
          <ul className="mt-5 space-y-2">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-leaf" aria-hidden /> <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 inline-block rounded-full bg-amber/15 px-4 py-1.5 text-sm font-medium text-ink">আবেদন শীঘ্রই চালু হবে</p>
        </div>
        {/* নমুনা কার্ড — আসল তথ্য নয় */}
        <div className="mx-auto w-full max-w-sm">
          <div className="relative aspect-[1.6/1] overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-leaf p-6 text-white shadow-2xl shadow-brand/30">
            <span aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
            <span aria-hidden className="absolute -bottom-12 -left-6 h-32 w-32 rounded-full bg-amber/25" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-heading text-2xl font-bold">দূঃখি</span>
                <span className="text-sm opacity-90">হেলথ কার্ড</span>
              </div>
              <div>
                <p className="font-mono text-lg tracking-widest opacity-90">DK-XXXX-XXXX</p>
                <p className="mt-1 text-xs opacity-75">নমুনা নকশা</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
