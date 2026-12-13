import Link from "next/link";
import { ArrowRight, Stethoscope, Hospital, Droplet, Ambulance, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Tone = "primary" | "green" | "emergency";
const tones: Record<Tone, string> = {
  primary: "bg-primary-soft text-primary",
  green: "bg-green-soft text-green-strong",
  emergency: "bg-emergency-soft text-emergency",
};

const tiles: { href: string; title: string; text: string; icon: LucideIcon; tone: Tone }[] = [
  { href: "/doctors", title: "বিশেষজ্ঞ ডাক্তার", text: "যাচাইকৃত ডাক্তার খুঁজুন", icon: Stethoscope, tone: "primary" },
  { href: "/hospitals", title: "হাসপাতাল ও ল্যাব", text: "সেবা ও দাম দেখুন", icon: Hospital, tone: "green" },
  { href: "/blood", title: "রক্তদাতা", text: "গ্রুপ ও এলাকা দিয়ে", icon: Droplet, tone: "emergency" },
  { href: "/ambulance", title: "অ্যাম্বুলেন্স", text: "জরুরি সহায়তা", icon: Ambulance, tone: "emergency" },
];

// হিরোর নিচে ঝুলে থাকা প্রধান সেবার টাইল
export default function ServiceTiles() {
  return (
    <section aria-label="প্রধান সেবা" className="relative z-20 mx-auto -mt-16 max-w-6xl px-4 sm:-mt-20">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {tiles.map(({ href, title, text, icon: Icon, tone }) => (
          <li key={href}>
            <Link href={href} className="group flex h-full flex-col gap-3 rounded-[16px] border border-border bg-surface p-4 shadow-lift transition hover:-translate-y-0.5 hover:border-primary sm:flex-row sm:items-center sm:p-5">
              <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-[14px]", tones[tone])}>
                <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-semibold leading-snug">{title}</span>
                <span className="block text-sm text-muted sm:text-base">{text}</span>
              </span>
              <ArrowRight className="hidden h-5 w-5 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary sm:block" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
