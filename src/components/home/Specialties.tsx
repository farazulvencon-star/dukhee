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
type Tone = "primary" | "green" | "emergency" | "rating";
const tones: Record<Tone, { card: string; icon: string }> = {
  primary: { card: "bg-primary-soft border-primary/15 hover:border-primary/40", icon: "text-primary" },
  green: { card: "bg-green-soft border-green/15 hover:border-green/40", icon: "text-green-strong" },
  emergency: { card: "bg-emergency-soft border-emergency/15 hover:border-emergency/40", icon: "text-emergency" },
  rating: { card: "bg-rating-soft border-rating/25 hover:border-rating/60", icon: "text-rating" },
};
const toneOrder: Tone[] = ["primary", "green", "rating", "emergency"];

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

const FIRST = 12;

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

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {shown.map(({ name, text, icon: Icon }, i) => {
          const t = tones[toneOrder[i % toneOrder.length]];
          return (
            <li key={name}>
              <Link
                href={`/doctors?q=${encodeURIComponent(name)}`}
                className={cn("group flex h-full flex-col rounded-[20px] border-2 p-4 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:flex-row sm:items-start sm:gap-4", t.card)}
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-surface shadow-soft sm:h-14 sm:w-14">
                  <Icon aria-hidden strokeWidth={1.75} className={cn("h-6 w-6 sm:h-7 sm:w-7", t.icon)} />
                </span>
                <span className="mt-3 min-w-0 sm:mt-0">
                  <span className="flex items-center gap-1 break-words font-heading font-bold leading-tight [hyphens:auto] sm:text-[1.05rem]">
                    {name}
                    <ArrowRight aria-hidden className="h-4 w-4 shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-muted">{text}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          aria-expanded={all}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-primary/20 bg-surface px-6 font-semibold text-primary shadow-soft transition hover:border-primary hover:bg-primary-soft"
        >
          {all ? "Show less" : `Show all ${items.length} specialties`}
          <ChevronDown aria-hidden className={cn("h-4 w-4 transition-transform", all && "rotate-180")} />
        </button>
      </div>
    </section>
  );
}
