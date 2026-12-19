"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import HealthIcon, { type HealthIconName } from "../icons/HealthIcon";
import SectionTitle from "../SectionTitle";
import { cn } from "@/lib/cn";
import { lp, num, type Lang } from "@/lib/i18n";

const T = {
  en: { eyebrow: "Specialties", title: "Find a doctor by specialty", sub: "Pick a specialty or a symptom you have.", all: "View all doctors", less: "Show less", more: (n: number) => `Show all ${n} specialties` },
  bn: { eyebrow: "বিশেষজ্ঞ বিভাগ", title: "রোগ বা বিভাগ দেখে ডাক্তার খুঁজুন", sub: "আপনার সমস্যার লক্ষণ বা ডাক্তারের বিভাগ বেছে নিন।", all: "সব ডাক্তার দেখুন", less: "কম দেখান", more: (n: number) => `সব ${num("bn", n)}টি বিভাগ দেখুন` },
};

// Specialty categories (not doctor data) with common symptoms → /doctors?q=
// Light: white cards, one accent (primary)
const items: { name: string; text: string; bn: [string, string]; icon: HealthIconName }[] = [
  { name: "Internal Medicine", text: "Fever, dengue, typhoid, weakness", bn: ["মেডিসিন", "জ্বর, ডেঙ্গু, টাইফয়েড, দুর্বলতা"], icon: "stethoscope" },
  { name: "General Physician", text: "Cold & flu, fever, headache, body ache", bn: ["সাধারণ চিকিৎসক", "সর্দি-কাশি, জ্বর, মাথাব্যথা, গা ব্যথা"], icon: "doctor" },
  { name: "Neuromedicine", text: "Migraine, stroke, seizure, numbness", bn: ["স্নায়ুরোগ (নিউরো)", "মাইগ্রেন, স্ট্রোক, খিঁচুনি, অবশ ভাব"], icon: "neurology" },
  { name: "Gynaecology & Obstetrics", text: "Pregnancy care, irregular periods, PCOS", bn: ["গাইনি ও প্রসূতি", "গর্ভকালীন যত্ন, অনিয়মিত মাসিক, PCOS"], icon: "pregnant" },
  { name: "Urology", text: "Kidney stone, burning urine, prostate, UTI", bn: ["মূত্ররোগ (ইউরোলজি)", "কিডনিতে পাথর, প্রস্রাবে জ্বালা, প্রোস্টেট"], icon: "bladder" },
  { name: "Oncology", text: "Breast lump, cancer screening, chemotherapy", bn: ["ক্যান্সার", "স্তনে চাকা, ক্যান্সার পরীক্ষা, কেমোথেরাপি"], icon: "ribbon" },
  { name: "Rheumatology", text: "Joint pain, arthritis, gout, back stiffness", bn: ["বাতরোগ", "গিঁটে ব্যথা, আর্থ্রাইটিস, গেঁটেবাত"], icon: "joints" },
  { name: "Family Medicine", text: "Routine checkup, BP, diabetes, fever", bn: ["ফ্যামিলি মেডিসিন", "নিয়মিত চেকআপ, প্রেশার, ডায়াবেটিস"], icon: "family" },
  { name: "Cardiology", text: "Chest pain, high BP, palpitations", bn: ["হৃদরোগ", "বুকে ব্যথা, উচ্চ রক্তচাপ, বুক ধড়ফড়"], icon: "heart" },
  { name: "Endocrinology", text: "Diabetes, thyroid, obesity, hormones", bn: ["ডায়াবেটিস ও হরমোন", "ডায়াবেটিস, থাইরয়েড, অতিরিক্ত ওজন"], icon: "thyroid" },
  { name: "Gastroenterology", text: "Gastric, acidity, fatty liver, constipation", bn: ["পেট ও লিভার", "গ্যাস্ট্রিক, এসিডিটি, ফ্যাটি লিভার, কোষ্ঠকাঠিন্য"], icon: "stomach" },
  { name: "Physical Medicine", text: "Back pain, neck pain, paralysis, sports injury", bn: ["ফিজিক্যাল মেডিসিন", "কোমর ব্যথা, ঘাড় ব্যথা, প্যারালাইসিস"], icon: "backPain" },
  { name: "Nutrition", text: "Weight loss, diet plan, diabetic diet", bn: ["পুষ্টিবিদ", "ওজন কমানো, ডায়েট চার্ট, ডায়াবেটিক খাবার"], icon: "nutrition" },
  { name: "Dentistry", text: "Toothache, cavity, gum bleeding, root canal", bn: ["দাঁতের ডাক্তার", "দাঁতে ব্যথা, ক্যাভিটি, মাড়ি থেকে রক্ত"], icon: "tooth" },
  { name: "ENT", text: "Sinusitis, tonsillitis, ear pain, hearing loss", bn: ["নাক-কান-গলা", "সাইনাস, টনসিল, কানে ব্যথা, কম শোনা"], icon: "ear" },
  { name: "Dermatology", text: "Acne, hair fall, eczema, fungal infection", bn: ["চর্মরোগ", "ব্রণ, চুল পড়া, একজিমা, দাদ-চুলকানি"], icon: "skin" },
  { name: "Pediatrics", text: "Child fever, cough, diarrhoea, vaccination", bn: ["শিশুরোগ", "শিশুর জ্বর, কাশি, ডায়রিয়া, টিকা"], icon: "baby" },
  { name: "Nephrology", text: "Kidney disease, dialysis, high creatinine", bn: ["কিডনি রোগ", "কিডনির সমস্যা, ডায়ালাইসিস, ক্রিয়েটিনিন বেশি"], icon: "kidneys" },
  { name: "Psychology", text: "Anxiety, stress, depression, relationships", bn: ["মনোবিদ", "দুশ্চিন্তা, মানসিক চাপ, মন খারাপ, সম্পর্ক"], icon: "mentalHealth" },
  { name: "Ophthalmology", text: "Blurry vision, cataract, red eye, glaucoma", bn: ["চক্ষুরোগ", "ঝাপসা দেখা, ছানি, চোখ লাল, গ্লুকোমা"], icon: "eye" },
  { name: "Orthopedics", text: "Fracture, knee pain, back pain, joint injury", bn: ["হাড় ও জোড়া", "হাড় ভাঙা, হাঁটু ব্যথা, কোমর ব্যথা"], icon: "bone" },
  { name: "Psychiatry", text: "Depression, insomnia, bipolar, OCD", bn: ["মানসিক রোগ", "বিষণ্ণতা, ঘুম না হওয়া, বাইপোলার, OCD"], icon: "head" },
  { name: "General Surgery", text: "Hernia, gallstone, appendicitis, lumps", bn: ["জেনারেল সার্জারি", "হার্নিয়া, পিত্তথলির পাথর, অ্যাপেন্ডিক্স"], icon: "stitches" },
  { name: "Colorectal Surgery", text: "Piles, fissure, fistula, rectal bleeding", bn: ["পাইলস ও কোলোরেক্টাল", "পাইলস, ফিসার, ফিস্টুলা, পায়খানায় রক্ত"], icon: "intestine" },
];

const FIRST = 12; // mobile shows the first 6 until "Show all"

export default function Specialties({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, FIRST);

  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-20">
      <div className="flex items-end justify-between gap-4">
        <SectionTitle align="left" eyebrow={t.eyebrow} title={t.title} subtitle={t.sub} className="mb-6 sm:mb-8" />
        <Link href={lp(lang, "/doctors")} className="mb-7 hidden shrink-0 items-center gap-1 font-semibold text-primary-ink hover:underline sm:inline-flex">
          {t.all} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      {/* Different from "Our services": one white panel, borderless centered items (directory style) */}
      <div className="rounded-[24px] border border-border bg-surface p-3 shadow-soft sm:p-6">
        <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 sm:gap-2 lg:grid-cols-6">
          {shown.map(({ name, text, bn, icon }, i) => (
            <li key={name} className={cn(!all && i >= 6 && "hidden sm:block")}>
              <Link
                href={lp(lang, `/doctors?q=${encodeURIComponent(name)}`)}
                className="group flex h-full flex-col items-center rounded-2xl border border-transparent px-2 py-4 text-center transition hover:border-primary hover:bg-background hover:shadow-soft focus-visible:border-primary sm:px-3 sm:py-5"
              >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-primary-soft text-primary-ink ring-4 ring-primary-soft/40 transition duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-surface">
                  <HealthIcon name={icon} className="h-10 w-10" />
                </span>
                <span className="mt-3 break-words font-heading font-bold leading-tight [hyphens:auto] group-hover:text-primary-ink">{lang === "bn" ? bn[0] : name}</span>
                <span className="mt-1 text-sm leading-snug text-muted">{lang === "bn" ? bn[1] : text}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-3 flex justify-center border-t border-border pt-4 sm:mt-4">
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            aria-expanded={all}
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-6 font-semibold text-primary-ink transition hover:bg-primary-soft"
          >
            {all ? t.less : t.more(items.length)}
            <ChevronDown aria-hidden className={cn("h-4 w-4 transition-transform", all && "rotate-180")} />
          </button>
        </div>
      </div>
    </section>
  );
}
