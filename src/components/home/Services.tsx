import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HealthIcon, { type HealthIconName } from "../icons/HealthIcon";
import SectionTitle from "../SectionTitle";
import { cn } from "@/lib/cn";

// Light, minimal cards: white card + thin border, one accent (primary); red only for blood/emergency
type Tone = "primary" | "emergency";
const tones: Record<Tone, string> = {
  primary: "bg-primary-soft text-primary-ink",
  emergency: "bg-emergency-soft text-emergency",
};

// href = has a page; otherwise "Coming soon" and not clickable (no broken links)
const services: { icon: HealthIconName; label: string; text: string; tone: Tone; href?: string }[] = [
  { icon: "stethoscope", label: "Doctors", text: "Verified specialists", tone: "primary", href: "/doctors" },
  { icon: "hospital", label: "Hospitals", text: "Hospitals and labs", tone: "primary", href: "/hospitals" },
  { icon: "bloodDrop", label: "Blood Donors", text: "Find donors by group", tone: "emergency", href: "/blood" },
  { icon: "ambulance", label: "Ambulance", text: "Emergency transport", tone: "emergency", href: "/ambulance" },
  { icon: "nurse", label: "Nurses", text: "Nursing and home care", tone: "primary", href: "/nurses" },
  { icon: "elderly", label: "Hospital Help", text: "A companion all day", tone: "primary", href: "/hospital-companion" },
  { icon: "healthCard", label: "Health Card", text: "Your records in one card", tone: "primary", href: "/health-card" },
  { icon: "nutrition", label: "Health Tips", text: "Advice to stay well", tone: "primary", href: "/health-tips" },
  { icon: "clinic", label: "Appointments", text: "Book a visit online", tone: "primary" },
  { icon: "video", label: "Online Consult", text: "Talk to a doctor online", tone: "primary" },
  { icon: "pills", label: "Medicine", text: "Affordable medicines", tone: "primary" },
  { icon: "mobileClinic", label: "Medical Camps", text: "Free health camps", tone: "primary" },
  { icon: "microscope", label: "Lab Tests", text: "Tests and home sample", tone: "primary" },
  { icon: "pregnant", label: "Mother & Child", text: "Pregnancy and baby care", tone: "primary" },
  { icon: "backPain", label: "Physiotherapy", text: "Therapy at home", tone: "primary" },
];

export default function Services() {
  return (
    <section id="services" className="relative z-10 mx-auto max-w-6xl scroll-mt-40 px-4 pt-4 sm:pt-6">
      <SectionTitle align="left" eyebrow="All in one place" title="Our services" subtitle="We are launching services step by step." className="mb-6" />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {services.map(({ icon, label, text, tone, href }) => {
          const inner = (
            <>
              <span className={cn("grid h-10 w-10 place-items-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl", href ? tones[tone] : "bg-background text-muted")}>
                <HealthIcon name={icon} className="h-7 w-7 sm:h-8 sm:w-8" />
              </span>
              <span className={cn("mt-3 block font-heading text-base font-bold leading-tight sm:mt-4 sm:text-lg", !href && "text-muted")}>{label}</span>
              <span className="mt-1 hidden text-sm leading-snug text-muted sm:block">{text}</span>
              <span className="mt-auto pt-2 sm:pt-3">
                {href ? (
                  <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-primary-soft px-4 text-sm font-semibold text-primary-ink transition group-hover:bg-primary group-hover:text-surface">
                    Explore <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                ) : (
                  <span className="inline-flex min-h-10 items-center rounded-full bg-background px-4 text-sm font-medium text-muted">Coming soon</span>
                )}
              </span>
            </>
          );
          const base = "group flex aspect-square flex-col rounded-[20px] border border-border bg-surface p-4 sm:p-5"; // square cards (user)
          return (
            <li key={label}>
              {href ? (
                <Link href={href} className={cn(base, "shadow-soft transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift")}>{inner}</Link>
              ) : (
                <div className={base}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
