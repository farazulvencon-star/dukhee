import { BadgeCheck, MessageSquareCheck, ShieldCheck, ReceiptText, UserRound, MapPin, Clock } from "lucide-react";
import SectionTitle from "../SectionTitle";
import Badge from "../Badge";
import RatingStars from "../RatingStars";
import { Skeleton } from "../Loading";

// দূঃখির নীতি — প্রতিশ্রুতি, কোনো পরিসংখ্যান নয়
const points = [
  { icon: BadgeCheck, title: "BMDC যাচাই", text: "নিবন্ধন যাচাই করেই ‘যাচাইকৃত’ চিহ্ন" },
  { icon: MessageSquareCheck, title: "সত্যিকারের রিভিউ", text: "প্রতিটি রিভিউ অনুমোদনের পরেই প্রকাশ" },
  { icon: ReceiptText, title: "স্বচ্ছ খরচ", text: "ফি ও দাম আগে থেকেই দেখুন" },
  { icon: ShieldCheck, title: "গোপনীয়তা", text: "অনুমতি ছাড়া কারো ফোন নম্বর নয়" },
];

export default function Trust() {
  return (
    <section className="mt-16 bg-surface py-16 sm:mt-24 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionTitle align="left" eyebrow="কেন দূঃখি" title="যাচাই করা তথ্য, সত্যিকারের রিভিউ" subtitle="ভরসা করার মতো স্বাস্থ্যসেবা — স্বচ্ছ ও জবাবদিহিমূলক।" />
          <ul className="grid gap-6 sm:grid-cols-2">
            {points.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-green-soft text-green-strong">
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* প্রোফাইল কেমন দেখাবে তার নমুনা — কোনো আসল বা বানানো ডাক্তার নয় */}
        <div className="relative mx-auto w-full max-w-md" aria-label="নমুনা প্রোফাইল নকশা">
          <div aria-hidden className="absolute -inset-4 rounded-[28px] bg-primary-soft sm:-inset-6" />
          <div className="relative rounded-[20px] border border-border bg-surface p-5 shadow-lift sm:p-6">
            <div className="flex items-start gap-4">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                <UserRound className="h-8 w-8" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-heading text-xl font-bold">ডাক্তারের নাম</span>
                  <Badge variant="verified" />
                </div>
                <p className="text-muted">বিশেষজ্ঞতা · ডিগ্রি</p>
                <p className="mt-1 font-mono text-sm text-muted">BMDC: A-•••••</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-card bg-background p-3">
                <p className="flex items-center gap-1.5 text-sm text-muted"><ReceiptText className="h-4 w-4" aria-hidden /> ফি</p>
                <Skeleton className="mt-2 h-4 w-16 animate-none" />
              </div>
              <div className="rounded-card bg-background p-3">
                <p className="flex items-center gap-1.5 text-sm text-muted"><Clock className="h-4 w-4" aria-hidden /> চেম্বার</p>
                <Skeleton className="mt-2 h-4 w-20 animate-none" />
              </div>
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-muted"><MapPin className="h-4 w-4" aria-hidden /> জেলা</p>
            <div className="mt-4 border-t border-border pt-4">
              <RatingStars />
            </div>
            <span className="absolute -top-3 right-5 rounded-full bg-rating px-3 py-0.5 text-sm font-semibold text-text">নমুনা নকশা</span>
          </div>
        </div>
      </div>
    </section>
  );
}
