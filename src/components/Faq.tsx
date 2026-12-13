import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "দূঃখি কী?", a: "দূঃখি একটি স্বাস্থ্যসেবা প্ল্যাটফর্ম, যেখানে যাচাইকৃত ডাক্তার ও হাসপাতালের তথ্য, রিভিউ, সিরিয়াল, রক্তদাতা ও হেলথ কার্ডসহ নানা সেবা এক জায়গায় পাওয়া যাবে।" },
  { q: "রিভিউ কীভাবে যাচাই হয়?", a: "প্রতিটি রিভিউ অ্যাডমিন দেখে অনুমোদন দেওয়ার পরেই প্রকাশিত হয়, যাতে ভুয়া বা আপত্তিকর রিভিউ না থাকে।" },
  { q: "ডাক্তারদের তথ্য কি যাচাই করা হয়?", a: "হ্যাঁ। ডাক্তারের BMDC নম্বরসহ তথ্য যাচাই করার পরেই প্রোফাইলে ‘যাচাইকৃত’ চিহ্ন দেওয়া হয়।" },
  { q: "হেলথ কার্ড কারা পাবেন?", a: "মূলত সুবিধাবঞ্চিত মানুষদের জন্য। আবেদনের নিয়ম ও শর্ত শীঘ্রই জানানো হবে।" },
  { q: "রক্তদাতার ফোন নম্বর কি সবাই দেখতে পাবে?", a: "না। রক্তদাতা নিজে অনুমতি না দিলে তার ফোন নম্বর কখনো দেখানো হবে না।" },
  { q: "জরুরি অবস্থায় কী করব?", a: "জরুরি প্রয়োজনে জাতীয় জরুরি সেবা ৯৯৯ নম্বরে কল করুন। উপরের লাল বোতাম চাপলেই কল হবে।" },
];

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-16">
      <h2 className="mb-8 text-center text-3xl font-bold text-brand sm:text-4xl">সাধারণ প্রশ্নোত্তর</h2>
      <div className="space-y-3">
        {faqs.map(({ q, a }) => (
          <details key={q} className="group rounded-2xl border border-black/5 bg-white p-4 shadow-sm open:shadow-md">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-ink">
              {q}
              <ChevronDown className="h-5 w-5 shrink-0 text-brand transition group-open:rotate-180" aria-hidden />
            </summary>
            <p className="mt-3 leading-relaxed text-ink/75">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
