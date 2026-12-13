import Link from "next/link";
import { ArrowRight, Stethoscope, Hospital, Droplet, Ambulance, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Tone = "primary" | "green" | "emergency" | "rating";
const tones: Record<Tone, { bg: string; icon: string }> = {
  primary: { bg: "bg-primary-soft", icon: "text-primary" },
  green: { bg: "bg-green-soft", icon: "text-green-strong" },
  emergency: { bg: "bg-emergency-soft", icon: "text-emergency" },
  rating: { bg: "bg-rating-soft", icon: "text-rating" },
};

const tiles: { href: string; kicker: string; title: string; icon: LucideIcon; tone: Tone }[] = [
  { href: "/doctors", kicker: "Specialist", title: "Doctors", icon: Stethoscope, tone: "primary" },
  { href: "/hospitals", kicker: "Hospitals &", title: "Labs", icon: Hospital, tone: "green" },
  { href: "/blood", kicker: "Find", title: "Blood Donors", icon: Droplet, tone: "emergency" },
  { href: "/ambulance", kicker: "Emergency", title: "Ambulance", icon: Ambulance, tone: "rating" },
];

// Soft pastel service cards (kicker + big title + Explore button + large icon)
export default function ServiceTiles() {
  return (
    <section aria-label="Main services" className="relative z-10 mx-auto -mt-6 max-w-6xl px-4 sm:-mt-8">
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {tiles.map(({ href, kicker, title, icon: Icon, tone }) => (
          <li key={href}>
            <Link href={href} className={cn("group relative flex h-full min-h-40 flex-col overflow-hidden rounded-[18px] p-4 transition hover:-translate-y-0.5 hover:shadow-lift sm:min-h-48 sm:p-6", tones[tone].bg)}>
              <span className="text-[0.95rem] text-muted">{kicker}</span>
              <span className="font-heading text-xl font-extrabold leading-tight sm:text-2xl">{title}</span>
              <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-surface px-3.5 py-2 text-sm font-semibold text-primary shadow-soft">
                Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
              <Icon aria-hidden strokeWidth={1.25} className={cn("pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 opacity-25 sm:h-28 sm:w-28", tones[tone].icon)} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
