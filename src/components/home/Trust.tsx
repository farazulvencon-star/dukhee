import { BadgeCheck, MessageSquareCheck, ShieldCheck, ReceiptText, UserRound, MapPin, Clock } from "lucide-react";
import SectionTitle from "../SectionTitle";
import Badge from "../Badge";
import RatingStars from "../RatingStars";
import { Skeleton } from "../Loading";

// Dukhee's promises — principles, not statistics
const points = [
  { icon: BadgeCheck, title: "BMDC verified", text: "Doctors are marked verified only after their registration is checked." },
  { icon: MessageSquareCheck, title: "Real reviews", text: "Every review is published only after approval." },
  { icon: ReceiptText, title: "Clear costs", text: "See fees and prices before you go." },
  { icon: ShieldCheck, title: "Your privacy", text: "No phone number is shown without consent." },
];

export default function Trust() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionTitle align="left" eyebrow="Why Dukhee" title="Verified information, honest reviews" subtitle="Healthcare you can trust — transparent and accountable." />
          <ul className="grid gap-6 sm:grid-cols-2">
            {points.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* A sample of how a profile will look — not a real or invented doctor */}
        <div className="relative mx-auto w-full max-w-md" aria-label="Sample profile design">
          <div aria-hidden className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-primary-soft to-background sm:-inset-6" />
          <div className="relative rounded-[20px] border border-border bg-surface p-5 shadow-lift sm:p-6">
            <div className="flex items-start gap-4">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                <UserRound className="h-8 w-8" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-heading text-xl font-bold">Doctor name</span>
                  <Badge variant="verified" />
                </div>
                <p className="text-muted">Specialty · Degrees</p>
                <p className="mt-1 font-mono text-sm text-muted">BMDC: A-•••••</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-card bg-background p-3">
                <p className="flex items-center gap-1.5 text-sm text-muted"><ReceiptText className="h-4 w-4" aria-hidden /> Fee</p>
                <Skeleton className="mt-2 h-4 w-16 animate-none" />
              </div>
              <div className="rounded-card bg-background p-3">
                <p className="flex items-center gap-1.5 text-sm text-muted"><Clock className="h-4 w-4" aria-hidden /> Chamber</p>
                <Skeleton className="mt-2 h-4 w-20 animate-none" />
              </div>
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-muted"><MapPin className="h-4 w-4" aria-hidden /> District</p>
            <div className="mt-4 border-t border-border pt-4">
              <RatingStars />
            </div>
            <span className="absolute -top-3 right-5 rounded-full border border-border bg-surface px-3 py-0.5 text-sm font-semibold text-muted">Sample design</span>
          </div>
        </div>
      </div>
    </section>
  );
}
