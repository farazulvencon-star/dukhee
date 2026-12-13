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

// href = যার "শীঘ্রই আসছে" পাতা আছে; না থাকলে ক্লিক হয় না (ভাঙা লিংক নয়)
const services: { icon: LucideIcon; label: string; tone: Tone; href?: string }[] = [
  { icon: Stethoscope, label: "ডাক্তার", tone: "primary", href: "/doctors" },
  { icon: Hospital, label: "হাসপাতাল", tone: "primary", href: "/hospitals" },
  { icon: CalendarCheck, label: "সিরিয়াল", tone: "green" },
  { icon: IdCard, label: "হেলথ কার্ড", tone: "green", href: "/#health-card" },
  { icon: Droplet, label: "রক্তদাতা", tone: "emergency", href: "/blood" },
  { icon: Ambulance, label: "অ্যাম্বুলেন্স", tone: "emergency", href: "/ambulance" },
  { icon: HeartHandshake, label: "নার্স", tone: "primary", href: "/nurses" },
  { icon: Video, label: "অনলাইন পরামর্শ", tone: "primary" },
  { icon: Pill, label: "সাশ্রয়ী ওষুধ", tone: "green" },
  { icon: Tent, label: "মেডিকেল ক্যাম্প", tone: "primary" },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-16 sm:pt-24">
      <SectionTitle align="left" eyebrow="এক জায়গায়" title="সব সেবা" subtitle="সেবাগুলো ধাপে ধাপে চালু হচ্ছে" />
      <ul className="grid grid-cols-4 gap-x-2 gap-y-6 sm:grid-cols-5 sm:gap-y-8">
        {services.map(({ icon: Icon, label, tone, href }) => {
          const inner = (
            <>
              <span className={cn("grid h-14 w-14 place-items-center rounded-[18px] transition-transform sm:h-16 sm:w-16", tones[tone], href && "group-hover:-translate-y-0.5")}>
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="text-[0.95rem] font-medium leading-tight sm:text-base">{label}</span>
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
    </section>
  );
}
