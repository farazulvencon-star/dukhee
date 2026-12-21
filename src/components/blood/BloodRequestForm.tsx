"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, ShieldCheck, X } from "lucide-react";
import { requestBlood, type BloodRequestState } from "@/app/(site)/blood/actions";
import { bloodGroups } from "@/lib/blood";
import { divisions, districtBn, divisionBn } from "@/lib/districts";
import { cn } from "@/lib/cn";
import { num, type Lang } from "@/lib/i18n";

const T = {
  en: {
    title: "Need blood? Tell our team", lead: "Donors’ numbers are not shared. Our team calls matching donors near you and connects you when someone agrees.",
    chosen: "Donor you chose", change: "Remove",
    group: "Blood group needed", units: "Bags needed", needed: "When is it needed?", now: "Right now", today: "Today", tomorrow: "Tomorrow", week: "This week",
    district: "District", pick: "Select district", hospital: "Hospital (optional)", hospitalPh: "Where the patient is", note: "Anything else? (optional)", notePh: "For example: operation at 10 am, patient’s name",
    name: "Your name", phone: "Your mobile number", phoneHint: "Our team will call this number",
    send: "Send blood request", sending: "Sending…",
    okTitle: "Request received!", ok: "Our team is looking for a donor now and will call you. Keep your phone close. If it is very urgent, also contact the hospital’s blood bank.", another: "Send another request",
    errors: { name: "Please write your name.", phone: "Please give a correct mobile number (01XXXXXXXXX).", group: "Please choose the blood group.", busy: "You sent many requests. Please wait a few minutes.", server: "Sorry, it could not be sent. Please try again a little later." },
    privacy: "Your number is only used by the Dukhee team for this request.",
  },
  bn: {
    title: "রক্ত লাগবে? আমাদের টিমকে জানান", lead: "রক্তদাতার নম্বর দেওয়া হয় না। আমাদের টিম আপনার কাছের রক্তদাতাদের ফোন করবে, কেউ রাজি হলে আপনার সাথে যোগাযোগ করিয়ে দেবে।",
    chosen: "আপনি যাঁকে বেছে নিয়েছেন", change: "সরান",
    group: "কোন গ্রুপের রক্ত লাগবে", units: "কত ব্যাগ", needed: "কখন লাগবে?", now: "এখনই", today: "আজ", tomorrow: "আগামীকাল", week: "এই সপ্তাহে",
    district: "জেলা", pick: "জেলা বাছুন", hospital: "হাসপাতাল (না দিলেও চলবে)", hospitalPh: "রোগী কোথায় আছেন", note: "আর কিছু? (না লিখলেও চলবে)", notePh: "যেমন: সকাল ১০টায় অপারেশন, রোগীর নাম",
    name: "আপনার নাম", phone: "আপনার মোবাইল নম্বর", phoneHint: "এই নম্বরে আমাদের টিম ফোন করবে",
    send: "রক্তের অনুরোধ পাঠান", sending: "পাঠানো হচ্ছে…",
    okTitle: "অনুরোধ পেয়েছি!", ok: "আমাদের টিম এখনই রক্তদাতা খুঁজছে, আপনাকে ফোন করবে। ফোনটা কাছে রাখুন। খুব জরুরি হলে হাসপাতালের ব্লাড ব্যাংকেও খোঁজ নিন।", another: "আরেকটি অনুরোধ পাঠান",
    errors: { name: "আপনার নাম লিখুন।", phone: "সঠিক মোবাইল নম্বর দিন (০১XXXXXXXXX)।", group: "রক্তের গ্রুপ বেছে নিন।", busy: "অনেকবার অনুরোধ পাঠিয়েছেন। কয়েক মিনিট পরে চেষ্টা করুন।", server: "দুঃখিত, এখন পাঠানো গেল না। একটু পরে আবার চেষ্টা করুন।" },
    privacy: "আপনার নম্বর শুধু এই কাজের জন্য দূঃখি টিম ব্যবহার করবে।",
  },
};

const initial: BloodRequestState = { status: "idle" };
type Chosen = { id: number; name: string; group: string; place: string } | null;

// bare = পপ-আপের ভেতরে (বাইরের কার্ড ও শিরোনাম ছাড়া)
export default function BloodRequestForm({ lang, group, district, chosen, onClearDonor, bare }: { lang: Lang; group?: string; district?: string | null; chosen: Chosen; onClearDonor?: () => void; bare?: boolean }) {
  const t = T[lang];
  const [state, action, pending] = useActionState(requestBlood, initial);
  const v = state.values ?? {};
  const [dist, setDist] = useState(district ?? ""); // নিয়ন্ত্রিত — ভুলের পর ফর্ম রিসেটেও হারায় না
  const field = "min-h-12 w-full rounded-btn border border-border bg-surface px-3 text-base outline-none transition placeholder:text-muted focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)]";
  const chip = "flex min-h-11 cursor-pointer items-center justify-center rounded-btn border border-border px-2 text-center font-semibold text-muted transition peer-checked:border-emergency peer-checked:bg-emergency-soft peer-checked:text-emergency peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary";

  if (state.status === "ok") {
    return (
      <div role="status" className={cn("rounded-card border border-primary bg-primary-soft p-5 text-center sm:p-6", bare && "border-0")}>
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary-ink" aria-hidden />
        <p className="mt-3 font-heading text-xl font-bold">{t.okTitle}</p>
        <p className="mt-2">{t.ok}</p>
        {!bare && <button type="button" onClick={() => window.location.reload()} className="mt-4 min-h-11 rounded-full px-4 font-semibold text-primary-ink hover:bg-surface">{t.another}</button>}
      </div>
    );
  }

  // নিজে জমা দিই (form action নয়) — তাহলে ভুল হলেও React ফর্ম খালি করে না, লেখা সব থেকে যায়
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };
  const err = state.status === "error" ? t.errors[state.error ?? "server"] : null;
  const g0 = v.group || chosen?.group || group || "";

  return (
    <form onSubmit={submit} noValidate className={cn(!bare && "rounded-card border border-border bg-surface p-5 shadow-soft sm:p-6")}>
      {!bare && <h2 className="font-heading text-xl font-bold leading-tight">{t.title}</h2>}
      <p className={cn("text-[0.95rem] text-muted", !bare && "mt-1")}>{t.lead}</p>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <input type="hidden" name="donor" value={chosen?.id ?? ""} />

      {chosen && (
        <div className="mt-4 flex items-center gap-3 rounded-btn border border-emergency/30 bg-emergency-soft px-3 py-2">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface font-heading font-bold text-emergency">{chosen.group}</span>
          <p className="min-w-0 flex-1 text-[0.95rem] leading-snug"><span className="block text-sm text-muted">{t.chosen}</span><span className="font-medium">{chosen.name}</span> · {chosen.place}</p>
          {onClearDonor && <button type="button" onClick={onClearDonor} aria-label={t.change} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted hover:bg-surface"><X className="h-5 w-5" aria-hidden /></button>}
        </div>
      )}

      <div className="mt-5 grid gap-4">
        <fieldset>
          <legend className="mb-1 font-semibold">{t.group}</legend>
          <div className="grid grid-cols-4 gap-2">
            {bloodGroups.map((b) => (
              <label key={b}>
                <input type="radio" name="group" value={b} defaultChecked={g0 === b} className="peer sr-only" />
                <span className={cn(chip, "text-lg")}>{b}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <fieldset>
            <legend className="mb-1 font-semibold">{t.units}</legend>
            <div className="flex gap-2">
              {["1", "2", "3", "4"].map((u) => (
                <label key={u}>
                  <input type="radio" name="units" value={u} defaultChecked={(v.units || "1") === u} className="peer sr-only" />
                  <span className={cn(chip, "w-11")}>{num(lang, u)}{u === "4" ? "+" : ""}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <fieldset>
          <legend className="mb-1 font-semibold">{t.needed}</legend>
          <div className="grid grid-cols-2 gap-2">
            {(["now", "today", "tomorrow", "week"] as const).map((w) => (
              <label key={w}>
                <input type="radio" name="needed" value={w} defaultChecked={(v.needed || "today") === w} className="peer sr-only" />
                <span className={chip}>{t[w]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="mb-1 block font-semibold">{t.district}</span>
          <select name="district" value={dist} onChange={(e) => setDist(e.target.value)} className={field}>
            <option value="">{t.pick}</option>
            {Object.entries(divisions).map(([div, list]) => (
              <optgroup key={div} label={lang === "bn" ? divisionBn[div] : div}>
                {list.map((d) => <option key={d} value={d}>{lang === "bn" ? districtBn[d] ?? d : d}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block font-semibold">{t.hospital}</span>
          <input name="hospital" defaultValue={v.hospital} maxLength={160} placeholder={t.hospitalPh} className={field} />
        </label>
        <label className="block">
          <span className="mb-1 block font-semibold">{t.name}</span>
          <input name="name" defaultValue={v.name} autoComplete="name" maxLength={120} className={field} />
        </label>
        <label className="block">
          <span className="mb-1 block font-semibold">{t.phone}</span>
          <input name="phone" defaultValue={v.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" maxLength={16} className={field} />
          <span className="mt-1 block text-sm text-muted">{t.phoneHint}</span>
        </label>
        <label className="block">
          <span className="mb-1 block font-semibold">{t.note}</span>
          <textarea name="note" defaultValue={v.note} rows={2} maxLength={500} placeholder={t.notePh} className={cn(field, "py-2.5")} />
        </label>
      </div>

      {err && <p role="alert" className="mt-4 rounded-btn bg-emergency-soft px-3 py-2 text-[0.95rem] font-semibold text-emergency-hover">{err}</p>}
      <button type="submit" disabled={pending} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-btn bg-emergency px-5 text-lg font-semibold text-surface transition hover:bg-emergency-hover disabled:opacity-70">
        {pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {t.sending}</> : t.send}
      </button>
      <p className="mt-3 flex items-start gap-1.5 text-sm text-muted"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {t.privacy}</p>
    </form>
  );
}
