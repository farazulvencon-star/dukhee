import Link from "next/link";
import {
  Stethoscope, Hospital, CalendarCheck, IdCard, Droplet, HeartHandshake,
  Ambulance, Video, Pill, Tent, type LucideIcon,
} from "lucide-react";
import SectionTitle from "../SectionTitle";
import { cn } from "@/lib/cn";

type Tone = "primary" | "green" | "emergency";
const tones: Record<Tone, string> = {
  primary: "bg-primary-soft text-primary",
  green: "bg-green-soft text-green-strong",
  emergency: "bg-emergency-soft text-emergency",
};

// href = has a "coming soon" page; otherwise not clickable (no broken links)
const services: { icon: LucideIcon; label: string; tone: Tone; href?: string }[] = [
  { icon: Stethoscope, label: "Doctors", tone: "primary", href: "/doctors" },
  { icon: Hospital, label: "Hospitals", tone: "primary", href: "/hospitals" },
  { icon: CalendarCheck, label: "Appointments", tone: "green" },
  { icon: IdCard, label: "Health Card", tone: "green", href: "/health-card" },
  { icon: Droplet, label: "Blood Donors", tone: "emergency", href: "/blood" },
  { icon: Ambulance, label: "Ambulance", tone: "emergency", href: "/ambulance" },
  { icon: HeartHandshake, label: "Nurses", tone: "primary", href: "/nurses" },
  { icon: Video, label: "Online Consult", tone: "primary" },
  { icon: Pill, label: "Medicine", tone: "green" },
  { icon: Tent, label: "Medical Camps", tone: "primary" },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-40 px-4 pt-16 sm:pt-20">
      <div className="rounded-[24px] border border-border bg-surface p-5 sm:p-10">
        <SectionTitle align="left" eyebrow="All in one place" title="Our services" subtitle="We are launching services step by step." className="mb-8" />
        <ul className="grid grid-cols-4 gap-x-2 gap-y-6 sm:grid-cols-5 sm:gap-y-8">
          {services.map(({ icon: Icon, label, tone, href }) => {
            const inner = (
              <>
                <span className={cn("grid h-14 w-14 place-items-center rounded-[16px] transition-transform sm:h-16 sm:w-16", tones[tone], href && "group-hover:-translate-y-0.5")}>
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="text-sm font-medium leading-tight sm:text-base">{label}</span>
              </>
            );
            const cls = "group flex flex-col items-center gap-2 text-center";
            return (
              <li key={label}>
                {href ? <Link href={href} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
