import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import ScrollReveal from "@/components/ScrollReveal";
import SocialRail from "@/components/SocialRail";

// পাবলিক সাইটের লেআউট (অ্যাডমিন পরে আলাদা লেআউট পাবে)
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[60] h-[3px] bg-primary" />
      <Header />
      <main id="main" className="flex-1">{children}</main>
      <Footer />
      <BottomNav />
      <SocialRail />
      <ScrollReveal />
    </div>
  );
}
