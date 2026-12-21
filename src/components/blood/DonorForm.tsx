"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { saveDonor, type DonorState } from "@/app/(site)/blood/actions";
import { bloodGroups } from "@/lib/blood";
import { divisions, districtBn, divisionBn } from "@/lib/districts";
import type { MyDonor } from "@/lib/donors";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    group: "Your blood group", district: "District where you live", pick: "Select district", area: "Area (optional)", areaPh: "For example: Mirpur 10",
    gender: "You are (optional)", male: "Male", female: "Female",
    last: "When did you last give blood?", never: "I have never given blood",
    consent: "I agree: my first name, blood group and area will show in the donor list. My phone number will never be shown — when someone needs blood, the Dukhee team will call me, and I can say no.",
    save: "Register as donor", update: "Save changes", saving: "Saving…",
    okTitle: "Thank you, you are now a blood donor!", okUpdate: "Your details are saved.", ok: "When someone near you needs your blood group, our team will call you.", see: "See the donor list",
    errors: { login: "Please log in again.", group: "Please choose your blood group.", district: "Please choose your district.", date: "Please give the date of your last donation, or tick “never given”.", consent: "Please tick the agreement to register.", server: "Sorry, it could not be saved. Please try again a little later." },
  },
  bn: {
    group: "আপনার রক্তের গ্রুপ", district: "আপনি কোন জেলায় থাকেন", pick: "জেলা বাছুন", area: "এলাকা (না দিলেও চলবে)", areaPh: "যেমন: মিরপুর ১০",
    gender: "আপনি (না দিলেও চলবে)", male: "পুরুষ", female: "মহিলা",
    last: "শেষবার কবে রক্ত দিয়েছেন?", never: "আমি আগে কখনো রক্ত দিইনি",
    consent: "আমি রাজি: রক্তদাতার তালিকায় আমার নামের প্রথম অংশ, রক্তের গ্রুপ আর এলাকা দেখা যাবে। আমার ফোন নম্বর কাউকে দেখানো হবে না — কারো রক্ত লাগলে দূঃখি টিম আমাকে ফোন করবে, আমি চাইলে না বলতে পারব।",
    save: "রক্তদাতা হিসেবে নাম লেখান", update: "তথ্য সেভ করুন", saving: "সেভ হচ্ছে…",
    okTitle: "ধন্যবাদ, আপনি এখন রক্তদাতা!", okUpdate: "আপনার তথ্য সেভ হয়েছে।", ok: "আপনার কাছে কারো এই গ্রুপের রক্ত লাগলে আমাদের টিম আপনাকে ফোন করবে।", see: "রক্তদাতার তালিকা দেখুন",
    errors: { login: "আবার লগ ইন করুন।", group: "আপনার রক্তের গ্রুপ বেছে নিন।", district: "আপনার জেলা বেছে নিন।", date: "শেষবার রক্ত দেওয়ার তারিখ দিন, অথবা \"আগে কখনো দিইনি\" চিহ্ন দিন।", consent: "নাম লেখাতে সম্মতির ঘরে চিহ্ন দিন।", server: "দুঃখিত, এখন সেভ হলো না। একটু পরে আবার চেষ্টা করুন।" },
  },
};

const initial: DonorState = { status: "idle" };
const today = () => new Date().toISOString().slice(0, 10);

export default function DonorForm({ lang, existing }: { lang: Lang; existing: MyDonor | null }) {
  const t = T[lang];
  const [state, action, pending] = useActionState(saveDonor, initial);
  const v = state.values;
  const [district, setDistrict] = useState(v?.district ?? existing?.district ?? ""); // নিয়ন্ত্রিত — ভুলের পর ফর্ম রিসেটেও হারায় না
  const [never, setNever] = useState(v ? v.never === "1" : existing ? !existing.last_donated : false);
  const field = "min-h-12 w-full rounded-btn border border-border bg-surface px-3 text-base outline-none transition placeholder:text-muted focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)]";
  const chip = "flex min-h-12 cursor-pointer items-center justify-center rounded-btn border border-border px-2 font-semibold text-muted transition peer-checked:border-emergency peer-checked:bg-emergency-soft peer-checked:text-emergency peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary";

  if (state.status === "ok") {
    return (
      <div role="status" className="rounded-card border border-primary bg-primary-soft p-6 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary-ink" aria-hidden />
        <p className="mt-3 font-heading text-xl font-bold">{existing ? t.okUpdate : t.okTitle}</p>
        <p className="mt-2">{t.ok}</p>
        <Link href="/blood" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-primary px-5 font-semibold text-surface hover:bg-primary-hover">{t.see}</Link>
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
  const g0 = v?.group ?? existing?.blood_group ?? "";
  const gender0 = v?.gender ?? existing?.gender ?? "";

  return (
    <form onSubmit={submit} noValidate className="rounded-card border border-border bg-surface p-5 shadow-soft sm:p-6">
      <div className="grid gap-5">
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

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block font-semibold">{t.district}</span>
            <select name="district" value={district} onChange={(e) => setDistrict(e.target.value)} className={field}>
              <option value="">{t.pick}</option>
              {Object.entries(divisions).map(([div, list]) => (
                <optgroup key={div} label={lang === "bn" ? divisionBn[div] : div}>
                  {list.map((d) => <option key={d} value={d}>{lang === "bn" ? districtBn[d] ?? d : d}</option>)}
                </optgroup>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block font-semibold">{t.area}</span>
            <input name="area" defaultValue={v?.area ?? existing?.area ?? ""} maxLength={80} placeholder={t.areaPh} className={field} />
          </label>
        </div>

        <fieldset>
          <legend className="mb-1 font-semibold">{t.gender}</legend>
          <div className="grid max-w-xs grid-cols-2 gap-2">
            {(["male", "female"] as const).map((x) => (
              <label key={x}>
                <input type="radio" name="gender" value={x} defaultChecked={gender0 === x} className="peer sr-only" />
                <span className={chip}>{t[x]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className="block">
            <span className="mb-1 block font-semibold">{t.last}</span>
            <input type="date" name="last" max={today()} disabled={never} defaultValue={v?.last ?? existing?.last_donated ?? ""} className={cn(field, "max-w-xs disabled:opacity-50")} />
          </label>
          <label className="mt-2 inline-flex min-h-11 cursor-pointer items-center gap-2.5">
            <input type="checkbox" name="never" value="1" checked={never} onChange={(e) => setNever(e.target.checked)} className="h-5 w-5 accent-[var(--color-emergency)]" />
            {t.never}
          </label>
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-btn bg-background p-3">
          <input type="checkbox" name="consent" value="1" defaultChecked={v ? v.consent === "1" : Boolean(existing)} className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-emergency)]" />
          <span className="text-[0.95rem]"><ShieldCheck className="mr-1 inline h-4 w-4 text-primary-ink" aria-hidden />{t.consent}</span>
        </label>
      </div>

      {err && <p role="alert" className="mt-4 rounded-btn bg-emergency-soft px-3 py-2 text-[0.95rem] font-semibold text-emergency-hover">{err}</p>}
      <button type="submit" disabled={pending} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-btn bg-emergency px-5 text-lg font-semibold text-surface transition hover:bg-emergency-hover disabled:opacity-70 sm:w-auto sm:px-8">
        {pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {t.saving}</> : existing ? t.update : t.save}
      </button>
    </form>
  );
}
