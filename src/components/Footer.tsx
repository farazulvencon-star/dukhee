import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white/85">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="font-heading text-2xl font-bold text-white">দূঃখি</p>
          <p className="mt-2 text-sm leading-relaxed">স্বচ্ছ, সাশ্রয়ী ও জবাবদিহিমূলক স্বাস্থ্যসেবা — সবার জন্য।</p>
        </div>
        <div>
          <p className="mb-2 font-semibold text-white">লিংক</p>
          <ul className="space-y-1 text-sm">
            <li><Link href="/doctors" className="hover:text-white">ডাক্তার খুঁজুন</Link></li>
            <li><Link href="/#services" className="hover:text-white">সেবাসমূহ</Link></li>
            <li><Link href="/#health-card" className="hover:text-white">হেলথ কার্ড</Link></li>
            <li><Link href="/#faq" className="hover:text-white">প্রশ্নোত্তর</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-2 font-semibold text-white">জরুরি</p>
          <a href="tel:999" className="inline-block rounded-full bg-alert px-4 py-2 text-sm font-semibold text-white">৯৯৯ — জাতীয় জরুরি সেবা</a>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} dukhee.com — দূঃখি
      </div>
    </footer>
  );
}
