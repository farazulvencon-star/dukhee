import { ChevronDown, Phone } from "lucide-react";
import SectionTitle from "../SectionTitle";
import Button from "../Button";
import { EMERGENCY_TEL } from "@/lib/nav";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    eyebrow: "FAQ", title: "Questions & answers", sub: "Can't find what you need? Contact options are coming soon.",
    emergency: "In an emergency?", emergencyText: "Call the national emergency service.", call: "Call 999",
    faqs: [
      { q: "What is Dukhee?", a: "A healthcare platform for Bangladesh — verified doctors and hospitals, reviews, appointments, blood donors and a health card, all in one place." },
      { q: "How are reviews checked?", a: "Every review is checked by our team and published only after approval." },
      { q: "Are doctors verified?", a: "Yes. A doctor is marked verified only after their BMDC registration and details are checked." },
      { q: "Who can get the Health Card?", a: "Mainly underserved people. We will share how to apply soon." },
      { q: "Can anyone see a blood donor's phone number?", a: "No. A donor's number is never shown unless they give permission." },
      { q: "I live in a village. Can I use Dukhee?", a: "Yes. Dukhee is made for villages as much as towns — you only need a phone with internet. Services are reaching more districts step by step." },
      { q: "What should I do in an emergency?", a: "Call 999, the national emergency service, at once. The call is free from any phone." },
    ],
  },
  bn: {
    eyebrow: "সাধারণ প্রশ্ন", title: "প্রশ্ন ও উত্তর", sub: "যা খুঁজছেন পেলেন না? যোগাযোগের ব্যবস্থা শীঘ্রই আসছে।",
    emergency: "জরুরি অবস্থা?", emergencyText: "জাতীয় জরুরি সেবায় এখনই ফোন করুন।", call: "৯৯৯-এ কল করুন",
    faqs: [
      { q: "দূঃখি কী?", a: "বাংলাদেশের মানুষের জন্য একটি স্বাস্থ্যসেবা প্ল্যাটফর্ম — যাচাই করা ডাক্তার ও হাসপাতাল, রোগীর রিভিউ, সিরিয়াল, রক্তদাতা আর হেলথ কার্ড, সব এক জায়গায়।" },
      { q: "রিভিউ কীভাবে যাচাই করা হয়?", a: "প্রতিটি রিভিউ আমাদের টিম দেখে নেয়, অনুমোদনের পরই তা প্রকাশ করা হয়।" },
      { q: "ডাক্তাররা কি যাচাই করা?", a: "হ্যাঁ। BMDC নিবন্ধন আর তথ্য যাচাইয়ের পরেই একজন ডাক্তারকে “যাচাই করা” চিহ্ন দেওয়া হয়।" },
      { q: "হেলথ কার্ড কারা পাবেন?", a: "মূলত অসহায় ও সুবিধাবঞ্চিত মানুষ। কীভাবে আবেদন করবেন, শীঘ্রই জানিয়ে দেব।" },
      { q: "রক্তদাতার ফোন নম্বর কি যে কেউ দেখতে পারে?", a: "না। রক্তদাতা অনুমতি না দিলে তাঁর নম্বর কখনো দেখানো হয় না।" },
      { q: "আমি গ্রামে থাকি। আমি কি দূঃখি ব্যবহার করতে পারব?", a: "হ্যাঁ। দূঃখি শহরের মতোই গ্রামের মানুষের জন্য — শুধু ইন্টারনেটসহ একটি মোবাইল লাগবে। সেবাগুলো ধাপে ধাপে আরও জেলায় পৌঁছাচ্ছে।" },
      { q: "জরুরি অবস্থায় কী করব?", a: "সাথে সাথে জাতীয় জরুরি সেবা ৯৯৯-এ ফোন করুন। যেকোনো ফোন থেকে কল ফ্রি।" },
    ],
  },
};

export default function Faq({ lang }: { lang: Lang }) {
  const t = T[lang];
  // FAQ structured data, so search engines can show these answers (in the page's own language)
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: t.faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <section id="faq" className="scroll-mt-40 border-t border-border bg-surface py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div>
          <SectionTitle align="left" eyebrow={t.eyebrow} title={t.title} subtitle={t.sub} />
          <div className="rounded-[18px] bg-emergency-soft p-5">
            <p className="font-bold">{t.emergency}</p>
            <p className="mt-1 text-muted">{t.emergencyText}</p>
            <Button href={EMERGENCY_TEL} variant="emergency" className="mt-4" icon={<Phone />}>{t.call}</Button>
          </div>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {t.faqs.map(({ q, a }) => (
            <details key={q} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-background text-primary-ink transition-transform group-open:rotate-180">
                  <ChevronDown className="h-5 w-5" aria-hidden />
                </span>
              </summary>
              <p className="pb-5 pr-12 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </section>
  );
}
