import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import EmptyState from "@/components/EmptyState";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col pb-14 md:pb-0">
      <Header />
      <main id="main" className="mx-auto flex w-full max-w-xl flex-1 items-center px-4 py-16">
        <div className="w-full">
          <EmptyState title="পাতাটি পাওয়া যায়নি" text="লিংকটি ভুল অথবা পাতাটি সরানো হয়েছে।" action={<Button href="/">হোমে ফিরে যান</Button>} />
        </div>
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
