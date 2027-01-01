import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/medicine/AddToCart";
import CartBar from "@/components/medicine/CartBar";
import MedicineCard, { MedPhoto, rxLabel } from "@/components/medicine/MedicineCard";
import { getLang } from "@/lib/lang";
import { getMedicine, relatedMedicines } from "@/lib/medicines";
import { MED_CATEGORIES, MED_FORMS, taka } from "@/lib/medicineMeta";
import type { Lang } from "@/lib/i18n";

/*
 * ওষুধের বিস্তারিত: ছবি, নাম, জেনেরিক, কোম্পানি, ধরন, শক্তি, প্যাক, দাম, পরিমাণ + কার্টে যোগ;
 * কী কাজে লাগে / কীভাবে খাবেন / সাবধানতা (অ্যাডমিন যা লিখবেন); প্রেসক্রিপশনের নিয়ম; একই ধরনের ওষুধ।
 */
type P = { params: Promise<{ slug: string }> };
const T = {
  en: { back: "← All medicines", generic: "Generic", company: "Company", form: "Form", strength: "Strength", pack: "Pack", cat: "Category",
    about: "What it is for", usage: "How to take", warn: "Warnings & side effects", rxT: "Prescription needed", rxD: "This medicine is given only with a valid prescription. Add a photo of the prescription when you order.",
    advice: "This information is general. Always follow your doctor’s advice and read the leaflet inside the pack.", related: "Similar medicines", mrp: "Printed price", cod: "Pay when you receive it. Delivery charge is told on the phone." },
  bn: { back: "← সব ওষুধ", generic: "জেনেরিক", company: "কোম্পানি", form: "ধরন", strength: "শক্তি", pack: "প্যাক", cat: "বিভাগ",
    about: "কী কাজে লাগে", usage: "কীভাবে খাবেন", warn: "সাবধানতা ও পার্শ্বপ্রতিক্রিয়া", rxT: "প্রেসক্রিপশন লাগবে", rxD: "এই ওষুধ শুধু সঠিক প্রেসক্রিপশন দেখে দেওয়া হয়। অর্ডারের সময় প্রেসক্রিপশনের ছবি দিন।",
    advice: "এই তথ্য সাধারণ। সবসময় ডাক্তারের পরামর্শ মানুন আর প্যাকের ভেতরের কাগজ পড়ে নিন।", related: "একই ধরনের ওষুধ", mrp: "গায়ে লেখা দাম", cod: "ওষুধ হাতে পেয়ে টাকা। ডেলিভারি চার্জ ফোনে জানানো হবে।" },
};

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const lang = await getLang();
  const m = await getMedicine(lang, (await params).slug);
  return m ? { title: `${m.name}${m.strength ? ` ${m.strength}` : ""}`, description: `${m.generic} · ${m.company} · ${m.pack}` } : { title: "Not found" };
}

function Block({ title, text }: { title: string; text: string | null }) {
  if (!text) return null;
  return (
    <div className="border-t border-border pt-5">
      <h2 className="font-heading text-lg font-medium">{title}</h2>
      <div className="mt-2 space-y-2 leading-relaxed text-text/85">{text.split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}</div>
    </div>
  );
}

export default async function MedicinePage({ params }: P) {
  const lang: Lang = await getLang();
  const t = T[lang];
  const m = await getMedicine(lang, (await params).slug);
  if (!m) notFound();
  const related = await relatedMedicines(lang, m);
  const facts: [string, string][] = [[t.generic, m.generic], [t.company, m.company], [t.form, MED_FORMS[m.form]?.[lang] ?? ""], ...(m.strength ? [[t.strength, m.strength] as [string, string]] : []), [t.pack, m.pack], [t.cat, MED_CATEGORIES[m.category]?.[lang] ?? ""]];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <Link href="/medicine#shop" className="inline-flex min-h-11 items-center text-[0.95rem] text-primary-ink underline-offset-4 hover:underline">{t.back}</Link>
      <div className="mt-4 grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <MedPhoto m={m} lang={lang} className="aspect-square rounded-card border border-border" />
        <div>
          {m.rx && <p className="mb-3 w-fit rounded-full border border-border px-3 text-sm text-muted">{rxLabel[lang]}</p>}
          <h1 className="font-heading text-3xl font-medium leading-tight sm:text-4xl">{m.name}{m.strength ? ` ${m.strength}` : ""}</h1>
          <p className="mt-1 text-lg text-muted">{m.generic}</p>
          <p className="mt-5 flex items-baseline gap-3">
            <span className="font-heading text-3xl font-medium">{taka(lang, m.price)}</span>
            <span className="text-muted">/ {m.pack}</span>
          </p>
          {m.mrp != null && m.mrp > m.price && <p className="text-[0.95rem] text-muted">{t.mrp}: <span className="line-through">{taka(lang, m.mrp)}</span></p>}
          <div className="mt-5"><AddToCart id={m.id} lang={lang} inStock={m.inStock} big /></div>
          <p className="mt-3 text-[0.95rem] text-muted">{t.cod}</p>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-5">
            {facts.map(([k, val]) => (<div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="mt-0.5 font-medium">{val}</dd></div>))}
          </dl>
        </div>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <Block title={t.about} text={m.description} />
          <Block title={t.usage} text={m.usage} />
          <Block title={t.warn} text={m.warnings} />
          <p className="border-t border-border pt-5 text-[0.95rem] text-muted">{t.advice}</p>
        </div>
        {m.rx && (
          <aside className="h-fit rounded-card bg-primary-soft px-6 py-6">
            <p className="font-heading text-lg font-medium">{t.rxT}</p>
            <p className="mt-1 text-[0.95rem] leading-relaxed text-text/80">{t.rxD}</p>
          </aside>
        )}
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-heading text-2xl font-medium">{t.related}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">{related.map((r) => <MedicineCard key={r.id} m={r} lang={lang} />)}</ul>
        </section>
      )}
      <CartBar lang={lang} />
    </div>
  );
}
