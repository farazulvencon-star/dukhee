import { Search, MapPin } from "lucide-react";

export default function SearchBox() {
  return (
    <section className="relative z-20 mx-auto -mt-10 max-w-4xl px-4">
      <form action="/doctors" method="get" className="grid gap-3 rounded-2xl bg-white p-4 shadow-xl shadow-brand/10 sm:grid-cols-[1fr_1fr_auto]">
        <label className="flex items-center gap-2 rounded-xl border border-black/10 px-3 focus-within:border-brand">
          <Search className="h-5 w-5 text-brand" aria-hidden />
          <input name="q" placeholder="ডাক্তার, বিশেষজ্ঞতা বা হাসপাতাল" className="h-12 w-full bg-transparent outline-none" aria-label="কী খুঁজছেন" />
        </label>
        <label className="flex items-center gap-2 rounded-xl border border-black/10 px-3 focus-within:border-brand">
          <MapPin className="h-5 w-5 text-leaf" aria-hidden />
          <input name="district" placeholder="জেলা (যেমন: ঢাকা)" className="h-12 w-full bg-transparent outline-none" aria-label="জেলা" />
        </label>
        <button type="submit" className="h-12 rounded-xl bg-brand px-6 font-semibold text-white transition hover:bg-brand-dark">খুঁজুন</button>
      </form>
    </section>
  );
}
