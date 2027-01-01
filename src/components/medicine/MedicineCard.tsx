import Link from "next/link";
import AddToCart from "./AddToCart";
import type { MedicineCard as M } from "@/lib/medicines";
import { MED_FORMS, taka } from "@/lib/medicineMeta";
import type { Lang } from "@/lib/i18n";

// ওষুধের কার্ড: ছবি (না থাকলে শুধু ধরনের লেখা), নাম, জেনেরিক, কোম্পানি, প্যাক, দাম, কার্টে যোগ। আইকন নেই।
export const rxLabel = { en: "Prescription needed", bn: "প্রেসক্রিপশন লাগবে" };

export function MedPhoto({ m, lang, className }: { m: M; lang: Lang; className?: string }) {
  return (
    <div className={`grid place-items-center overflow-hidden bg-background ${className ?? ""}`}>
      {m.hasPhoto
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={`/api/medicine-photo/${m.id}`} alt={m.name} loading="lazy" className="h-full w-full object-contain p-4" />
        : <span className="font-heading text-sm tracking-wide text-muted">{MED_FORMS[m.form]?.[lang] ?? ""}</span>}
    </div>
  );
}

export default function MedicineCard({ m, lang }: { m: M; lang: Lang }) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-card border border-border bg-surface transition hover:border-primary/50 hover:shadow-soft">
      <MedPhoto m={m} lang={lang} className="aspect-[4/3] border-b border-border" />
      <div className="flex flex-1 flex-col p-4">
        {m.rx && <p className="mb-2 w-fit rounded-full border border-border px-2.5 text-sm text-muted">{rxLabel[lang]}</p>}
        <Link href={`/medicine/${m.slug}`} className="font-medium leading-snug after:absolute after:inset-0 group-hover:text-primary-ink">
          {m.name}{m.strength ? ` ${m.strength}` : ""}
        </Link>
        <p className="mt-0.5 text-[0.95rem] text-muted">{m.generic}</p>
        <p className="text-sm text-muted">{m.company} · {m.pack}</p>
        <div className="mt-auto pt-4">
          <p className="flex items-baseline gap-2">
            <span className="font-heading text-lg font-medium">{taka(lang, m.price)}</span>
            {m.mrp != null && m.mrp > m.price && <span className="text-sm text-muted line-through">{taka(lang, m.mrp)}</span>}
          </p>
          <div className="relative z-10 mt-3"><AddToCart id={m.id} lang={lang} inStock={m.inStock} /></div>
        </div>
      </div>
    </li>
  );
}
