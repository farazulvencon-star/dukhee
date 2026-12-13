import { ChevronDown, Phone } from "lucide-react";
import SectionTitle from "../SectionTitle";
import Button from "../Button";
import { EMERGENCY_TEL } from "@/lib/nav";

const faqs = [
  { q: "দূঃখি কী?", a: "একটি স্বাস্থ্যসেবা প্ল্যাটফর্ম — যাচাইকৃত ডাক্তার ও হাসপাতাল, রিভিউ, সিরিয়াল, রক্তদাতা ও হেলথ কার্ড এক জায়গায়।" },
  { q: "রিভিউ কীভাবে যাচাই হয়?", a: "প্রতিটি রিভিউ অ্যাডমিন দেখে অনুমোদন দেওয়ার পরেই প্রকাশিত হয়।" },
  { q: "ডাক্তারদের তথ্য কি যাচাই করা হয়?", a: "হ্যাঁ। BMDC নম্বরসহ তথ্য যাচাইয়ের পরেই ‘যাচাইকৃত’ চিহ্ন দেওয়া হয়।" },
  { q: "হেলথ কার্ড কারা পাবেন?", a: "মূলত সুবিধাবঞ্চিত মানুষ। আবেদনের নিয়ম শীঘ্রই জানানো হবে।" },
  { q: "রক্তদাতার ফোন নম্বর কি সবাই দেখবে?", a: "না। রক্তদাতা অনুমতি না দিলে নম্বর কখনো দেখানো হবে না।" },
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-surface py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div>
          <SectionTitle align="left" eyebrow="প্রশ্নোত্তর" title="আপনার প্রশ্ন" subtitle="আরো কিছু জানতে চাইলে শীঘ্রই আমাদের সাথে যোগাযোগ করতে পারবেন।" />
          <div className="rounded-card bg-emergency-soft p-5">
            <p className="font-semibold">জরুরি অবস্থায়?</p>
            <p className="mt-1 text-muted">জাতীয় জরুরি সেবায় কল করুন।</p>
            <Button href={EMERGENCY_TEL} variant="emergency" className="mt-4" icon={<Phone />}>৯৯৯-এ কল করুন</Button>
          </div>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-background text-primary transition-transform group-open:rotate-180">
                  <ChevronDown className="h-5 w-5" aria-hidden />
                </span>
              </summary>
              <p className="pb-5 pr-12 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
