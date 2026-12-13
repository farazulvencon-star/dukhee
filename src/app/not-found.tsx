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
          <EmptyState title="Page not found" text="The link may be wrong, or the page has moved." action={<Button href="/">Back to home</Button>} />
        </div>
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
