import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import CheckoutForm from "@/components/medicine/CheckoutForm";
import { getLang } from "@/lib/lang";
import { getCurrentUser } from "@/lib/auth";
import { isDistrict, LOCATION_COOKIE } from "@/lib/districts";

// কার্ট ও অর্ডার — লগইন লাগে না; লগইন থাকলে নাম/নম্বর আগে থেকে বসে
export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getLang()) === "bn" ? "কার্ট ও অর্ডার" : "Cart & order", robots: { index: false } };
}

export default async function CartPage() {
  const lang = await getLang();
  const user = await getCurrentUser().catch(() => null);
  const saved = (await cookies()).get(LOCATION_COOKIE)?.value ?? "";
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <Link href="/medicine#shop" className="inline-flex min-h-11 items-center text-[0.95rem] text-primary-ink underline-offset-4 hover:underline">{lang === "bn" ? "← ওষুধের দোকানে ফিরুন" : "← Back to medicines"}</Link>
      <h1 className="mt-2 font-heading text-3xl font-medium sm:text-4xl">{lang === "bn" ? "অর্ডার করুন" : "Place your order"}</h1>
      <p className="mt-2 max-w-2xl text-muted">{lang === "bn" ? "অনলাইনে কোনো টাকা দিতে হবে না। টিম ফোন করে নিশ্চিত করবে, ওষুধ হাতে পেয়ে টাকা দেবেন।" : "No online payment. Our team calls to confirm, and you pay when the medicine reaches you."}</p>
      <div className="mt-8">
        <CheckoutForm lang={lang} defaults={{ name: user?.name ?? "", phone: user?.phone ?? "", district: isDistrict(saved) ? saved : "" }} />
      </div>
    </div>
  );
}
