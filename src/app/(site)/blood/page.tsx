import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { CircleCheck, Droplet, Lock, SearchX, UserPlus, WifiOff } from "lucide-react";
import { LocationPicker, type FilterState } from "@/components/doctors/DoctorFilters";
import { AskButton, BloodAskProvider } from "@/components/blood/BloodAsk";
import DonorCard from "@/components/blood/DonorCard";
import DonorQuotes from "@/components/blood/DonorQuotes";
import { getLang } from "@/lib/lang";
import { getCurrentUser } from "@/lib/auth";
import { bloodGroups, canReceiveFrom, daysUntilEligible, isBloodGroup, type BloodGroup } from "@/lib/blood";
import { getMyDonor, searchDonors, type Donor, type DonorResult } from "@/lib/donors";
import { filterSampleDonors, type SampleDonor } from "@/content/sampleDonors";
import { districtLabel, isDistrict, LOCATION_COOKIE } from "@/lib/districts";
import { num } from "@/lib/i18n";
import { cn } from "@/lib/cn";

const T = {
  en: {
    metaTitle: "Blood Donors", metaDesc: "Find blood donors near you by blood group. Donors’ numbers are never shown — the Dukhee team calls donors and connects you. Register as a blood donor.",
    title: "Blood donors", sub: "Find a donor near you, or ask our team — we call the donor for you.", ask: "Which blood group do you need?", groupL: "Blood group", areaL: "Area", all: "All groups", results: "Donors", tabAll: "All", tabNow: "Can give now", prev: "Previous page", next: "Next page", pagesL: "Pages",
    private: "Donors’ numbers are never shown — our team calls the donor and connects you.",
    readyH: (n: string) => `Can give now · ${n}`, waitH: (n: string) => `Can give later · ${n}`,
    inArea: (d: string) => `in ${d}`, allBd: "in Bangladesh",
    want: (g: string) => (g ? `Need ${g} blood? Ask our team` : "Need blood? Ask our team"), wantShort: (g: string) => (g ? `Need ${g} blood` : "Need blood"),
    wantText: "Not sure whom to choose? Send one request — we will call the right donors for you.",
    compat: (g: string) => `${g} patients can also take:`,
    widened: (d: string) => `No donor in ${d} yet — showing other districts.`,
    sampleNote: "Real donors are joining. These are sample cards — not real people.",
    noneTitle: "No donor found here yet", noneText: "Send a request — our team will search wider and call you.",
    errTitle: "The donor list could not load", errText: "Please try again in a little while. If it is urgent, contact the hospital’s blood bank.",
    stats: (n: string, a: string) => `${n} donor${n === "1" ? "" : "s"} · ${a} can give now`,
    giveTitle: "Become a blood donor", become: "Register as donor", myDonor: "My donor details",
    who: ["Age 18–60", "Weight 50 kg+", "Healthy today", "3 months since last time"],
    how: ["You send a request", "We call donors near you", "We connect you when one agrees"],
  },
  bn: {
    metaTitle: "রক্তদাতা — রক্ত লাগলে বা রক্ত দিতে", metaDesc: "গ্রুপ আর এলাকা দিয়ে কাছের রক্তদাতা খুঁজুন। রক্তদাতার নম্বর কখনো দেখানো হয় না — দূঃখি টিম রক্তদাতাকে ফোন করে যোগাযোগ করিয়ে দেয়। রক্তদাতা হিসেবে নাম লেখান।",
    title: "রক্তদাতা", sub: "কাছের রক্তদাতা খুঁজুন, বা টিমকে জানান — আমরাই রক্তদাতাকে ফোন করি।", ask: "কোন গ্রুপের রক্ত লাগবে?", groupL: "রক্তের গ্রুপ", areaL: "এলাকা", all: "সব গ্রুপ", results: "রক্তদাতা", tabAll: "সবাই", tabNow: "এখন দিতে পারবেন", prev: "আগের পাতা", next: "পরের পাতা", pagesL: "পাতা",
    private: "রক্তদাতার নম্বর দেখানো হয় না — আমাদের টিম রক্তদাতাকে ফোন করে যোগাযোগ করিয়ে দেয়।",
    readyH: (n: string) => `এখন দিতে পারবেন · ${n} জন`, waitH: (n: string) => `কিছুদিন পর পারবেন · ${n} জন`,
    inArea: (d: string) => `${d}-এ`, allBd: "সারা দেশে",
    want: (g: string) => (g ? `${g} রক্ত লাগবে? টিমকে জানান` : "রক্ত লাগবে? টিমকে জানান"), wantShort: (g: string) => (g ? `${g} রক্ত চাই` : "রক্ত চাই"),
    wantText: "কাকে বাছবেন বুঝতে পারছেন না? একটা অনুরোধ পাঠান — আমরাই ঠিক রক্তদাতাদের ফোন করব।",
    compat: (g: string) => `${g} রোগী এগুলোও নিতে পারেন:`,
    widened: (d: string) => `${d}-এ এখনো রক্তদাতা নেই — অন্য জেলার দেখানো হচ্ছে।`,
    sampleNote: "আসল রক্তদাতারা নাম লেখাচ্ছেন। এগুলো নমুনা কার্ড — আসল মানুষ নন।",
    noneTitle: "এখানে এখনো রক্তদাতা নেই", noneText: "অনুরোধ পাঠান — আমাদের টিম আরও খুঁজে আপনাকে ফোন করবে।",
    errTitle: "রক্তদাতার তালিকা আনা গেল না", errText: "একটু পরে আবার চেষ্টা করুন। খুব জরুরি হলে হাসপাতালের ব্লাড ব্যাংকে খোঁজ নিন।",
    stats: (n: string, a: string) => `${n} জন রক্তদাতা · এখন দিতে পারবেন ${a} জন`,
    giveTitle: "রক্তদাতা হোন", become: "রক্তদাতা হিসেবে নাম লেখান", myDonor: "আমার রক্তদাতা তথ্য",
    who: ["বয়স ১৮–৬০", "ওজন ৫০ কেজি+", "আজ সুস্থ", "শেষবারের পর ৩ মাস"],
    how: ["আপনি অনুরোধ পাঠান", "আমরা কাছের রক্তদাতাদের ফোন করি", "কেউ রাজি হলে যোগাযোগ করিয়ে দিই"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.metaTitle, description: t.metaDesc };
}

type SP = Promise<Record<string, string | string[] | undefined>>;
const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

/*
 * রক্তদাতা পাতা (২০২৭-০১-০১ হালকা নকশা: পাতলা বর্ডার, হালকা ফন্ট, সব তথ্য এক জায়গায়) — সহজ ধাপ: (১) গ্রুপ বাছুন (বড় ৮টি বোতাম) + এলাকা → (২) "এখন দিতে পারবেন" তালিকা,
 * প্রতিটিতে "অনুরোধ" (পপ-আপ ফর্ম) → (৩) কাউকে না বাছলে একটাই "রক্ত চাই" অনুরোধ। নিচে রক্তদাতা হওয়ার আহ্বান।
 */
export default async function BloodPage({ searchParams }: { searchParams: SP }) {
  const lang = await getLang();
  const t = T[lang];
  const bn = lang === "bn";
  const sp = await searchParams;

  const group = isBloodGroup(str(sp.group)) ? str(sp.group) : "";
  const dParam = str(sp.district);
  const remembered = decodeURIComponent((await cookies()).get(LOCATION_COOKIE)?.value ?? "");
  const district = dParam === "all" ? null : isDistrict(dParam) ? dParam : isDistrict(remembered) ? remembered : null;

  const nowOnly = str(sp.now) === "1";
  const page = Math.max(1, Math.trunc(Number(str(sp.page)) || 1));
  const PER = 9; // কম্পিউটারে ৩ সারি × ৩ — রক্তদাতা যত বাড়ুক, পাতা লম্বা হয় না
  const input = { group: group ? (group as BloodGroup) : null, near: district, availableOnly: nowOnly, page, perPage: PER };
  let res: DonorResult = await searchDonors({ ...input, district });
  let widened = false;
  if (res.ok && res.matched === 0 && district && res.total > 0) {
    const wider = await searchDonors({ ...input, district: null });
    if (wider.ok && wider.matched) { res = wider; widened = true; }
  }
  const samples = res.ok && res.total === 0;
  const sample = samples ? filterSampleDonors({ group, district, availableOnly: false }) : null;
  if (sample?.widened) widened = true;
  // এই খোঁজে মোট কতজন আর এখন কতজন পারবেন (ট্যাবের সংখ্যা), আর এই পাতার তালিকা
  const sampleNow = sample ? sample.list.filter((d) => daysUntilEligible(d.last_donated) === 0) : [];
  const matched = sample ? sample.list.length : res.ok ? res.matched : 0;
  const matchedNow = sample ? sampleNow.length : res.ok ? res.matchedNow : 0;
  const shown = nowOnly ? matchedNow : matched;
  const pages = Math.max(1, Math.ceil(shown / PER));
  const list: (Donor | SampleDonor)[] = sample
    ? (nowOnly ? sampleNow : sample.list).slice((page - 1) * PER, page * PER)
    : res.ok ? res.donors : [];

  const user = await getCurrentUser();
  const me = user ? await getMyDonor(user.id) : null;

  const state: FilterState = { q: "", district: district ?? "all", group, sort: "" };
  const qs = (patch: Record<string, string>) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({ district: dParam, group, now: nowOnly ? "1" : "", ...patch })) if (v) p.set(k, v);
    const s = p.toString();
    return `/blood${s ? `?${s}` : ""}`;
  };
  const place = district ? districtLabel(district, lang) : null;
  const where = widened || !place ? t.allBd : t.inArea(place);
  const card = (d: Donor | SampleDonor) =>
    sample
      ? <DonorCard d={d} lang={lang} sample displayName={bn ? (d as SampleDonor).name_bn : d.name} areaLabel={bn ? (d as SampleDonor).area_bn : d.area} />
      : <DonorCard d={d} lang={lang} />;

  return (
    <BloodAskProvider lang={lang} group={group} district={district}>
      <div className="mx-auto max-w-6xl px-4 pb-28 pt-6 sm:pt-10">
        {/* মাথা: ছোট শিরোনাম আর এক লাইন */}
        <header className="max-w-2xl">
          <h1 className="font-heading text-2xl font-medium tracking-tight text-text sm:text-3xl">{t.title}</h1>
          <p className="mt-1.5 text-muted">{t.sub}</p>
        </header>

        {/* ১. খোঁজা: গ্রুপ আর এলাকা, এক কার্ডে */}
        <section data-no-reveal className="mt-5 rounded-card border border-border bg-surface p-4 sm:mt-6 sm:p-6">
          <div className="grid gap-5 md:grid-cols-[1fr_17rem] md:gap-8">
            <div>
              <h2 className="text-sm font-medium text-muted">{t.ask}</h2>
              <nav aria-label={t.ask} className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-8">
                {bloodGroups.map((g) => {
                  const on = group === g;
                  return (
                    <Link key={g} href={qs({ group: on ? "" : g })} scroll={false} aria-current={on ? "page" : undefined}
                      className={cn("grid h-12 place-items-center rounded-btn border text-lg font-semibold transition sm:h-14", on ? "border-emergency bg-emergency text-surface" : "border-border bg-surface text-emergency hover:border-emergency/40 hover:bg-emergency-soft")}>
                      {g}
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div>
              <h2 className="text-sm font-medium text-muted">{t.areaL}</h2>
              <div className="mt-2.5"><LocationPicker lang={lang} state={state} path="/blood" /></div>
            </div>
          </div>
          <p className="mt-4 flex items-start gap-2 border-t border-border pt-4 text-sm text-muted"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {t.private}</p>
        </section>

        {/* ২. "রক্ত চাই" — তালিকার উপরে সরু এক সারি, তালিকার জায়গা নেয় না */}
        {res.ok && (
          <section className="mt-6 hidden gap-5 rounded-card border border-border bg-surface p-4 sm:flex sm:items-center sm:px-6">
            <span aria-hidden className="hidden h-10 w-10 shrink-0 place-items-center rounded-full bg-emergency-soft text-emergency sm:grid"><Droplet className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1">
              <p className="font-medium">{t.want(group)}</p>
              <p className="text-sm text-muted">{t.wantText}</p>
              {group && canReceiveFrom[group as BloodGroup].length > 1 && (
                <p className="mt-2 flex flex-wrap items-center gap-1.5 text-sm text-muted">
                  {t.compat(group)}
                  {canReceiveFrom[group as BloodGroup].filter((g) => g !== group).map((g) => (
                    <Link key={g} href={qs({ group: g })} scroll={false} className="inline-flex min-h-8 items-center rounded-full border border-border px-2.5 font-medium text-emergency hover:border-emergency/40 hover:bg-emergency-soft">{g}</Link>
                  ))}
                </p>
              )}
            </div>
            <AskButton group={group} className="hidden min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-emergency px-6 font-medium text-surface transition hover:bg-emergency-hover lg:inline-flex"><Droplet className="h-5 w-5" aria-hidden /> {t.wantShort(group)}</AskButton>
          </section>
        )}

        {/* ৩. তালিকা — অনেক রক্তদাতার জন্য: ট্যাব, ঘন কার্ড (কম্পিউটারে এক সারিতে ৩টি), পাতা ভাগ */}
        <section id="donors" data-no-reveal aria-live="polite" className="mt-8 scroll-mt-40">
          {!res.ok ? (
            <StateBox icon={<WifiOff className="h-7 w-7" aria-hidden />} title={t.errTitle} text={t.errText} />
          ) : (
            <>
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-border">
                <h2 className="pb-3 font-heading text-lg font-medium">
                  {t.results} <span className="text-muted">· {where}</span>
                </h2>
                <nav aria-label={t.results} className="-mb-px flex gap-5 text-[0.95rem]">
                  {[{ on: !nowOnly, label: t.tabAll, n: matched, href: qs({ now: "" }) }, { on: nowOnly, label: t.tabNow, n: matchedNow, href: qs({ now: "1" }) }].map((x) => (
                    <Link key={x.label} href={x.href} scroll={false} aria-current={x.on ? "page" : undefined}
                      className={cn("flex min-h-11 items-center gap-1.5 border-b-2 pb-2.5 transition", x.on ? "border-emergency font-medium text-text" : "border-transparent text-muted hover:text-text")}>
                      {x.label} <span className={cn("rounded-full px-2 text-xs leading-5", x.on ? "bg-emergency-soft text-emergency" : "bg-background text-muted")}>{num(lang, x.n)}</span>
                    </Link>
                  ))}
                </nav>
              </div>
              {(samples || (widened && place)) && (
                <p className="mt-3 text-sm text-muted">{[samples && t.sampleNote, widened && place && t.widened(place)].filter(Boolean).join(" ")}</p>
              )}

              {list.length === 0 ? (
                <div className="mt-5">
                  <StateBox icon={<SearchX className="h-7 w-7" aria-hidden />} title={t.noneTitle} text={t.noneText}>
                    <AskButton group={group} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-emergency px-6 font-medium text-surface hover:bg-emergency-hover"><Droplet className="h-5 w-5" aria-hidden /> {t.wantShort(group)}</AskButton>
                  </StateBox>
                </div>
              ) : (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{list.map((d) => <li key={d.id} className="flex min-w-0">{card(d)}</li>)}</ul>
              )}

              {pages > 1 && (() => {
                // পাতার নম্বর: ১ … ৪ ৫ ৬ … ২০ — অনেক পাতা হলেও এক লাইনে
                const cur = Math.min(page, pages);
                const nums = [...new Set([1, cur - 1, cur, cur + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((x, y) => x - y);
                const go = (n: number) => `${qs({ page: n > 1 ? String(n) : "" })}#donors`;
                const arrow = "grid h-11 w-11 place-items-center rounded-full border border-border bg-surface text-lg";
                return (
                  <nav aria-label={t.pagesL} className="mt-6 flex flex-wrap items-center justify-center gap-1.5 text-[0.95rem]">
                    {cur > 1 ? <Link href={go(cur - 1)} aria-label={t.prev} className={cn(arrow, "hover:border-emergency/40")}>‹</Link> : <span aria-hidden className={cn(arrow, "text-muted/40")}>‹</span>}
                    {nums.map((n, i) => (
                      <span key={n} className="flex items-center gap-1.5">
                        {i > 0 && n - nums[i - 1] > 1 && <span aria-hidden className="px-1 text-muted">…</span>}
                        <Link href={go(n)} aria-current={n === cur ? "page" : undefined}
                          className={cn("grid h-11 min-w-11 place-items-center rounded-full px-2", n === cur ? "bg-emergency font-medium text-surface" : "text-muted hover:bg-emergency-soft hover:text-emergency")}>
                          {num(lang, n)}
                        </Link>
                      </span>
                    ))}
                    {cur < pages ? <Link href={go(cur + 1)} aria-label={t.next} className={cn(arrow, "hover:border-emergency/40")}>›</Link> : <span aria-hidden className={cn(arrow, "text-muted/40")}>›</span>}
                  </nav>
                );
              })()}

              {/* কীভাবে কাজ করে — ছোট করে, তালিকার নিচে */}
              <ol className="mt-8 grid gap-2 text-sm text-muted sm:grid-cols-3">
                {t.how.map((s, i) => (
                  <li key={s} className="flex items-center gap-2.5 rounded-btn bg-surface px-3 py-2.5 ring-1 ring-border"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-background text-xs font-medium text-text">{num(lang, i + 1)}</span>{s}</li>
                ))}
              </ol>
            </>
          )}
        </section>

        {/* রক্তদাতা হোন */}
        <section className="mt-12 grid gap-6 rounded-card border border-border bg-surface p-5 sm:p-8 md:grid-cols-[1fr_18rem] md:items-center md:gap-10">
          <div className="min-w-0">
            <h2 className="font-heading text-xl font-medium">{t.giveTitle}</h2>
            <div className="mt-3"><DonorQuotes lang={lang} /></div>
          </div>
          <div>
            <ul className="grid grid-cols-2 gap-2 text-sm text-muted">
              {t.who.map((w) => <li key={w} className="flex items-center gap-1.5 rounded-btn bg-background px-2.5 py-2"><CircleCheck className="h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {w}</li>)}
            </ul>
            <Link href="/blood/register" className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full border border-emergency/40 px-5 font-medium text-emergency transition hover:bg-emergency-soft">
              <UserPlus className="h-5 w-5" aria-hidden /> {me ? t.myDonor : t.become}
            </Link>
          </div>
        </section>
      </div>

      {/* মোবাইলে সবসময় হাতের কাছে: "রক্ত চাই" */}
      {res.ok && (
        <div className="fixed inset-x-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 md:bottom-6 lg:hidden">
          <AskButton group={group} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-emergency px-5 font-medium text-surface shadow-lift transition hover:bg-emergency-hover">
            <Droplet className="h-5 w-5 fill-current" aria-hidden /> {t.wantShort(group)}
          </AskButton>
        </div>
      )}
    </BloodAskProvider>
  );
}

function StateBox({ icon, title, text, children }: { icon: React.ReactNode; title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-card border border-border bg-surface px-6 py-12 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emergency-soft text-emergency">{icon}</span>
      <h2 className="mt-4 font-heading text-xl font-medium">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-muted">{text}</p>
      {children}
    </div>
  );
}
