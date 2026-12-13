import Link from "next/link";
import { Search, Stethoscope, Hospital, Droplet, Ambulance } from "lucide-react";
import { cn } from "@/lib/cn";

const actions = [
  { href: "/doctors", label: "ডাক্তার", icon: Stethoscope, tone: "bg-primary-soft text-primary" },
  { href: "/hospitals", label: "হাসপাতাল", icon: Hospital, tone: "bg-green-soft text-green-strong" },
  { href: "/blood", label: "রক্ত", icon: Droplet, tone: "bg-emergency-soft text-emergency" },
  { href: "/ambulance", label: "অ্যাম্বুলেন্স", icon: Ambulance, tone: "bg-emergency-soft text-emergency" },
];

// হিরোর নিচে ঝুলে থাকা কার্ড: এক লাইনের সার্চ + চারটি দ্রুত কাজ
export default function SearchBox() {
  return (
    <section aria-label="খুঁজুন" className="relative z-20 mx-auto -mt-24 max-w-3xl px-4">
      <div className="rounded-[20px] bg-surface p-4 shadow-lift sm:p-6">
        <form action="/doctors" method="get" role="search" className="flex items-center gap-2 rounded-full border border-border bg-background p-1.5 pl-4 focus-within:border-primary">
          <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden />
          <label htmlFor="home-q" className="sr-only">ডাক্তার, বিশেষজ্ঞতা বা হাসপাতাল</label>
          <input id="home-q" name="q" placeholder="ডাক্তার বা বিশেষজ্ঞতা খুঁজুন" autoComplete="off" className="min-h-11 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted" />
          <button type="submit" className="min-h-11 shrink-0 rounded-full bg-primary px-5 font-semibold text-surface hover:bg-primary-hover">খুঁজুন</button>
        </form>
        <ul className="mt-4 grid grid-cols-4 gap-1 sm:mt-5">
          {actions.map(({ href, label, icon: Icon, tone }) => (
            <li key={href}>
              <Link href={href} className="group flex min-h-11 flex-col items-center gap-2 rounded-card py-2 text-center hover:bg-background">
                <span className={cn("grid h-14 w-14 place-items-center rounded-full transition-transform group-hover:scale-105", tone)}>
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="text-[0.95rem] font-semibold leading-tight">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
