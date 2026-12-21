import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { CircleCheck, Droplet, HeartHandshake, Lock, PhoneCall, SearchX, UserPlus, WifiOff } from "lucide-react";
import { LocationPicker, type FilterState } from "@/components/doctors/DoctorFilters";
import BloodRequestForm from "@/components/blood/BloodRequestForm";
import DonorCard from "@/components/blood/DonorCard";
import DonorQuotes from "@/components/blood/DonorQuotes";
import { getLang } from "@/lib/lang";
import { getCurrentUser } from "@/lib/auth";
import { bloodGroups, canReceiveFrom, isBloodGroup } from "@/lib/blood";
import { getDonorBrief, getMyDonor, searchDonors, type DonorResult } from "@/lib/donors";
import { filterSampleDonors } from "@/content/sampleDonors";
import { districtLabel, isDistrict, LOCATION_COOKIE } from "@/lib/districts";
import { num } from "@/lib/i18n";
import { cn } from "@/lib/cn";

const T = {
  en: {
    metaTitle: "Blood Donors", metaDesc: "Find blood donors near you by blood group. Donors’ numbers are never shown — the Dukhee team calls donors and connects you. Register as a blood donor.",
    title: "Blood donors", send: "Send a blood request", need: "Need blood", become: "Become a donor", myDonor: "My donor details",
    stats: (n: string, a: string) => `${n} donor${n === "1" ? "" : "s"} · ${a} can give now`,
    all: "All", availNow: "Can give now",
    found: (n: string) => `${n} donor${n === "1" ? "" : "s"}`, inArea: (d: string) => `in ${d}`, allBd: "in Bangladesh",
    compat: (g: string) => `A ${g} patient can also take blood from:`,
    widened: (d: string) => `No donor in ${d} yet — showing other districts.`,
    sampleNote: "Real donors are joining. These are sample cards — not real people.",
    noneTitle: "No donor found", noneText: "Send a blood request — our team will search wider and call you.",
    errTitle: "The donor list could not load", errText: "Please try again in a little while. If it is urgent, contact the hospital’s blood bank.",
    howTitle: "How it works", how: ["You send a request with the blood group and place.", "Our team calls donors near you who can give now.", "When a donor agrees, we connect you both."],
    whoTitle: "Who can give blood", who: ["Age 18 to 60", "Weight 50 kg or more", "Healthy, no fever or cold today", "3 months since the last donation"],
    private: "Donors’ phone numbers are never shown. Only the Dukhee team calls them.",
  },
  bn: {
    metaTitle: "রক্তদাতা — রক্ত লাগলে বা রক্ত দিতে", metaDesc: "গ্রুপ আর এলাকা দিয়ে কাছের রক্তদাতা খুঁজুন। রক্তদাতার নম্বর কখনো দেখানো হয় না — দূঃখি টিম রক্তদাতাকে ফোন করে যোগাযোগ করিয়ে দেয়। রক্তদাতা হিসেবে নাম লেখান।",
    title: "রক্তদাতা", send: "রক্তের অনুরোধ পাঠান", need: "রক্ত লাগবে", become: "রক্তদাতা হোন", myDonor: "আমার রক্তদাতা তথ্য",
    stats: (n: string, a: string) => `${n} জন রক্তদাতা · এখন দিতে পারবেন ${a} জন`,
    all: "সব", availNow: "এখন দিতে পারবেন",
    found: (n: string) => `${n} জন রক্তদাতা`, inArea: (d: string) => `${d}-এ`, allBd: "সারা দেশে",
    compat: (g: string) => `${g} রোগী এই গ্রুপগুলো থেকেও রক্ত নিতে পারেন:`,
    widened: (d: string) => `${d}-এ এখনো রক্তদাতা নেই — অন্য জেলার দেখানো হচ্ছে।`,
    sampleNote: "আসল রক্তদাতারা নাম লেখাচ্ছেন। এগুলো নমুনা কার্ড — আসল মানুষ নন।",
    noneTitle: "রক্তদাতা পাওয়া যায়নি", noneText: "রক্তের অনুরোধ পাঠান — আমাদের টিম আরও খুঁজে আপনাকে ফোন করবে।",
    errTitle: "রক্তদাতার তালিকা আনা গেল না", errText: "একটু পরে আবার চেষ্টা করুন। খুব জরুরি হলে হাসপাতালের ব্লাড ব্যাংকে খোঁজ নিন।",
    howTitle: "কীভাবে কাজ করে", how: ["রক্তের গ্রুপ আর জায়গা লিখে অনুরোধ পাঠান।", "আমাদের টিম আপনার কাছের রক্তদাতাদের ফোন করে, যাঁরা এখন দিতে পারবেন।", "কেউ রাজি হলে আমরা দুজনের যোগাযোগ করিয়ে দিই।"],
    whoTitle: "কারা রক্ত দিতে পারবেন", who: ["বয়স ১৮ থেকে ৬০ বছর", "ওজন ৫০ কেজি বা বেশি", "সুস্থ, আজ জ্বর-সর্দি নেই", "শেষবার রক্ত দেওয়ার পর ৩ মাস পার হয়েছে"],
    private: "রক্তদাতার ফোন নম্বর কখনো দেখানো হয় না। শুধু দূঃখি টিম তাঁদের ফোন করে।",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.metaTitle, description: t.metaDesc };
}

type SP = Promise<Record<string, string | string[] | undefined>>;
const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function BloodPage({ searchParams }: { searchParams: SP }) {
  const lang = await getLang();
  const t = T[lang];
  const sp = await searchParams;

  const group = isBloodGroup(str(sp.group)) ? str(sp.group) : "";
  const avail = str(sp.avail) === "1";
  const dParam = str(sp.district);
  const remembered = decodeURIComponent((await cookies()).get(LOCATION_COOKIE)?.value ?? "");
  const district = dParam === "all" ? null : isDistrict(dParam) ? dParam : isDistrict(remembered) ? remembered : null;

  const input = { group: group ? (group as "A+") : null, near: district, availableOnly: avail };
  let res: DonorResult = await searchDonors({ ...input, district });
  let widened = false;
  if (res.ok && res.donors.length === 0 && district && res.total > 0) {
    const wider = await searchDonors({ ...input, district: null });
    if (wider.ok && wider.donors.length) { res = wider; widened = true; }
  }
  const samples = res.ok && res.total === 0;
  const sample = samples ? filterSampleDonors({ group, district, availableOnly: avail }) : null;
  if (sample?.widened) widened = true;
  const shownCount = sample ? sample.list.length : res.ok ? res.donors.length : 0;

  const user = await getCurrentUser();
  const me = user ? await getMyDonor(user.id) : null;
  const donorPick = await getDonorBrief(Number(str(sp.donor)));

  const state: FilterState = { q: "", district: district ?? "all", group, avail: avail ? "1" : "", sort: "" };
  const keepObj = { district: dParam, group, avail: avail ? "1" : "" };
  const qs = (patch: Record<string, string>) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...keepObj, ...patch })) if (v) p.set(k, v);
    return p.toString();
  };
  const place = district ? districtLabel(district, lang) : null;
  const pill = (on: boolean) => cn("inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 font-semibold transition", on ? "border-emergency bg-emergency text-surface" : "border-border bg-surface text-text hover:border-emergency");

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-5 sm:pt-8">
      <h1 className="sr-only">{t.title}</h1>

      {/* উৎসাহের কথা + দুটি কাজ */}
      <section className="grid gap-3 rounded-card border border-border bg-surface p-4 sm:p-7 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
        <DonorQuotes lang={lang} />
        <div className="grid grid-cols-2 gap-2 md:flex md:w-64 md:flex-col">
          {res.ok && !samples && <p className="col-span-2 mb-1 text-sm font-medium text-muted">{t.stats(num(lang, res.total), num(lang, res.available))}</p>}
          <a href="#request" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-emergency px-4 font-semibold text-surface transition hover:bg-emergency-hover"><Droplet className="h-5 w-5" aria-hidden /> {t.need}</a>
          <Link href="/blood/register" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-4 text-center font-semibold transition hover:border-emergency">
            <UserPlus className="h-5 w-5 text-emergency" aria-hidden /> {me ? t.myDonor : t.become}
          </Link>
        </div>
      </section>

      {/* গ্রুপ + এলাকা */}
      <div className="mt-5 grid gap-2 sm:grid-cols-[1fr_15rem] sm:items-center">
        <nav aria-label={lang === "bn" ? "রক্তের গ্রুপ" : "Blood group"} className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <Link href={`/blood?${qs({ group: "" })}`} className={pill(!group)}>{t.all}</Link>
          {bloodGroups.map((g) => (
            <Link key={g} href={`/blood?${qs({ group: group === g ? "" : g })}`} aria-current={group === g ? "page" : undefined} className={cn(pill(group === g), "min-w-14")}>{g}</Link>
          ))}
        </nav>
        <LocationPicker lang={lang} state={state} path="/blood" />
      </div>

      <section data-no-reveal aria-live="polite" className="mt-5">
        {!res.ok ? (
          <StateBox icon={<WifiOff className="h-7 w-7" aria-hidden />} title={t.errTitle} text={t.errText} cta={t.send} />
        ) : (
          <>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-semibold">
                {t.found(num(lang, shownCount))} <span className="font-normal text-muted">{widened || !place ? t.allBd : t.inArea(place)}</span>
              </h2>
              <Link href={`/blood?${qs({ avail: avail ? "" : "1" })}`} aria-pressed={avail} className={cn("inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-[0.95rem] font-medium transition", avail ? "border-primary bg-primary-soft text-primary-ink" : "border-border bg-surface hover:border-primary")}>
                <CircleCheck className="h-4 w-4" aria-hidden /> {t.availNow}
              </Link>
            </div>

            {group && canReceiveFrom[group as "A+"].length > 1 && (
              <p className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.95rem] text-muted">
                {t.compat(group)}
                {canReceiveFrom[group as "A+"].filter((g) => g !== group).map((g) => (
                  <Link key={g} href={`/blood?${qs({ group: g })}`} className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-semibold text-emergency hover:border-emergency">{g}</Link>
                ))}
              </p>
            )}
            {samples && <p className="mb-3 text-sm text-muted">{t.sampleNote}</p>}
            {widened && place && <p className="mb-3 text-sm text-muted">{t.widened(place)}</p>}

            {shownCount === 0 ? (
              <StateBox icon={<SearchX className="h-7 w-7" aria-hidden />} title={t.noneTitle} text={t.noneText} cta={t.send} />
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sample
                  ? sample.list.map((d) => <li key={d.id} className="flex min-w-0"><DonorCard d={d} lang={lang} sample displayName={lang === "bn" ? d.name_bn : d.name} areaLabel={lang === "bn" ? d.area_bn : d.area} keep="" /></li>)
                  : res.donors.map((d) => <li key={d.id} className="flex min-w-0"><DonorCard d={d} lang={lang} keep={qs({})} /></li>)}
              </ul>
            )}
          </>
        )}
      </section>

      {/* অনুরোধ + কীভাবে কাজ করে */}
      <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_400px]">
        <div className="order-2 space-y-5 lg:order-1">
          <section className="rounded-card border border-border bg-surface p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-heading text-lg font-semibold"><HeartHandshake className="h-5 w-5 text-emergency" aria-hidden /> {t.howTitle}</h2>
            <ol className="mt-3 space-y-3">
              {t.how.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emergency-soft font-heading font-bold text-emergency">{num(lang, i + 1)}</span>
                  <span className="pt-1">{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 flex items-start gap-2 text-sm text-muted"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {t.private}</p>
          </section>
          <section className="rounded-card border border-border bg-surface p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-heading text-lg font-semibold"><PhoneCall className="h-5 w-5 text-emergency" aria-hidden /> {t.whoTitle}</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {t.who.map((s) => <li key={s} className="flex items-start gap-2 rounded-btn bg-background px-3 py-2.5"><CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary-ink" aria-hidden /> {s}</li>)}
            </ul>
            <Link href="/blood/register" className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-emergency px-6 font-semibold text-surface transition hover:bg-emergency-hover"><UserPlus className="h-5 w-5" aria-hidden /> {me ? t.myDonor : t.become}</Link>
          </section>
        </div>
        <div id="request" className="order-1 scroll-mt-28 lg:order-2">
          <BloodRequestForm
            key={`${donorPick?.id ?? ""}-${group}`}
            lang={lang}
            group={group}
            district={district}
            chosen={donorPick ? { id: donorPick.id, name: donorPick.name, group: donorPick.blood_group, place: districtLabel(donorPick.district, lang) } : null}
            clearHref={`/blood?${qs({})}#request`}
          />
        </div>
      </div>
    </div>
  );
}

function StateBox({ icon, title, text, cta }: { icon: React.ReactNode; title: string; text: string; cta: string }) {
  return (
    <div className="rounded-card border border-dashed border-border bg-surface px-6 py-10 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emergency-soft text-emergency">{icon}</span>
      <h2 className="mt-4 font-heading text-xl font-bold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-muted">{text}</p>
      <a href="#request" className="mt-4 inline-flex min-h-11 items-center rounded-full border border-border px-5 font-semibold text-emergency hover:border-emergency">{cta}</a>
    </div>
  );
}
