import Link from "next/link";
import { ArrowUpRight, Stethoscope, Hospital, Droplet, Ambulance, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Tone = "primary" | "green" | "emergency" | "rating";
const tones: Record<Tone, { wash: string; chip: string; icon: string; glow: string }> = {
  primary: { wash: "from-primary-soft", chip: "bg-primary-soft", icon: "text-primary", glow: "bg-primary-soft" },
  green: { wash: "from-green-soft", chip: "bg-green-soft", icon: "text-green-strong", glow: "bg-green-soft" },
  emergency: { wash: "from-emergency-soft", chip: "bg-emergency-soft", icon: "text-emergency", glow: "bg-emergency-soft" },
  rating: { wash: "from-rating-soft", chip: "bg-rating-soft", icon: "text-rating", glow: "bg-rating-soft" },
};

const tiles: { href: string; kicker: string; title: string; text: string; icon: LucideIcon; tone: Tone }[] = [
  { href: "/doctors", kicker: "Specialist", title: "Doctors", text: "Verified specialists near you", icon: Stethoscope, tone: "primary" },
  { href: "/hospitals", kicker: "Hospitals &", title: "Labs", text: "Compare hospitals and tests", icon: Hospital, tone: "green" },
  { href: "/blood", kicker: "Find", title: "Blood Donors", text: "Search by group and district", icon: Droplet, tone: "emergency" },
  { href: "/ambulance", kicker: "Emergency", title: "Ambulance", text: "Quick help when it matters", icon: Ambulance, tone: "rating" },
];

// Light service cards: white card with a soft pastel wash, icon chip, short line and arrow
export default function ServiceTiles() {
  return (
    <section aria-label="Main services" className="relative z-10 mx-auto -mt-6 max-w-6xl px-4 sm:-mt-8">
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {tiles.map(({ href, kicker, title, text, icon: Icon, tone }) => {
          const t = tones[tone];
          return (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "group relative isolate flex h-full min-h-44 flex-col overflow-hidden rounded-[22px] border border-surface bg-surface bg-gradient-to-br via-surface to-surface p-4 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:min-h-52 sm:p-5",
                  t.wash,
                )}
              >
                {/* soft glow in the corner */}
                <span aria-hidden className={cn("absolute -right-10 -top-10 -z-10 h-36 w-36 rounded-full opacity-70 blur-2xl transition-transform duration-500 group-hover:scale-125", t.glow)} />

                <div className="flex items-start justify-between">
                  <span className={cn("grid h-12 w-12 place-items-center rounded-2xl ring-4 ring-surface sm:h-14 sm:w-14", t.chip)}>
                    <Icon aria-hidden strokeWidth={1.75} className={cn("h-6 w-6 sm:h-7 sm:w-7", t.icon)} />
                  </span>
                  <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full border border-border bg-surface text-primary transition group-hover:border-primary group-hover:bg-primary group-hover:text-surface">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-auto pt-6">
                  <span className="block text-sm text-muted">{kicker}</span>
                  <span className="block font-heading text-lg font-extrabold leading-tight sm:text-2xl">{title}</span>
                  <span className="mt-1.5 hidden text-[0.95rem] leading-snug text-muted sm:block">{text}</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
