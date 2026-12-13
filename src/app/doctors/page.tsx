import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "ডাক্তার খুঁজুন" };

// ধাপ ৪-এ আসল সার্চ যুক্ত হবে
export default function DoctorsPage() {
  return (
    <>
      <Header />
      <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-brand sm:text-4xl">ডাক্তার খোঁজা শীঘ্রই চালু হবে</h1>
        <p className="mt-3 text-ink/70">আমরা যাচাইকৃত ডাক্তারদের তথ্য যুক্ত করছি। একটু অপেক্ষা করুন।</p>
        <Link href="/" className="mt-8 rounded-full bg-brand px-6 py-3 font-semibold text-white">হোমে ফিরে যান</Link>
      </main>
      <Footer />
    </>
  );
}
