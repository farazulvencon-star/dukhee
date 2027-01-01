import Link from "next/link";
import CampMap, { type MapPoint } from "./CampMap";
import { campState, dhakaNow, listCamps, type Camp } from "@/lib/camps";
import { CAMP_STATE, CAMP_TYPES, campDay, campMonth, campTime, campWhen } from "@/lib/campFormat";
import { districtLabel, isDistrict } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/*
 * /medical-camps-এর "ক্যাম্পের তালিকা": জেলা বাছাই (যেসব জেলায় ক্যাম্প আছে), ম্যাপ, তারিখের ক্রমে আসন্ন ক্যাম্প (০১, ০২…),
 * নিচে আগের ক্যাম্প। প্রতিটিতে চাপলে /medical-camps/[slug]। ক্যাম্প না থাকলে সৎ লেখা — বানানো ক্যাম্প নয়।
 */
const T = {
  en: { title: "Our medical camps", sub: "In date order. Tap a camp to see the full details and the map.", all: "All districts", up: "Upcoming camps", past: "Earlier camps",
    none: "No camp has been announced yet.", noneD: "No camp in this district yet.", noneSub: "Want one in your area? Ask for a camp with the form below.", ask: "Ask for a camp", details: "See details", map: "Camps on the map", error: "The camp list could not be loaded right now." },
  bn: { title: "আমাদের মেডিকেল ক্যাম্প", sub: "তারিখের ক্রমে সাজানো। যেকোনো ক্যাম্পে চাপলে পুরো বিস্তারিত আর ম্যাপ দেখবেন।", all: "সব জেলা", up: "আসন্ন ক্যাম্প", past: "আগের ক্যাম্প",
    none: "এখনো কোনো ক্যাম্প ঘোষণা হয়নি।", noneD: "এই জেলায় এখনো কোনো ক্যাম্প নেই।", noneSub: "আপনার এলাকায় চান? নিচের ফর্মে ক্যাম্পের অনুরোধ করুন।", ask: "ক্যাম্প চাই", details: "বিস্তারিত দেখুন", map: "ম্যাপে ক্যাম্প", error: "এখন ক্যাম্পের তালিকা আনা গেল না।" },
};

function Row({ c, i, lang, now, past }: { c: Camp; i: number; lang: Lang; now: string; past?: boolean }) {
  const st = campState(c, now);
  const where = [c.venue, c.area, districtLabel(c.district, lang)].filter(Boolean).join(", ");
  return (
    <li>
      <Link href={`/medical-camps/${c.slug}`} className="group grid grid-cols-[auto_1fr] items-center gap-4 py-5 transition sm:grid-cols-[3rem_5rem_1fr_auto] sm:gap-6">
        <span className="hidden font-heading text-sm text-muted sm:block">{num(lang, String(i + 1).padStart(2, "0"))}</span>
        <span className={cn("grid w-16 place-items-center rounded-card border py-2 text-center sm:w-20", past || st === "cancelled" ? "border-border text-muted" : "border-primary/40 bg-primary-soft/60 text-primary-ink")}>
          <span className="font-heading text-2xl font-medium leading-none">{campDay(lang, c.start)}</span>
          <span className="mt-1 text-sm">{campMonth(lang, c.start)}</span>
        </span>
        <span className="col-start-2 min-w-0 sm:col-start-3">
          <span className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-primary-ink">{CAMP_TYPES[c.type]?.[lang]}</span>
            {st !== "upcoming" && <span className={cn("rounded-full border px-2", st === "live" ? "border-primary-ink text-primary-ink" : "border-border text-muted")}>{CAMP_STATE[st][lang]}</span>}
          </span>
          <span className={cn("mt-0.5 block text-lg font-medium leading-snug group-hover:text-primary-ink", st === "cancelled" && "text-muted line-through")}>{c.title}</span>
          <span className="mt-0.5 block text-[0.95rem] text-muted">{where}</span>
          <span className="block text-[0.95rem] text-muted">{c.start.slice(0, 10) === c.end.slice(0, 10) ? `${campTime(lang, c.start)} – ${campTime(lang, c.end)}` : campWhen(lang, c.start, c.end)}</span>
        </span>
        <span className="col-start-2 text-[0.95rem] font-medium text-primary-ink underline-offset-4 group-hover:underline sm:col-start-4">{T[lang].details}</span>
      </Link>
    </li>
  );
}

export default async function CampsSection({ lang, district }: { lang: Lang; district: string }) {
  const t = T[lang];
  const d = isDistrict(district) ? district : null;
  const res = await listCamps(lang, d);
  const now = dhakaNow();
  const shown = res.ok ? (res.upcoming.length ? res.upcoming : res.past) : [];
  const points: MapPoint[] = shown.filter((c) => c.lat != null && c.lng != null).map((c) => ({
    id: c.id, lat: c.lat!, lng: c.lng!, title: c.title, sub: `${campWhen(lang, c.start, c.end)} · ${c.venue}`, href: `/medical-camps/${c.slug}`, muted: campState(c, now) !== "upcoming" && campState(c, now) !== "live",
  }));

  return (
    <section data-no-reveal id="camps" className="mx-auto max-w-6xl scroll-mt-32 px-4 py-14">
      <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{t.title}</h2>
      <p data-reveal className="mt-1 text-muted">{t.sub}</p>

      {res.ok && res.districts.length > 1 && (
        <nav className="-mx-4 mt-6 overflow-x-auto px-4" aria-label={t.all}>
          <ul className="flex w-max gap-2">
            {[null, ...res.districts].map((x) => (
              <li key={x ?? "all"}>
                <Link href={x ? `/medical-camps?district=${encodeURIComponent(x)}#camps` : "/medical-camps#camps"} aria-current={d === x ? "page" : undefined}
                  className={cn("inline-flex min-h-11 items-center rounded-full border px-4 text-[0.95rem] transition", d === x ? "border-primary-ink bg-primary-ink text-surface" : "border-border bg-surface hover:border-primary-ink")}>
                  {x ? districtLabel(x, lang) : t.all}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {!res.ok ? (
        <p className="mt-8 text-muted">{t.error}</p>
      ) : res.upcoming.length === 0 && res.past.length === 0 ? (
        <div data-reveal className="mt-8 rounded-card border border-dashed border-border bg-surface px-6 py-8">
          <p className="font-medium">{d ? t.noneD : t.none}</p>
          <p className="mt-1 text-muted">{t.noneSub}</p>
          <a href="#request" className="mt-4 inline-flex min-h-11 items-center rounded-full border border-primary-ink/30 px-5 font-medium text-primary-ink hover:border-primary-ink">{t.ask}</a>
        </div>
      ) : (
        <>
          {points.length > 0 && (
            <div data-reveal="rise" className="mt-8">
              <CampMap points={points} detailLabel={t.details} />
            </div>
          )}
          <div className="mt-10">
            <h3 className="font-heading text-xl font-medium">{t.up}</h3>
            {res.upcoming.length ? (
              <ul data-stagger className="mt-3 divide-y divide-border border-y border-border">{res.upcoming.map((c, i) => <Row key={c.id} c={c} i={i} lang={lang} now={now} />)}</ul>
            ) : (
              <p className="mt-3 border-y border-border py-5 text-muted">{d ? t.noneD : t.none} {t.noneSub}</p>
            )}
          </div>
          {res.past.length > 0 && (
            <div className="mt-12">
              <h3 className="font-heading text-xl font-medium">{t.past}</h3>
              <ul data-stagger className="mt-3 divide-y divide-border border-y border-border">{res.past.map((c, i) => <Row key={c.id} c={c} i={i} lang={lang} now={now} past />)}</ul>
            </div>
          )}
        </>
      )}
    </section>
  );
}
