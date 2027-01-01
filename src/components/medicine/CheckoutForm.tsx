"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { useCart } from "./cart";
import { QtyStepper } from "./AddToCart";
import { rxLabel } from "./MedicineCard";
import { cartLookup, placeOrder, type OrderState } from "@/app/(site)/medicine/actions";
import type { MedicineCard } from "@/lib/medicines";
import { taka } from "@/lib/medicineMeta";
import { divisions, districtBn, divisionBn } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/*
 * কার্ট ও অর্ডার (/medicine/cart): উপরে কার্টের ওষুধ (পরিমাণ বদল, বাদ), মোট; নিচে নাম, মোবাইল, জেলা, ঠিকানা
 * আর প্রেসক্রিপশনের ওষুধ থাকলে প্রেসক্রিপশনের ছবি (ব্রাউজারেই ছোট করা, লম্বা দিক ১৬০০px JPEG)।
 * দাম ব্রাউজারে শুধু দেখানোর জন্য; অর্ডারের সময় সার্ভার ডাটাবেস থেকে আবার হিসাব করে। টাকা: ওষুধ হাতে পেয়ে।
 */
const T = {
  en: {
    title: "Your cart", loading: "Loading your cart…", empty: "Your cart is empty.", browse: "See medicines", remove: "Remove", out: "No longer available — please remove",
    subtotal: "Medicine total", delivery: "Delivery charge", deliveryV: "Told on the phone (depends on area)", pay: "Payment", payV: "Cash when you receive the medicine",
    formT: "Where should we send it?", name: "Your name", phone: "Mobile number", phoneHint: "Our team will call this number to confirm", district: "District", pick: "Select district",
    address: "Full address", addressPh: "House, road, village, union, upazila", note: "Anything else (optional)", notePh: "e.g. call before coming",
    rxT: "Prescription photo", rxS: "Some medicines in your cart need a prescription. Add a clear photo of the prescription.", rxPick: "Choose photo", rxChange: "Change photo",
    agree: "I have read the prescription rules. The team may cancel prescription medicines if the prescription is not valid.",
    send: "Place order", sending: "Placing order…",
    okT: "Order received", ok: (n: string) => `Your order number is ${n}. Our team will call you soon to confirm the price and delivery time. Keep your phone close.`, again: "Order more medicine",
    errors: { empty: "Your cart is empty.", changed: "Some medicines are no longer available. Please check your cart.", name: "Please write your name.", phone: "Please give a correct mobile number (01XXXXXXXXX).", district: "Please select the district.", address: "Please write the full address.", rx: "Please add a photo of the prescription.", rxType: "The photo must be JPG, PNG or WebP.", rxSize: "The photo is too large.", busy: "You placed many orders. Please wait a few minutes.", server: "Sorry, the order could not be placed. Please try again a little later.", agree: "Please tick the box." },
  },
  bn: {
    title: "আপনার কার্ট", loading: "কার্ট আনা হচ্ছে…", empty: "কার্ট খালি।", browse: "ওষুধ দেখুন", remove: "বাদ দিন", out: "এখন আর নেই — বাদ দিন",
    subtotal: "ওষুধের দাম", delivery: "ডেলিভারি চার্জ", deliveryV: "ফোনে জানানো হবে (এলাকাভেদে)", pay: "টাকা দেবেন", payV: "ওষুধ হাতে পেয়ে নগদে",
    formT: "কোথায় পাঠাব?", name: "আপনার নাম", phone: "মোবাইল নম্বর", phoneHint: "নিশ্চিত করতে এই নম্বরে টিম ফোন করবে", district: "জেলা", pick: "জেলা বাছুন",
    address: "পুরো ঠিকানা", addressPh: "বাসা, রাস্তা, গ্রাম, ইউনিয়ন, উপজেলা", note: "আর কিছু (না দিলেও চলবে)", notePh: "যেমন: আসার আগে ফোন দেবেন",
    rxT: "প্রেসক্রিপশনের ছবি", rxS: "কার্টে কিছু ওষুধ আছে যেগুলোর জন্য প্রেসক্রিপশন লাগে। প্রেসক্রিপশনের পরিষ্কার একটা ছবি দিন।", rxPick: "ছবি বাছুন", rxChange: "ছবি বদলান",
    agree: "প্রেসক্রিপশনের নিয়ম পড়েছি। প্রেসক্রিপশন ঠিক না হলে টিম প্রেসক্রিপশনের ওষুধ বাতিল করতে পারে।",
    send: "অর্ডার করুন", sending: "অর্ডার হচ্ছে…",
    okT: "অর্ডার পেয়েছি", ok: (n: string) => `আপনার অর্ডার নম্বর ${n}। আমাদের টিম শীঘ্রই ফোন করে দাম আর পৌঁছানোর সময় নিশ্চিত করবে। ফোনটা কাছে রাখুন।`, again: "আরো ওষুধ দেখুন",
    errors: { empty: "কার্ট খালি।", changed: "কিছু ওষুধ এখন আর নেই। কার্ট দেখে নিন।", name: "আপনার নাম লিখুন।", phone: "সঠিক মোবাইল নম্বর দিন (০১XXXXXXXXX)।", district: "জেলা বাছুন।", address: "পুরো ঠিকানা লিখুন।", rx: "প্রেসক্রিপশনের ছবি দিন।", rxType: "ছবি JPG, PNG বা WebP হতে হবে।", rxSize: "ছবিটা অনেক বড়।", busy: "অনেকবার অর্ডার করেছেন। কয়েক মিনিট পরে চেষ্টা করুন।", server: "দুঃখিত, এখন অর্ডার হলো না। একটু পরে আবার চেষ্টা করুন।", agree: "ঘরে টিক দিন।" },
  },
};
type Err = keyof (typeof T)["en"]["errors"];
const field = "mt-2 block min-h-12 w-full rounded-btn border border-border bg-surface px-4 text-base text-text outline-none transition placeholder:text-muted/70 focus:border-primary-ink focus:ring-2 focus:ring-primary/30";
const label = "text-[0.95rem] font-medium";

async function shrink(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = url; });
    const s = Math.min(1, 1600 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    return await new Promise<Blob>((ok, bad) => c.toBlob((b) => (b ? ok(b) : bad(new Error("toBlob"))), "image/jpeg", 0.82));
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function CheckoutForm({ lang, defaults }: { lang: Lang; defaults: { name: string; phone: string; district: string } }) {
  const t = T[lang];
  const { lines, setQty, clear } = useCart();
  const [meds, setMeds] = useState<MedicineCard[] | null>(null);
  const [state, action, pending] = useActionState(placeOrder, { status: "idle" } as OrderState);
  const [localErr, setLocalErr] = useState<Err | null>(null);
  const [rxName, setRxName] = useState("");
  const rxRef = useRef<HTMLInputElement>(null);
  const idsKey = lines.map((l) => l.id).sort().join(",");

  useEffect(() => {
    let live = true;
    const ids = idsKey ? idsKey.split(",").map(Number) : [];
    if (ids.length === 0) { setMeds([]); return; }
    cartLookup(ids).then((r) => { if (live) setMeds(r ?? []); });
    return () => { live = false; };
  }, [idsKey, state.error]);

  useEffect(() => { if (state.status === "ok") clear(); }, [state.status, clear]);

  if (state.status === "ok") {
    return (
      <div role="status" className="rounded-card border border-border bg-surface px-6 py-12 text-center shadow-soft">
        <p className="font-heading text-2xl font-medium">{t.okT}</p>
        <p className="mx-auto mt-2 max-w-md text-muted">{t.ok(num(lang, state.orderId ?? ""))}</p>
        {state.total != null && <p className="mt-3 font-medium">{t.subtotal}: {taka(lang, state.total)}</p>}
        <Link href="/medicine#shop" className="mt-6 inline-flex min-h-12 items-center rounded-full border border-primary-ink/30 px-6 font-medium text-primary-ink hover:border-primary-ink">{t.again}</Link>
      </div>
    );
  }

  const byId = new Map((meds ?? []).map((m) => [m.id, m]));
  const rows = lines.map((l) => ({ l, m: byId.get(l.id) }));
  const rxNeeded = rows.some((r) => r.m?.rx);
  const subtotal = rows.reduce((s, r) => s + (r.m && r.m.inStock ? r.m.price * r.l.qty : 0), 0);
  const blocked = rows.some((r) => meds && (!r.m || !r.m.inStock));
  const err = localErr ?? state.error ?? null;
  const v = state.values ?? {};

  if (meds === null) return <p className="text-muted">{t.loading}</p>;
  if (lines.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-border bg-surface px-6 py-10 text-center">
        <p className="font-medium">{t.empty}</p>
        <Link href="/medicine#shop" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-primary-ink px-6 font-medium text-surface hover:bg-text">{t.browse}</Link>
      </div>
    );
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const need: [Err, boolean][] = [
      ["name", String(fd.get("name") ?? "").trim().length < 2],
      ["phone", String(fd.get("phone") ?? "").trim().length < 10],
      ["district", !fd.get("district")],
      ["address", String(fd.get("address") ?? "").trim().length < 5],
      ["rx", rxNeeded && !(rxRef.current?.files?.[0])],
      ["agree", rxNeeded && !fd.get("agree")],
    ];
    const bad = need.find(([, b]) => b);
    if (bad) { setLocalErr(bad[0]); return; }
    setLocalErr(null);
    fd.set("items", JSON.stringify(lines));
    const f = rxRef.current?.files?.[0];
    fd.delete("prescription");
    if (f) {
      try { fd.set("prescription", await shrink(f), "prescription.jpg"); } catch { fd.set("prescription", f); }
    }
    startTransition(() => action(fd));
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <h2 className="font-heading text-xl font-medium">{t.title}</h2>
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {rows.map(({ l, m }) => (
            <li key={l.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                {m ? (
                  <>
                    <Link href={`/medicine/${m.slug}`} className="font-medium hover:text-primary-ink">{m.name}{m.strength ? ` ${m.strength}` : ""}</Link>
                    <p className="text-[0.95rem] text-muted">{m.generic} · {m.pack} · {taka(lang, m.price)}</p>
                    {m.rx && <p className="text-sm text-muted">{rxLabel[lang]}</p>}
                    {!m.inStock && <p className="text-sm font-medium text-text">{t.out}</p>}
                  </>
                ) : <p className="font-medium text-muted">{t.out}</p>}
              </div>
              <div className="flex items-center gap-3">
                {m?.inStock && <QtyStepper lang={lang} value={l.qty} onChange={(n) => setQty(l.id, n)} />}
                {m?.inStock && <span className="w-20 text-right font-medium tabular-nums">{taka(lang, m.price * l.qty)}</span>}
                <button type="button" onClick={() => setQty(l.id, 0)} className="min-h-11 px-2 text-[0.95rem] text-muted underline-offset-4 hover:text-text hover:underline">{t.remove}</button>
              </div>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-2 text-[0.95rem]">
          <div className="flex justify-between gap-4"><dt className="text-muted">{t.subtotal}</dt><dd className="font-heading text-lg font-medium">{taka(lang, Math.round(subtotal * 100) / 100)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">{t.delivery}</dt><dd className="text-right">{t.deliveryV}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">{t.pay}</dt><dd className="text-right">{t.payV}</dd></div>
        </dl>
      </div>

      <form onSubmit={submit} noValidate className="rounded-card border border-border bg-surface p-5 shadow-soft sm:p-6">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <h2 className="font-heading text-xl font-medium">{t.formT}</h2>
        <div className="mt-5 space-y-4">
          <label className="block"><span className={label}>{t.name}</span><input name="name" defaultValue={v.name ?? defaults.name} maxLength={120} autoComplete="name" className={field} /></label>
          <label className="block"><span className={label}>{t.phone}</span><input name="phone" defaultValue={v.phone ?? defaults.phone} inputMode="tel" maxLength={16} autoComplete="tel" placeholder="01XXXXXXXXX" className={field} /><span className="mt-1 block text-sm text-muted">{t.phoneHint}</span></label>
          <label className="block"><span className={label}>{t.district}</span>
            <select name="district" defaultValue={v.district ?? defaults.district} className={field}>
              <option value="">{t.pick}</option>
              {Object.entries(divisions).map(([div, list]) => (
                <optgroup key={div} label={lang === "bn" ? divisionBn[div] : div}>{list.map((d) => <option key={d} value={d}>{lang === "bn" ? districtBn[d] ?? d : d}</option>)}</optgroup>
              ))}
            </select>
          </label>
          <label className="block"><span className={label}>{t.address}</span><textarea name="address" defaultValue={v.address} maxLength={300} rows={3} placeholder={t.addressPh} className={cn(field, "py-3")} /></label>
          <label className="block"><span className={label}>{t.note}</span><input name="note" defaultValue={v.note} maxLength={500} placeholder={t.notePh} className={field} /></label>

          {rxNeeded && (
            <div className="border-t border-border pt-4">
              <p className={label}>{t.rxT}</p>
              <p className="mt-1 text-[0.95rem] text-muted">{t.rxS}</p>
              <label className="mt-3 inline-flex min-h-11 cursor-pointer items-center rounded-full border border-primary-ink/30 px-5 font-medium text-primary-ink hover:border-primary-ink">
                {rxName ? t.rxChange : t.rxPick}
                <input ref={rxRef} type="file" name="prescription" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => setRxName(e.target.files?.[0]?.name ?? "")} />
              </label>
              {rxName && <p className="mt-2 break-all text-sm text-muted">{rxName}</p>}
              <label className="mt-4 flex gap-3 text-[0.95rem] leading-relaxed">
                <input type="checkbox" name="agree" value="1" className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-primary-ink)]" />
                {t.agree}
              </label>
            </div>
          )}
        </div>
        {err && <p role="alert" className="mt-4 rounded-btn border border-border bg-background px-4 py-3 text-[0.95rem]">{t.errors[err as Err]}</p>}
        <button type="submit" disabled={pending || blocked} className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary-ink px-8 font-medium text-surface transition hover:bg-text disabled:opacity-60">
          {pending ? t.sending : t.send}
        </button>
      </form>
    </div>
  );
}
