import Link from "next/link";
import { Phone } from "lucide-react";
import Logo from "./Logo";
import { SocialIcons } from "./SocialRail";
import { mainNav, topLinks, EMERGENCY_TEL } from "@/lib/nav";

const linkCls = "inline-flex min-h-10 items-center text-muted hover:text-primary-ink";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-muted">Transparent, affordable and accountable healthcare for everyone in Bangladesh.</p>
          <SocialIcons tip="top" className="-ml-2.5 mt-4 flex flex-wrap" />
        </div>
        <div>
          <h2 className="mb-2 text-base font-bold">Services</h2>
          <ul>
            {mainNav.filter((n) => n.href !== "/").slice(0, 5).map((n) => (
              <li key={n.href}><Link href={n.href} className={linkCls}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-2 text-base font-bold">Dukhee</h2>
          <ul>
            <li><Link href="/health-card" className={linkCls}>Health Card</Link></li>
            {topLinks.map((n) => (
              <li key={n.href}><Link href={n.href} className={linkCls}>{n.label}</Link></li>
            ))}
            <li><Link href="/#faq" className={linkCls}>FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-2 text-base font-bold">Emergency</h2>
          <p className="mb-3 text-muted">In an emergency, call the national emergency service.</p>
          <a href={EMERGENCY_TEL} className="inline-flex min-h-11 items-center gap-2 rounded-btn bg-emergency px-4 font-semibold text-surface hover:bg-emergency-hover">
            <Phone className="h-5 w-5" aria-hidden /> Call 999
          </a>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-sm text-muted">
        © {new Date().getFullYear()} Dukhee · dukhee.com
      </div>
    </footer>
  );
}
