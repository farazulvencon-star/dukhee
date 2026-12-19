import Link from "next/link";
import { Phone } from "lucide-react";
import Logo from "./Logo";
import { SocialIcons } from "./SocialRail";
import { mainNav, topLinks, EMERGENCY_TEL } from "@/lib/nav";
import { lp, num, type Lang } from "@/lib/i18n";

const linkCls = "inline-flex min-h-10 items-center text-muted hover:text-primary-ink";

const T = {
  en: {
    about: "Transparent, affordable and accountable healthcare for everyone in Bangladesh.",
    services: "Services", dukhee: "Dukhee", card: "Health Card", faq: "FAQ",
    emergency: "Emergency", emergencyText: "In an emergency, call the national emergency service.", call: "Call 999",
  },
  bn: {
    about: "বাংলাদেশের সবার জন্য স্বচ্ছ, সাশ্রয়ী আর দায়িত্বশীল চিকিৎসাসেবা — শহরে, গ্রামে, সবখানে।",
    services: "সেবাসমূহ", dukhee: "দূঃখি", card: "হেলথ কার্ড", faq: "সাধারণ প্রশ্ন",
    emergency: "জরুরি", emergencyText: "বিপদে দেরি করবেন না — জাতীয় জরুরি সেবা ৯৯৯-এ ফোন করুন। কল ফ্রি।", call: "৯৯৯-এ কল করুন",
  },
};

export default function Footer({ lang = "en" }: { lang?: Lang }) {
  const t = T[lang];
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo lang={lang} />
          <p className="mt-3 max-w-xs text-muted">{t.about}</p>
          <SocialIcons lang={lang} tip="top" className="-ml-2.5 mt-4 flex flex-wrap" />
        </div>
        <div>
          <h2 className="mb-2 text-base font-bold">{t.services}</h2>
          <ul>
            {mainNav.filter((n) => n.href !== "/").slice(0, 5).map((n) => (
              <li key={n.href}><Link href={lp(lang, n.href)} className={linkCls}>{n.label[lang]}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-2 text-base font-bold">{t.dukhee}</h2>
          <ul>
            <li><Link href={lp(lang, "/health-card")} className={linkCls}>{t.card}</Link></li>
            {topLinks.map((n) => (
              <li key={n.href}><Link href={lp(lang, n.href)} className={linkCls}>{n.label[lang]}</Link></li>
            ))}
            <li><Link href={lp(lang, "/#faq")} className={linkCls}>{t.faq}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-2 text-base font-bold">{t.emergency}</h2>
          <p className="mb-3 text-muted">{t.emergencyText}</p>
          <a href={EMERGENCY_TEL} className="inline-flex min-h-11 items-center gap-2 rounded-btn bg-emergency px-4 font-semibold text-surface hover:bg-emergency-hover">
            <Phone className="h-5 w-5" aria-hidden /> {t.call}
          </a>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-sm text-muted">
        © {num(lang, new Date().getFullYear())} {lang === "bn" ? "দূঃখি" : "Dukhee"} · dukhee.com
      </div>
    </footer>
  );
}
