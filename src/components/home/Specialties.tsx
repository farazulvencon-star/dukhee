import Link from "next/link";
import { ArrowRight, Stethoscope, Baby, HeartPulse, Venus, Eye, Smile, Brain, Bone, Ear, ScanFace, type LucideIcon } from "lucide-react";
import SectionTitle from "../SectionTitle";

// Specialty categories (not doctor data) → /doctors?q=
const items: { q: string; icon: LucideIcon }[] = [
  { q: "Medicine", icon: Stethoscope },
  { q: "Pediatrics", icon: Baby },
  { q: "Cardiology", icon: HeartPulse },
  { q: "Gynecology", icon: Venus },
  { q: "Eye", icon: Eye },
  { q: "Dental", icon: Smile },
  { q: "Neurology", icon: Brain },
  { q: "Orthopedics", icon: Bone },
  { q: "ENT", icon: Ear },
  { q: "Dermatology", icon: ScanFace },
];

export default function Specialties() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-20">
      <div className="flex items-end justify-between gap-4">
        <SectionTitle align="left" eyebrow="Specialties" title="Find a doctor by specialty" className="mb-6 sm:mb-8" />
        <Link href="/doctors" className="mb-7 hidden shrink-0 items-center gap-1 font-semibold text-primary hover:underline sm:inline-flex">
          View all <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0">
        {items.map(({ q, icon: Icon }) => (
          <li key={q} className="snap-start">
            <Link href={`/doctors?q=${encodeURIComponent(q)}`} className="flex w-28 flex-col items-center gap-3 rounded-[16px] border border-border bg-surface px-3 py-5 text-center transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-soft sm:w-auto">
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
