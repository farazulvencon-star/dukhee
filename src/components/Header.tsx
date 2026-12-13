import Link from "next/link";
import { Ambulance } from "lucide-react";

const nav = [
  { href: "/#services", label: "সেবাসমূহ" },
  { href: "/#health-card", label: "হেলথ কার্ড" },
  { href: "/#faq", label: "প্রশ্নোত্তর" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/" className="flex items-center gap-2" aria-label="দূঃখি হোম">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-lg font-bold text-white font-heading">দূ</span>
          <span className="font-heading text-2xl font-bold text-brand">দূঃখি</span>
        </Link>
        <nav className="hidden items-center gap-6 text-[15px] font-medium text-ink/80 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-brand">{n.label}</Link>
          ))}
        </nav>
        {/* জাতীয় জরুরি সেবা ৯৯৯ — নিজস্ব অ্যাম্বুলেন্স সেবা পরের ধাপে */}
        <a
          href="tel:999"
          className="inline-flex items-center gap-2 rounded-full bg-alert px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-alert"
        >
          <Ambulance className="h-4 w-4" aria-hidden />
          <span>জরুরি অ্যাম্বুলেন্স</span>
          <span className="rounded-full bg-white/20 px-2 text-xs">৯৯৯</span>
        </a>
      </div>
    </header>
  );
}
