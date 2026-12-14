"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight, ChevronDown, Stethoscope, UserRound, Brain, Venus, Mars, Ribbon, Hand, Users,
  HeartPulse, TestTubeDiagonal, Soup, PersonStanding, Salad, Smile, Ear, Sparkles, Baby, Bean,
  HeartHandshake, Eye, Bone, SmilePlus, Scissors, Activity, type LucideIcon,
} from "lucide-react";
import SectionTitle from "../SectionTitle";
import { cn } from "@/lib/cn";

// Specialty categories (not doctor data) with common symptoms → /doctors?q=
// Light: white cards, one accent (primary)
const items: { name: string; text: string; icon: LucideIcon }[] = [
  { name: "Internal Medicine", text: "Fever, dengue, typhoid, weakness", icon: Stethoscope },
  { name: "General Physician", text: "Cold & flu, fever, headache, body ache", icon: UserRound },
  { name: "Neuromedicine", text: "Migraine, stroke, seizure, numbness", icon: Brain },
  { name: "Gynaecology & Obstetrics", text: "Pregnancy care, irregular periods, PCOS", icon: Venus },
  { name: "Urology", text: "Kidney stone, burning urine, prostate, UTI", icon: Mars },
  { name: "Oncology", text: "Breast lump, cancer screening, chemotherapy", icon: Ribbon },
  { name: "Rheumatology", text: "Joint pain, arthritis, gout, back stiffness", icon: Hand },
  { name: "Family Medicine", text: "Routine checkup, BP, diabetes, fever", icon: Users },
  { name: "Cardiology", text: "Chest pain, high BP, palpitations", icon: HeartPulse },
  { name: "Endocrinology", text: "Diabetes, thyroid, obesity, hormones", icon: TestTubeDiagonal },
  { name: "Gastroenterology", text: "Gastric, acidity, fatty liver, constipation", icon: Soup },
  { name: "Physical Medicine", text: "Back pain, neck pain, paralysis, sports injury", icon: PersonStanding },
  { name: "Nutrition", text: "Weight loss, diet plan, diabetic diet", icon: Salad },
  { name: "Dentistry", text: "Toothache, cavity, gum bleeding, root canal", icon: Smile },
  { name: "ENT", text: "Sinusitis, tonsillitis, ear pain, hearing loss", icon: Ear },
  { name: "Dermatology", text: "Acne, hair fall, eczema, fungal infection", icon: Sparkles },
  { name: "Pediatrics", text: "Child fever, cough, diarrhoea, vaccination", icon: Baby },
  { name: "Nephrology", text: "Kidney disease, dialysis, high creatinine", icon: Bean },
  { name: "Psychology", text: "Anxiety, stress, depression, relationships", icon: HeartHandshake },
  { name: "Ophthalmology", text: "Blurry vision, cataract, red eye, glaucoma", icon: Eye },
  { name: "Orthopedics", text: "Fracture, knee pain, back pain, joint injury", icon: Bone },
  { name: "Psychiatry", text: "Depression, insomnia, bipolar, OCD", icon: SmilePlus },
  { name: "General Surgery", text: "Hernia, gallstone, appendicitis, lumps", icon: Scissors },
  { name: "Colorectal Surgery", text: "Piles, fissure, fistula, rectal bleeding", icon: Activity },
];

const FIRST = 12; // mobile shows the first 6 until "Show all"

export default function Specialties() {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, FIRST);

  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-20">
      <div className="flex items-end justify-between gap-4">
        <SectionTitle align="left" eyebrow="Specialties" title="Find a doctor by specialty" subtitle="Pick a specialty or a symptom you have." className="mb-6 sm:mb-8" />
        <Link href="/doctors" className="mb-7 hidden shrink-0 items-center gap-1 font-semibold text-primary hover:underline sm:inline-flex">
          View all doctors <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      {/* Different from "Our services": one white panel, borderless centered items (directory style) */}
      <div className="rounded-[24px] border border-border bg-surface p-3 shadow-soft sm:p-6">
        <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 sm:gap-2 lg:grid-cols-6">
          {shown.map(({ name, text, icon: Icon }, i) => (
            <li key={name} className={cn(!all && i >= 6 && "hidden sm:block")}>
              <Link
                href={`/doctors?q=${encodeURIComponent(name)}`}
                className="group flex h-full flex-col items-center rounded-2xl px-2 py-4 text-center transition hover:bg-background sm:px-3 sm:py-5"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-primary-soft text-primary ring-4 ring-primary-soft/40 transition duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-surface">
                  <Icon aria-hidden strokeWidth={1.75} className="h-6 w-6" />
                </span>
                <span className="mt-3 break-words font-heading font-bold leading-tight [hyphens:auto] group-hover:text-primary">{name}</span>
                <span className="mt-1 text-sm leading-snug text-muted">{text}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-3 flex justify-center border-t border-border pt-4 sm:mt-4">
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            aria-expanded={all}
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-6 font-semibold text-primary transition hover:bg-primary-soft"
          >
            {all ? "Show less" : `Show all ${items.length} specialties`}
            <ChevronDown aria-hidden className={cn("h-4 w-4 transition-transform", all && "rotate-180")} />
          </button>
        </div>
      </div>
    </section>
  );
}
