import Link from "next/link";
import {
  ArrowRight, Stethoscope, Hospital, CalendarCheck, IdCard, Droplet, HeartHandshake,
  Ambulance, Video, Pill, Tent, type LucideIcon,
} from "lucide-react";
import SectionTitle from "../SectionTitle";
import { cn } from "@/lib/cn";

// Right under the hero: pastel cards + border, white icon chip, solid colored button
type Tone = "primary" | "green" | "emergency" | "rating";
const tones: Record<Tone, { card: string; hover: string; icon: string; btn: string }> = {
  primary: { card: "bg-primary-soft border-primary/15", hover: "hover:border-primary/40", icon: "text-primary", btn: "bg-primary text-surface group-hover:bg-primary-hover" },
  green: { card: "bg-green-soft border-green/15", hover: "hover:border-green/40", icon: "text-green-strong", btn: "bg-green-strong text-surface group-hover:bg-green" },
  emergency: { card: "bg-emergency-soft border-emergency/15", hover: "hover:border-emergency/40", icon: "text-emergency", btn: "bg-emergency text-surface group-hover:bg-emergency-hover" },
  rating: { card: "bg-rating-soft border-rating/25", hover: "hover:border-rating/60", icon: "text-rating", btn: "bg-rating text-text group-hover:brightness-95" },
};

// href = has a page; otherwise "Coming soon" and not clickable (no broken links)
const services: { icon: LucideIcon; label: string; text: string; tone: Tone; href?: string }[] = [
  { icon: Stethoscope, label: "Doctors", text: "Verified specialists", tone: "primary", href: "/doctors" },
  { icon: Hospital, label: "Hospitals", text: "Hospitals and labs", tone: "green", href: "/hospitals" },
  { icon: Droplet, label: "Blood Donors", text: "Find donors by group", tone: "emergency", href: "/blood" },
  { icon: Ambulance, label: "Ambulance", text: "Emergency transport", tone: "rating", href: "/ambulance" },
  { icon: HeartHandshake, label: "Nurses", text: "Nursing and home care", tone: "primary", href: "/nurses" },
  { icon: IdCard, label: "Health Card", text: "Your records in one card", tone: "green", href: "/health-card" },
  { icon: CalendarCheck, label: "Appointments", text: "Book a visit online", tone: "primary" },
  { icon: Video, label: "Online Consult", text: "Talk to a doctor online", tone: "green" },
  { icon: Pill, label: "Medicine", text: "Affordable medicines", tone: "rating" },
  { icon: Tent, label: "Medical Camps", text: "Free health camps", tone: "primary" },
];

export default function Services() {
  return (
    <section id="services" className="relative z-10 mx-auto max-w-6xl scroll-mt-40 px-4 pt-4 sm:pt-6">
      <SectionTitle align="left" eyebrow="All in one place" title="Our services" subtitle="We are launching services step by step." className="mb-6" />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {services.map(({ icon: Icon, label, text, tone, href }) => {
          const t = tones[tone];
          const inner = (
            <>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface shadow-soft sm:h-12 sm:w-12">
                <Icon aria-hidden strokeWidth={1.75} className={cn("h-5 w-5 sm:h-6 sm:w-6", t.icon)} />
              </span>
              <span className="mt-3 block font-heading text-lg font-extrabold leading-tight">{label}</span>
              <span className="mt-1 block text-sm leading-snug text-muted">{text}</span>
              <span className="mt-auto pt-4">
                {href ? (
                  <span className={cn("flex min-h-10 w-full items-center justify-between gap-2 rounded-full px-4 text-sm font-semibold shadow-soft transition", t.btn)}>
                    Explore <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                ) : (
                  <span className="flex min-h-10 w-full items-center justify-center whitespace-nowrap rounded-full border border-border bg-surface/70 px-2 text-sm font-semibold text-muted">
                    Coming soon
                  </span>
                )}
              </span>
            </>
          );
          const base = cn("group flex h-full min-h-52 flex-col rounded-[20px] border-2 p-4 shadow-soft", t.card);
          return (
            <li key={label}>
              {href ? (
                <Link href={href} className={cn(base, t.hover, "transition duration-300 hover:-translate-y-1 hover:shadow-lift")}>{inner}</Link>
              ) : (
                <div className={cn(base, "opacity-80")}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
