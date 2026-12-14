import type { ReactNode } from "react";
import { BadgeCheck, MessageSquareCheck, ReceiptText, ShieldCheck, EyeOff, type LucideIcon } from "lucide-react";
import SectionTitle from "../SectionTitle";

/*
 * Why trust Dukhee — 4 plain promises (principles, not statistics).
 * Each promise also shows the small sign the patient will actually see on the site,
 * so it is easy to understand what we mean.
 */
const promises: { icon: LucideIcon; title: string; text: string; see: ReactNode }[] = [
  {
    icon: BadgeCheck,
    title: "Real, verified doctors",
    text: "We check every doctor's BMDC registration before showing them as verified.",
    see: <><BadgeCheck className="h-4 w-4" aria-hidden /> Verified</>,
  },
  {
    icon: MessageSquareCheck,
    title: "Honest reviews",
    text: "Only real patients can review, and each review is checked before it goes live.",
    see: <><MessageSquareCheck className="h-4 w-4" aria-hidden /> Approved review</>,
  },
  {
    icon: ReceiptText,
    title: "Clear costs",
    text: "See the doctor's fee and test prices before you go — no surprises.",
    see: <><ReceiptText className="h-4 w-4" aria-hidden /> Fee shown upfront</>,
  },
  {
    icon: ShieldCheck,
    title: "Your privacy first",
    text: "Your phone number is never shown to anyone without your permission.",
    see: <><EyeOff className="h-4 w-4" aria-hidden /> Phone number hidden</>,
  },
];

export default function Trust() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
      <SectionTitle
        eyebrow="Why Dukhee"
        title="Why you can trust Dukhee"
        subtitle="Four simple promises we keep, so you can choose a doctor with confidence."
        className="mb-8 sm:mb-10"
      />
      <ul className="grid overflow-hidden rounded-[24px] border border-border bg-surface shadow-soft sm:grid-cols-2 lg:grid-cols-4">
        {promises.map(({ icon: Icon, title, text, see }, i) => (
          <li
            key={title}
            className="group flex flex-col border-border p-6 transition-colors hover:bg-background max-sm:[&:not(:first-child)]:border-t sm:max-lg:[&:nth-child(n+3)]:border-t sm:max-lg:[&:nth-child(even)]:border-l lg:[&:not(:first-child)]:border-l"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary transition duration-300 group-hover:bg-primary group-hover:text-surface">
                <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              </span>
              <span aria-hidden className="font-heading text-3xl font-extrabold text-border">0{i + 1}</span>
            </div>
            <h3 className="mt-4 text-lg font-bold">{title}</h3>
            <p className="mt-1 text-muted">{text}</p>
            <div className="mt-auto pt-5">
              <p className="text-sm text-muted">On Dukhee you&apos;ll see:</p>
              <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary">{see}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
