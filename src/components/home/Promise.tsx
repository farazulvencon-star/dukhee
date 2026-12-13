import { BadgeCheck, MessageSquareCheck, PhoneOff, ReceiptText } from "lucide-react";
import SectionTitle from "../SectionTitle";
import { KanthaPattern, Lotus } from "../decor/Kantha";

// দূঃখির নীতি — এগুলো প্রতিশ্রুতি, কোনো পরিসংখ্যান নয়
const promises = [
  { icon: BadgeCheck, title: "BMDC যাচাই", text: "ডাক্তারের নিবন্ধন যাচাই করেই ‘যাচাইকৃত’ চিহ্ন" },
  { icon: MessageSquareCheck, title: "সত্যিকারের রিভিউ", text: "প্রতিটি রিভিউ অনুমোদনের পরেই প্রকাশ" },
  { icon: PhoneOff, title: "আপনার গোপনীয়তা", text: "অনুমতি ছাড়া কারো ফোন নম্বর নয়" },
  { icon: ReceiptText, title: "স্বচ্ছ খরচ", text: "ফি ও দাম আগে থেকেই দেখুন" },
];

export default function Promise() {
  return (
    <section className="relative isolate overflow-hidden bg-primary py-16">
      <KanthaPattern id="promise-kantha" className="text-surface opacity-[0.06]" />
      <Lotus className="lotus-spin pointer-events-none absolute -right-16 top-1/2 h-64 w-64 -translate-y-1/2 text-surface/10" />
      <div className="relative mx-auto max-w-6xl px-4">
        <SectionTitle tone="light" eyebrow="কেন দূঃখি" title="আমাদের প্রতিশ্রুতি" subtitle="স্বচ্ছ, সাশ্রয়ী ও জবাবদিহিমূলক স্বাস্থ্যসেবা" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map(({ icon: Icon, title, text }) => (
            <li key={title} className="stitched flex gap-4 rounded-card bg-surface/[0.07] p-5 text-surface ring-1 ring-surface/15 [--stitch:var(--color-surface)] lg:flex-col">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-surface text-primary">
                <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-surface">{title}</h3>
                <p className="mt-1 text-surface/80">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
