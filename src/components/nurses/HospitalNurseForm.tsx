"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { requestHospitalNurses, type HospitalNurseState } from "@/app/(site)/nurses/actions";
import { divisions, districtBn, divisionBn } from "@/lib/districts";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    org: "Hospital or clinic name", orgPh: "Full name", district: "District", pick: "Select district",
    ward: "Where are nurses needed?", wards: { general: "General ward", icu: "ICU / CCU", ot: "Operation theatre", emergency: "Emergency", night: "Night duty", other: "Other" },
    nurses: "How many nurses?", nursesPh: "e.g. 4",
    term: "For how long?", terms: { days: "A few days", monthly: "Monthly", regular: "Permanent staff" },
    name: "Contact person", designation: "Designation", designationPh: "e.g. Nursing superintendent", phone: "Mobile number",
    note: "What do you need?", notePh: "Shift times, experience, start date",
    send: "Send hospital request", sending: "Sending…",
    okTitle: "Request received", ok: "Our team will contact you soon to understand your needs.",
    errors: { org: "Please write the hospital or clinic name.", district: "Please select the district.", ward: "Please choose where nurses are needed.", nurses: "Please write how many nurses (1–200).", term: "Please choose for how long.", name: "Please write the contact person’s name.", designation: "Please write the designation.", phone: "Please give a correct mobile number (01XXXXXXXXX).", note: "Please write what you need.", busy: "You sent many requests. Please wait a few minutes.", server: "Sorry, it could not be sent. Please try again a little later." },
  },
  bn: {
    org: "হাসপাতাল বা ক্লিনিকের নাম", orgPh: "পুরো নাম", district: "জেলা", pick: "জেলা বাছুন",
    ward: "কোথায় নার্স লাগবে?", wards: { general: "সাধারণ ওয়ার্ড", icu: "আইসিইউ / সিসিইউ", ot: "অপারেশন থিয়েটার", emergency: "ইমার্জেন্সি", night: "রাতের ডিউটি", other: "অন্য" },
    nurses: "কতজন নার্স?", nursesPh: "যেমন: ৪",
    term: "কত দিনের জন্য?", terms: { days: "কয়েক দিন", monthly: "মাসিক", regular: "স্থায়ী কর্মী" },
    name: "যোগাযোগের ব্যক্তি", designation: "পদবি", designationPh: "যেমন: নার্সিং সুপারভাইজার", phone: "মোবাইল নম্বর",
    note: "কী লাগবে লিখুন", notePh: "ডিউটির সময়, অভিজ্ঞতা, কবে থেকে",
    send: "হাসপাতালের অনুরোধ পাঠান", sending: "পাঠানো হচ্ছে…",
    okTitle: "অনুরোধ পেয়েছি", ok: "আমাদের টিম শীঘ্রই আপনার সাথে যোগাযোগ করে কী লাগবে বুঝে নেবে।",
    errors: { org: "হাসপাতাল বা ক্লিনিকের নাম লিখুন।", district: "জেলা বাছুন।", ward: "কোথায় নার্স লাগবে বাছুন।", nurses: "কতজন নার্স লাগবে লিখুন (১–২০০)।", term: "কত দিনের জন্য বাছুন।", name: "যোগাযোগের ব্যক্তির নাম লিখুন।", designation: "পদবি লিখুন।", phone: "সঠিক মোবাইল নম্বর দিন (০১XXXXXXXXX)।", note: "কী লাগবে লিখুন।", busy: "অনেকবার অনুরোধ পাঠিয়েছেন। কয়েক মিনিট পরে চেষ্টা করুন।", server: "দুঃখিত, এখন পাঠানো গেল না। একটু পরে আবার চেষ্টা করুন।" },
  },
};

const initial: HospitalNurseState = { status: "idle" };

export default function HospitalNurseForm({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [state, action, pending] = useActionState(requestHospitalNurses, initial);
  const v = state.values ?? {};
  const [dist, setDist] = useState(v.district ?? "");
  const field = "min-h-12 w-full rounded-btn border border-border bg-surface px-3.5 text-base outline-none transition placeholder:text-muted/70 focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)]";
  const label = "mb-1.5 block text-[0.95rem] text-text";
  const pill = "flex min-h-11 cursor-pointer items-center justify-center rounded-btn border border-border bg-surface px-3 text-center text-[0.95rem] text-text/80 transition hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary-soft peer-checked:text-primary-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary";

  if (state.status === "ok") {
    return (
      <div role="status" className="px-2 py-10 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary-soft text-primary-ink"><Check className="h-7 w-7" aria-hidden /></span>
        <p className="mt-4 font-heading text-2xl font-medium">{t.okTitle}</p>
        <p className="mx-auto mt-2 max-w-md text-muted">{t.ok}</p>
      </div>
    );
  }
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };
  const err = state.status === "error" ? t.errors[state.error ?? "server"] : null;
  const radios = (name: string, opts: Record<string, string>, cols: string) => (
    <div className={`grid gap-2 ${cols}`}>
      {Object.entries(opts).map(([k, l]) => (
        <label key={k}>
          <input type="radio" name={name} value={k} defaultChecked={v[name] === k} className="peer sr-only" />
          <span className={pill}>{l}</span>
        </label>
      ))}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-6">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="grid gap-5 sm:grid-cols-[2fr_1fr]">
        <label className="block"><span className={label}>{t.org}</span><input name="org" defaultValue={v.org} maxLength={160} placeholder={t.orgPh} className={field} /></label>
        <label className="block">
          <span className={label}>{t.district}</span>
          <select name="district" value={dist} onChange={(e) => setDist(e.target.value)} className={field}>
            <option value="">{t.pick}</option>
            {Object.entries(divisions).map(([div, list]) => (
              <optgroup key={div} label={lang === "bn" ? divisionBn[div] : div}>
                {list.map((d) => <option key={d} value={d}>{lang === "bn" ? districtBn[d] ?? d : d}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
      </div>
      <fieldset><legend className={label}>{t.ward}</legend>{radios("ward", t.wards, "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6")}</fieldset>
      <div className="grid gap-5 sm:grid-cols-[10rem_1fr]">
        <label className="block"><span className={label}>{t.nurses}</span><input name="nurses" defaultValue={v.nurses} inputMode="numeric" maxLength={4} placeholder={t.nursesPh} className={field} /></label>
        <fieldset><legend className={label}>{t.term}</legend>{radios("term", t.terms, "grid-cols-3")}</fieldset>
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        <label className="block"><span className={label}>{t.name}</span><input name="name" defaultValue={v.name} autoComplete="name" maxLength={120} className={field} /></label>
        <label className="block"><span className={label}>{t.designation}</span><input name="designation" defaultValue={v.designation} maxLength={80} placeholder={t.designationPh} className={field} /></label>
        <label className="block"><span className={label}>{t.phone}</span><input name="phone" defaultValue={v.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" maxLength={16} className={field} /></label>
      </div>
      <label className="block"><span className={label}>{t.note}</span><textarea name="note" defaultValue={v.note} rows={3} maxLength={500} placeholder={t.notePh} className={`${field} py-3`} /></label>

      {err && <p role="alert" className="rounded-btn bg-emergency-soft px-3.5 py-2.5 text-[0.95rem] text-emergency-hover">{err}</p>}
      <div className="flex justify-end border-t border-border pt-5">
        <button type="submit" disabled={pending} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary-ink px-8 font-medium text-surface transition hover:bg-text disabled:opacity-70 sm:w-auto">
          {pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {t.sending}</> : t.send}
        </button>
      </div>
    </form>
  );
}
