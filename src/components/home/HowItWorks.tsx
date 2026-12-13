import { Search, BadgeCheck, CalendarCheck } from "lucide-react";
import SectionTitle from "../SectionTitle";

const steps = [
  { icon: Search, title: "Search", text: "Find a doctor or hospital by specialty and district." },
  { icon: BadgeCheck, title: "Check", text: "See the BMDC number, fees and approved reviews." },
  { icon: CalendarCheck, title: "Book", text: "Pick a time and book your serial from home." },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <SectionTitle eyebrow="Three simple steps" title="How it works" />
      <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="flex items-start gap-4 rounded-[18px] border border-border bg-surface p-5 md:flex-col md:p-7">
            <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
              <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
              <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-primary text-sm font-bold text-surface">{i + 1}</span>
            </span>
            <div>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
