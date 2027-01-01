"use client";

import Link from "next/link";
import { useCart } from "./cart";
import { num, type Lang } from "@/lib/i18n";

// ওষুধের পাতায় নিচে ভাসমান কার্ট — কার্টে কিছু থাকলেই দেখায় (মোবাইলে নিচের মেনুর উপরে)
export default function CartBar({ lang }: { lang: Lang }) {
  const { count } = useCart();
  if (count === 0) return null;
  return (
    <>
    <div aria-hidden className="h-20" />
    <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom)+0.75rem)] z-40 px-4 md:bottom-6">
      <div className="mx-auto flex max-w-xl animate-fade-up items-center justify-between gap-4 rounded-full border border-border bg-surface py-2 pl-6 pr-2 shadow-lift">
        <p className="font-medium">{lang === "bn" ? `কার্টে ${num(lang, count)}টি ওষুধ` : `${count} item${count > 1 ? "s" : ""} in cart`}</p>
        <Link href="/medicine/cart" className="inline-flex min-h-11 items-center rounded-full bg-primary-ink px-6 font-medium text-surface transition hover:bg-text">{lang === "bn" ? "অর্ডার করুন" : "Order now"}</Link>
      </div>
    </div>
    </>
  );
}
