import { Search, BadgeCheck, CalendarCheck } from "lucide-react";
import SectionTitle from "../SectionTitle";

const steps = [
  { icon: Search, title: "খুঁজুন", text: "বিশেষজ্ঞতা ও জেলা দিয়ে ডাক্তার বা হাসপাতাল খুঁজুন" },
  { icon: BadgeCheck, title: "যাচাই করে দেখুন", text: "BMDC নম্বর, ফি ও যাচাইকৃত রিভিউ দেখে নিন" },
  { icon: CalendarCheck, title: "সিরিয়াল নিন", text: "সময় বেছে নিয়ে ঘরে বসেই সিরিয়াল নিন" },
];

// ধাপগুলো কাঁথার ফোঁড়ের মতো ড্যাশ লাইনে জোড়া
export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionTitle eyebrow="সহজ তিন ধাপ" title="কীভাবে কাজ করে" />
      <ol className="relative grid gap-8 md:grid-cols-3 md:gap-6">
        <span aria-hidden className="absolute bottom-8 left-7 top-8 border-l-2 border-dashed border-primary/30 md:hidden" />
        <span aria-hidden className="absolute left-[16.6%] right-[16.6%] top-7 hidden border-t-2 border-dashed border-primary/30 md:block" />
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
            <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-surface text-primary shadow-soft ring-4 ring-background">
              <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-primary text-sm font-bold text-surface">
                {(i + 1).toLocaleString("bn-BD")}
              </span>
            </span>
            <div className="pt-1">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-1 max-w-xs text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
