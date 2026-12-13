import Link from "next/link";
import { Stethoscope, Baby, HeartPulse, Venus, Eye, Smile, Brain, Bone, Ear, ScanFace, type LucideIcon } from "lucide-react";
import SectionTitle from "../SectionTitle";

// বিশেষজ্ঞতার ক্যাটাগরি (কোনো ডাক্তারের তথ্য নয়) → /doctors?q=
const items: { q: string; icon: LucideIcon }[] = [
  { q: "মেডিসিন", icon: Stethoscope },
  { q: "শিশু", icon: Baby },
  { q: "হৃদরোগ", icon: HeartPulse },
  { q: "গাইনি", icon: Venus },
  { q: "চোখ", icon: Eye },
  { q: "দাঁত", icon: Smile },
  { q: "নিউরো", icon: Brain },
  { q: "হাড় ও জোড়া", icon: Bone },
  { q: "নাক-কান-গলা", icon: Ear },
  { q: "চর্ম", icon: ScanFace },
];

export default function Specialties() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
      <SectionTitle align="left" eyebrow="বিশেষজ্ঞতা" title="কোন ডাক্তার দরকার?" className="sm:mb-8" />
      <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0">
        {items.map(({ q, icon: Icon }) => (
          <li key={q} className="snap-start">
            <Link href={`/doctors?q=${encodeURIComponent(q)}`} className="flex w-28 flex-col items-center gap-3 rounded-card border border-border bg-surface px-3 py-5 text-center transition hover:-translate-y-0.5 hover:border-primary hover:shadow-soft sm:w-auto">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-primary-soft text-primary">
                <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="font-semibold leading-tight">{q}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
