import Link from "next/link";
import { ArrowRight, Stethoscope, Hospital, Droplet, Ambulance, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Tone = "primary" | "green" | "emergency" | "rating";
const tones: Record<Tone, { card: string; icon: string; btn: string }> = {
  primary: {
    card: "bg-primary-soft border-primary/15 hover:border-primary/40",
    icon: "text-primary",
    btn: "bg-primary text-surface group-hover:bg-primary-hover",
  },
  green: {
    card: "bg-green-soft border-green/15 hover:border-green/40",
    icon: "text-green-strong",
    btn: "bg-green-strong text-surface group-hover:bg-green",
  },
  emergency: {
    card: "bg-emergency-soft border-emergency/15 hover:border-emergency/40",
    icon: "text-emergency",
    btn: "bg-emergency text-surface group-hover:bg-emergency-hover",
  },
  rating: {
    card: "bg-rating-soft border-rating/25 hover:border-rating/60",
    icon: "text-rating",
    btn: "bg-rating text-text group-hover:brightness-95",
  },
};

const tiles: { href: string; kicker: string; title: string; text: string; cta: string; icon: LucideIcon; tone: Tone }[] = [
  { href: "/doctors", kicker: "Specialist", title: "Doctors", text: "Verified specialists near you", cta: "Find a doctor", icon: Stethoscope, tone: "primary" },
  { href: "/hospitals", kicker: "Hospitals &", title: "Labs", text: "Compare hospitals and tests", cta: "Find hospitals", icon: Hospital, tone: "green" },
  { href: "/blood", kicker: "Find", title: "Blood Donors", text: "Search by group and district", cta: "Find donors", icon: Droplet, tone: "emergency" },
  { href: "/ambulance", kicker: "Emergency", title: "Ambulance", text: "Quick help when it matters", cta: "Get help", icon: Ambulance, tone: "rating" },
];

// Clearly clickable pastel service cards: tinted card + border, icon chip, solid colored button
export default function ServiceTiles() {
  return (
    <section aria-label="Main services" className="relative z-10 mx-auto -mt-6 max-w-6xl px-4 sm:-mt-8">
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {tiles.map(({ href, kicker, title, text, cta, icon: Icon, tone }) => {
          const t = tones[tone];
          return (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "group relative flex h-full min-h-52 cursor-pointer flex-col overflow-hidden rounded-[22px] border-2 p-4 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:min-h-60 sm:p-5",
                  t.card,
                )}
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface shadow-soft sm:h-14 sm:w-14">
                  <Icon aria-hidden strokeWidth={1.75} className={cn("h-6 w-6 sm:h-7 sm:w-7", t.icon)} />
                </span>

                <span className="mt-4 block text-sm text-muted">{kicker}</span>
                <span className="block font-heading text-lg font-extrabold leading-tight sm:text-2xl">{title}</span>
                <span className="mt-1 hidden text-[0.95rem] leading-snug text-muted sm:block">{text}</span>

                <span className={cn("mt-auto flex min-h-11 w-full items-center justify-between gap-2 rounded-full px-4 text-sm font-semibold shadow-soft transition sm:w-fit sm:min-w-40", t.btn)}>
                  <span className="sm:hidden">Explore</span>
                  <span className="hidden sm:inline">{cta}</span>
                  <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
