import { ChevronDown } from "lucide-react";
import SectionTitle from "../SectionTitle";

const faqs = [
  { q: "দূঃখি কী?", a: "একটি স্বাস্থ্যসেবা প্ল্যাটফর্ম — যাচাইকৃত ডাক্তার ও হাসপাতাল, রিভিউ, সিরিয়াল, রক্তদাতা ও হেলথ কার্ড এক জায়গায়।" },
  { q: "রিভিউ কীভাবে যাচাই হয়?", a: "প্রতিটি রিভিউ অ্যাডমিন দেখে অনুমোদন দেওয়ার পরেই প্রকাশিত হয়।" },
  { q: "ডাক্তারদের তথ্য কি যাচাই করা হয়?", a: "হ্যাঁ। BMDC নম্বরসহ তথ্য যাচাইয়ের পরেই ‘যাচাইকৃত’ চিহ্ন দেওয়া হয়।" },
  { q: "হেলথ কার্ড কারা পাবেন?", a: "মূলত সুবিধাবঞ্চিত মানুষ। আবেদনের নিয়ম শীঘ্রই জানানো হবে।" },
  { q: "রক্তদাতার ফোন নম্বর কি সবাই দেখবে?", a: "না। রক্তদাতা অনুমতি না দিলে নম্বর কখনো দেখানো হবে না।" },
  { q: "জরুরি অবস্থায় কী করব?", a: "জাতীয় জরুরি সেবা ৯৯৯-এ কল করুন। উপরের লাল বোতাম চাপলেই কল হবে।" },
];

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-4 pb-20 pt-4">
      <SectionTitle eyebrow="জানতে চান?" title="সাধারণ প্রশ্ন" />
      <div className="space-y-3">
        {faqs.map(({ q, a }) => (
          <details key={q} className="group rounded-card border border-border bg-surface shadow-soft">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-card px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <p className="px-4 pb-4 text-muted">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
