import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";

// পাবলিক সাইটের লেআউট (অ্যাডমিন পরে আলাদা লেআউট পাবে)
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <Header />
      <main id="main" className="flex-1">{children}</main>
      <Footer />
      <BottomNav />
    </div>
  );
}
