import Link from "next/link";
import { Phone } from "lucide-react";
import Logo from "./Logo";
import { mainNav, topLinks, EMERGENCY_TEL } from "@/lib/nav";

export default function Footer() {
  return (
    <footer className="bg-primary text-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo inverted />
          <p className="mt-3 max-w-xs text-surface/85">স্বচ্ছ, সাশ্রয়ী ও জবাবদিহিমূলক স্বাস্থ্যসেবা — সবার জন্য।</p>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-semibold text-surface">সেবা</h2>
          <ul>
            {mainNav.filter((n) => n.href !== "/").map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-flex min-h-11 items-center text-surface/85 hover:text-surface hover:underline">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-semibold text-surface">দূঃখি</h2>
          <ul>
            {topLinks.map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-flex min-h-11 items-center text-surface/85 hover:text-surface hover:underline">{n.label}</Link></li>
            ))}
            <li><Link href="/#faq" className="inline-flex min-h-11 items-center text-surface/85 hover:text-surface hover:underline">প্রশ্নোত্তর</Link></li>
            <li><Link href="/login" className="inline-flex min-h-11 items-center text-surface/85 hover:text-surface hover:underline">লগইন</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-semibold text-surface">জরুরি</h2>
          <a href={EMERGENCY_TEL} className="inline-flex min-h-11 items-center gap-2 rounded-btn bg-emergency px-4 font-semibold text-surface hover:bg-emergency-hover">
            <Phone className="h-5 w-5" aria-hidden /> ৯৯৯ — জাতীয় জরুরি সেবা
          </a>
        </div>
      </div>
      <div className="border-t border-surface/15 py-4 text-center text-sm text-surface/75">
        © {new Date().getFullYear()} dukhee.com — দূঃখি
      </div>
    </footer>
  );
}
