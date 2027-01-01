import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CampMap from "@/components/camps/CampMap";
import { ShareBox } from "@/components/articles/ArticleActions";
import { getLang } from "@/lib/lang";
import { campState, getCamp } from "@/lib/camps";
import { CAMP_STATE, CAMP_TYPES, campDate, campTime, campWhen } from "@/lib/campFormat";
import { districtLabel } from "@/lib/districts";
import { num, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/*
 * একটা ক্যাম্পের বিস্তারিত — নার্স পাতার নকশা: হালকা টিল মাথা, তিনটা তথ্য (কবে, কখন, কোথায়), ম্যাপ + Google Maps লিংক,
 * কী কী সেবা / কোন ডাক্তার / সাথে কী আনবেন (নম্বর দেওয়া সারি), বিস্তারিত, আয়োজক, শেয়ার, শেষে "আপনার এলাকায় ক্যাম্প চান?"।
 * সব তথ্য অ্যাডমিন যা দেবেন তাই — কিছু বানানো নয়; যে অংশের তথ্য নেই সেটা দেখায় না।
 */
type P = { params: Promise<{ slug: string }> };
const T = {
  en: { back: "← All camps", when: "Date", time: "Time", where: "Place", map: "Location", open: "Open in Google Maps", noMap: "The exact location will be added soon. Use the address above.",
    services: "Services at the camp", doctors: "Doctors at the camp", bring: "Please bring", about: "About this camp", org: "Organised with", free: "Check-up and advice at the camp are free.",
    cancelled: "This camp has been cancelled.", done: "This camp has finished.", live: "This camp is happening now.", askT: "Want a camp in your area too?", askS: "Schools, mosques, clubs and unions can ask for a free camp.", ask: "Ask for a camp",
    emergency: "The camp is not for emergencies. In an emergency call 999." },
  bn: { back: "← সব ক্যাম্প", when: "তারিখ", time: "সময়", where: "জায়গা", map: "কোথায়", open: "Google Maps-এ খুলুন", noMap: "ঠিক অবস্থান শীঘ্রই যোগ হবে। উপরের ঠিকানা দেখে আসুন।",
    services: "ক্যাম্পে যা যা হবে", doctors: "যে ডাক্তাররা থাকবেন", bring: "সাথে আনবেন", about: "ক্যাম্পের কথা", org: "সহযোগী আয়োজক", free: "ক্যাম্পে চেকআপ আর পরামর্শ বিনামূল্যে।",
    cancelled: "এই ক্যাম্প বাতিল হয়েছে।", done: "এই ক্যাম্প শেষ হয়েছে।", live: "এই ক্যাম্প এখন চলছে।", askT: "আপনার এলাকাতেও ক্যাম্প চান?", askS: "স্কুল, মসজিদ, ক্লাব বা ইউনিয়ন ফ্রি ক্যাম্পের অনুরোধ করতে পারে।", ask: "ক্যাম্প চাই",
    emergency: "ক্যাম্প জরুরি চিকিৎসার জন্য নয়। জরুরি হলে ৯৯৯-এ ফোন করুন।" },
};

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const lang = await getLang();
  const c = await getCamp(lang, (await params).slug);
  return c ? { title: c.title, description: `${campWhen(lang, c.start, c.end)} · ${c.venue}, ${districtLabel(c.district, lang)}` } : { title: "Not found" };
}

function Numbered({ title, items, lang }: { title: string; items: string[]; lang: Lang }) {
  if (!items.length) return null;
  return (
    <div>
      <h2 data-reveal className="font-heading text-xl font-medium sm:text-2xl">{title}</h2>
      <ol data-stagger className="mt-4 divide-y divide-border border-y border-border">
        {items.map((x, i) => (
          <li key={i} className="flex gap-5 py-4"><span className="font-heading text-sm text-primary-ink">{num(lang, String(i + 1).padStart(2, "0"))}</span><span>{x}</span></li>
        ))}
      </ol>
    </div>
  );
}

export default async function CampPage({ params }: P) {
  const lang = await getLang();
  const t = T[lang];
  const c = await getCamp(lang, (await params).slug);
  if (!c) notFound();
  const st = campState(c);
  const place = [c.venue, c.area, districtLabel(c.district, lang)].filter(Boolean).join(", ");
  const sameDay = c.start.slice(0, 10) === c.end.slice(0, 10);
  const facts: [string, string][] = [
    [t.when, sameDay ? campDate(lang, c.start) : `${campDate(lang, c.start)} – ${campDate(lang, c.end)}`],
    [t.time, `${campTime(lang, c.start)} – ${campTime(lang, c.end)}`],
    [t.where, place],
  ];
  const gmaps = c.lat != null && c.lng != null ? `https://www.google.com/maps/search/?api=1&query=${c.lat},${c.lng}` : null;
  const notice = st === "cancelled" ? t.cancelled : st === "done" ? t.done : st === "live" ? t.live : null;

  return (
    <div>
      <section className="border-b border-border bg-[linear-gradient(180deg,var(--color-primary-soft)_0%,var(--color-surface)_100%)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <Link href="/medical-camps#camps" className="inline-flex min-h-11 items-center text-[0.95rem] text-primary-ink underline-offset-4 hover:underline">{t.back}</Link>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm tracking-wide text-primary-ink">
            {CAMP_TYPES[c.type]?.[lang]}
            <span className={cn("rounded-full border px-2", st === "upcoming" || st === "live" ? "border-primary-ink/40" : "border-border text-muted")}>{CAMP_STATE[st][lang]}</span>
          </p>
          <h1 className={cn("mt-3 max-w-3xl font-heading text-4xl font-medium leading-tight tracking-tight sm:text-5xl", st === "cancelled" && "text-muted")}>{c.title}</h1>
          {notice && <p className="mt-4 w-fit rounded-btn border border-border bg-surface px-4 py-2 font-medium">{notice}</p>}
          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            {facts.map(([k, v]) => (
              <div key={k} className="border-t border-border pt-4"><dt className="font-heading text-sm text-primary-ink">{k}</dt><dd className="mt-1 text-[0.95rem] text-text/85">{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section data-no-reveal className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 data-reveal className="font-heading text-xl font-medium sm:text-2xl">{t.map}</h2>
            <p data-reveal className="mt-1 text-muted">{[c.venue, c.address, c.area, districtLabel(c.district, lang)].filter(Boolean).join(", ")}</p>
            <div data-reveal="rise" className="mt-5">
              {c.lat != null && c.lng != null
                ? <CampMap points={[{ id: c.id, lat: c.lat, lng: c.lng, title: c.title, sub: c.venue }]} />
                : <p className="rounded-card border border-dashed border-border bg-surface px-6 py-8 text-muted">{t.noMap}</p>}
            </div>
            {gmaps && <a href={gmaps} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center rounded-full border border-primary-ink/30 px-5 font-medium text-primary-ink hover:border-primary-ink">{t.open}</a>}
          </div>
          <div className="space-y-6">
            <div data-reveal className="rounded-card bg-primary-soft px-6 py-6">
              <p className="font-heading text-lg font-medium">{t.free}</p>
              <p className="mt-1 text-[0.95rem] text-text/75">{t.emergency}</p>
            </div>
            {c.organizer && <div data-reveal className="border-t border-border pt-4"><p className="text-sm text-muted">{t.org}</p><p className="mt-1 font-medium">{c.organizer}</p></div>}
            <div data-reveal className="border-t border-border pt-4"><ShareBox lang={lang} title={c.title} /></div>
          </div>
        </div>
      </section>

      {(c.services.length > 0 || c.doctors.length > 0 || c.bring.length > 0 || c.description || c.result) && (
        <section data-no-reveal className="border-t border-border bg-surface">
          <div className="mx-auto max-w-6xl space-y-12 px-4 py-14">
            {c.result && st === "done" && <p data-reveal className="rounded-card border border-border px-6 py-5 text-lg">{c.result}</p>}
            <Numbered title={t.services} items={c.services} lang={lang} />
            <Numbered title={t.doctors} items={c.doctors} lang={lang} />
            <Numbered title={t.bring} items={c.bring} lang={lang} />
            {c.description && (
              <div>
                <h2 data-reveal className="font-heading text-xl font-medium sm:text-2xl">{t.about}</h2>
                <div data-reveal className="mt-4 max-w-3xl space-y-3 leading-relaxed text-text/85">{c.description.split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}</div>
              </div>
            )}
          </div>
        </section>
      )}

      <section data-no-reveal className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div data-reveal="rise" className="flex flex-col gap-4 rounded-card bg-primary-soft px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div><p className="font-heading text-lg font-medium">{t.askT}</p><p className="mt-1 text-[0.95rem] text-text/75">{t.askS}</p></div>
            <Link href="/medical-camps#request" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-surface px-7 font-medium text-primary-ink transition hover:bg-primary-ink hover:text-surface">{t.ask}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
