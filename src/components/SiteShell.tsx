import Header from "./Header";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import ScrollReveal from "./ScrollReveal";
import SocialRail from "./SocialRail";
import HtmlLang from "./HtmlLang";
import type { Lang } from "@/lib/i18n";

// Public site frame (header, footer, menus) for both languages. Bengali pages sit inside a lang="bn"
// wrapper: screen readers read them as Bengali and globals.css switches to the Bengali fonts there.
export default function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <div lang={lang} className="site flex min-h-screen flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[60] h-[3px] bg-primary" />
      <Header lang={lang} />
      <main id="main" className="flex-1">{children}</main>
      <Footer lang={lang} />
      <BottomNav lang={lang} />
      <SocialRail lang={lang} />
      <ScrollReveal />
      <HtmlLang lang={lang} />
    </div>
  );
}
