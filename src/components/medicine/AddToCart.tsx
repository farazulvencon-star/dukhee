"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./cart";
import { MAX_QTY } from "@/lib/medicineMeta";
import { num, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

// "কার্টে যোগ করুন" — কার্ডে ছোট, বিস্তারিত পাতায় পরিমাণসহ বড়
const T = {
  en: { add: "Add to cart", out: "Out of stock", inCart: (n: string) => `${n} in cart`, view: "View cart", qty: "Quantity", less: "Less", more: "More" },
  bn: { add: "কার্টে যোগ করুন", out: "এখন নেই", inCart: (n: string) => `কার্টে ${n}টি`, view: "কার্ট দেখুন", qty: "পরিমাণ", less: "কমান", more: "বাড়ান" },
};

export function QtyStepper({ lang, value, onChange }: { lang: Lang; value: number; onChange: (n: number) => void }) {
  const t = T[lang];
  const b = "grid h-11 w-11 place-items-center text-xl text-text transition hover:bg-background disabled:text-muted/50";
  return (
    <div className="inline-flex items-center rounded-full border border-border bg-surface" role="group" aria-label={t.qty}>
      <button type="button" aria-label={t.less} className={cn(b, "rounded-l-full")} disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
      <span className="min-w-8 text-center font-medium tabular-nums" aria-live="polite">{num(lang, value)}</span>
      <button type="button" aria-label={t.more} className={cn(b, "rounded-r-full")} disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}

export default function AddToCart({ id, lang, inStock, big }: { id: number; lang: Lang; inStock: boolean; big?: boolean }) {
  const t = T[lang];
  const { lines, add } = useCart();
  const [qty, setQty] = useState(1);
  const have = lines.find((l) => l.id === id)?.qty ?? 0;
  if (!inStock) return <span className="inline-flex min-h-11 items-center text-[0.95rem] text-muted">{t.out}</span>;
  return (
    <div className={cn("flex flex-wrap items-center gap-2", big && "gap-3")}>
      {big && <QtyStepper lang={lang} value={qty} onChange={setQty} />}
      <button type="button" onClick={() => add(id, big ? qty : 1)}
        className={cn("inline-flex min-h-11 items-center justify-center rounded-full bg-primary-ink px-5 font-medium text-surface transition hover:bg-text", big ? "px-8 text-base" : "text-[0.95rem]")}>
        {t.add}
      </button>
      {have > 0 && (
        <Link href="/medicine/cart" className="relative z-10 text-[0.95rem] text-primary-ink underline-offset-4 hover:underline">
          {t.inCart(num(lang, have))}{big ? ` · ${t.view}` : ""}
        </Link>
      )}
    </div>
  );
}
