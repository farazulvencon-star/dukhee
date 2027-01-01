"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { requestNurse, type NurseState } from "@/app/(site)/nurses/actions";
import { divisions, districtBn, divisionBn } from "@/lib/districts";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    service: "What care is needed?",
    services: { elderly: "Elderly care", postop: "After operation", injection: "Injection / saline / dressing", bedridden: "Bedridden patient", mother_baby: "Mother & newborn", attendant: "Patient attendant" },
    duration: "For how long?", durations: { hours: "A few hours", "12h": "12 hours a day", "24h": "24 hours", long: "Many days / months" },
    start: "From when?", starts: { today: "Today", tomorrow: "Tomorrow", week: "This week" },
    gender: "Nurse / carer", genders: { female: "Female", male: "Male", any: "Either" },
    district: "District", pick: "Select district", address: "Patient’s address", addressPh: "Area, road, house",
    age: "Patient’s age", agePh: "e.g. 70", condition: "Patient’s condition", conditionPh: "e.g. stroke, can’t walk, needs feeding tube",
    name: "Your name", phone: "Your mobile number", phoneHint: "Our team will call this number",
    send: "Ask for a nurse", sending: "Sending…",
    okTitle: "Request received!", ok: "Our team will call you, understand the patient’s needs and help find a suitable nurse or carer. Keep your phone close.",
    errors: { service: "Please choose the care needed.", duration: "Please choose how long.", start: "Please choose from when.", district: "Please select the district.", address: "Please write the patient’s address.", age: "Please write the patient’s age.", condition: "Please write the patient’s condition.", name: "Please write your name.", phone: "Please give a correct mobile number (01XXXXXXXXX).", busy: "You sent many requests. Please wait a few minutes.", server: "Sorry, it could not be sent. Please try again a little later." },
    privacy: "Your number is only used by the Dukhee team for this request. No payment is taken here.",
  },
  bn: {
    service: "কেমন সেবা লাগবে?",
    services: { elderly: "বয়স্কদের যত্ন", postop: "অপারেশনের পরে", injection: "ইনজেকশন / স্যালাইন / ড্রেসিং", bedridden: "শয্যাশায়ী রোগী", mother_baby: "মা ও নবজাতক", attendant: "রোগীর সহকারী" },
    duration: "কতক্ষণের জন্য?", durations: { hours: "কয়েক ঘণ্টা", "12h": "দিনে ১২ ঘণ্টা", "24h": "২৪ ঘণ্টা", long: "অনেক দিন / মাস" },
    start: "কবে থেকে?", starts: { today: "আজ", tomorrow: "আগামীকাল", week: "এই সপ্তাহে" },
    gender: "নার্স / কেয়ারগিভার", genders: { female: "মহিলা", male: "পুরুষ", any: "যেকোনো" },
    district: "জেলা", pick: "জেলা বাছুন", address: "রোগীর ঠিকানা", addressPh: "এলাকা, রাস্তা, বাড়ি",
    age: "রোগীর বয়স", agePh: "যেমন: ৭০", condition: "রোগীর অবস্থা", conditionPh: "যেমন: স্ট্রোক, হাঁটতে পারেন না, নলে খাবার",
    name: "আপনার নাম", phone: "আপনার মোবাইল নম্বর", phoneHint: "এই নম্বরে আমাদের টিম ফোন করবে",
    send: "নার্স চাই", sending: "পাঠানো হচ্ছে…",
    okTitle: "অনুরোধ পেয়েছি!", ok: "আমাদের টিম আপনাকে ফোন করে রোগীর কী লাগবে বুঝে উপযুক্ত নার্স বা কেয়ারগিভার খুঁজে দিতে সাহায্য করবে। ফোনটা কাছে রাখুন।",
    errors: { service: "কেমন সেবা লাগবে বাছুন।", duration: "কতক্ষণের জন্য বাছুন।", start: "কবে থেকে বাছুন।", district: "জেলা বাছুন।", address: "রোগীর ঠিকানা লিখুন।", age: "রোগীর বয়স লিখুন।", condition: "রোগীর অবস্থা লিখুন।", name: "আপনার নাম লিখুন।", phone: "সঠিক মোবাইল নম্বর দিন (০১XXXXXXXXX)।", busy: "অনেকবার অনুরোধ পাঠিয়েছেন। কয়েক মিনিট পরে চেষ্টা করুন।", server: "দুঃখিত, এখন পাঠানো গেল না। একটু পরে আবার চেষ্টা করুন।" },
    privacy: "আপনার নম্বর শুধু এই কাজের জন্য দূঃখি টিম ব্যবহার করবে। এখানে কোনো টাকা নেওয়া হয় না।",
  },
};

const initial: NurseState = { status: "idle" };

export default function NurseForm({ lang, district }: { lang: Lang; district?: string | null }) {
  const t = T[lang];
  const [state, action, pending] = useActionState(requestNurse, initial);
  const v = state.values ?? {};
  const [dist, setDist] = useState(v.district ?? district ?? "");
  const field = "min-h-12 w-full rounded-btn border border-border bg-surface px-3 text-base outline-none transition placeholder:text-muted focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)]";
  const chip = "flex min-h-11 h-full cursor-pointer items-center justify-center rounded-btn border border-border px-2 py-1.5 text-center text-[0.95rem] leading-snug text-muted transition peer-checked:border-primary peer-checked:bg-primary-soft peer-checked:font-medium peer-checked:text-primary-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary";
  const label = "mb-1.5 block text-[0.95rem] font-medium";

  if (state.status === "ok") {
    return (
      <div role="status" className="rounded-card border border-border bg-background p-6 text-center">
        <CheckCircle2 className="mx-auto h-11 w-11 text-primary-ink" aria-hidden />
        <p className="mt-3 font-heading text-xl font-medium">{t.okTitle}</p>
        <p className="mx-auto mt-2 max-w-xl text-muted">{t.ok}</p>
      </div>
    );
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };
  const err = state.status === "error" ? t.errors[state.error ?? "server"] : null;
  const chips = (name: string, opts: Record<string, string>, cols: string, def?: string) => (
    <div className={`grid gap-2 ${cols}`}>
      {Object.entries(opts).map(([k, l]) => (
        <label key={k}>
          <input type="radio" name={name} value={k} required defaultChecked={(v[name] || def) === k} className="peer sr-only" />
          <span className={chip}>{l}</span>
        </label>
      ))}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <fieldset>
        <legend className={label}>{t.service}</legend>
        {chips("service", t.services, "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6")}
      </fieldset>
      <div className="grid gap-5 lg:grid-cols-[2fr_1.5fr_1.5fr]">
        <fieldset><legend className={label}>{t.duration}</legend>{chips("duration", t.durations, "grid-cols-2 sm:grid-cols-4")}</fieldset>
        <fieldset><legend className={label}>{t.start}</legend>{chips("start", t.starts, "grid-cols-3")}</fieldset>
        <fieldset><legend className={label}>{t.gender}</legend>{chips("gender", t.genders, "grid-cols-3", "any")}</fieldset>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        <label className="block">
          <span className={label}>{t.district}</span>
          <select required name="district" value={dist} onChange={(e) => setDist(e.target.value)} className={field}>
            <option value="">{t.pick}</option>
            {Object.entries(divisions).map(([div, list]) => (
              <optgroup key={div} label={lang === "bn" ? divisionBn[div] : div}>
                {list.map((d) => <option key={d} value={d}>{lang === "bn" ? districtBn[d] ?? d : d}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className={label}>{t.address}</span>
          <input required name="address" defaultValue={v.address} maxLength={200} placeholder={t.addressPh} className={field} />
        </label>
      </div>
      <div className="grid gap-5 md:grid-cols-[10rem_1fr]">
        <label className="block">
          <span className={label}>{t.age}</span>
          <input required name="age" defaultValue={v.age} inputMode="numeric" maxLength={20} placeholder={t.agePh} className={field} />
        </label>
        <label className="block">
          <span className={label}>{t.condition}</span>
          <input required name="condition" defaultValue={v.condition} maxLength={500} placeholder={t.conditionPh} className={field} />
        </label>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className={label}>{t.name}</span>
          <input required name="name" defaultValue={v.name} autoComplete="name" maxLength={120} className={field} />
        </label>
        <label className="block">
          <span className={label}>{t.phone}</span>
          <input required name="phone" defaultValue={v.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" maxLength={16} className={field} />
          <span className="mt-1 block text-sm text-muted">{t.phoneHint}</span>
        </label>
      </div>

      {err && <p role="alert" className="rounded-btn bg-emergency-soft px-3 py-2 text-[0.95rem] text-emergency-hover">{err}</p>}
      <div>
        <button type="submit" disabled={pending} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary-ink px-8 font-medium text-surface transition hover:bg-text disabled:opacity-70 sm:w-auto">
          {pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {t.sending}</> : t.send}
        </button>
        <p className="mt-3 flex items-start gap-1.5 text-sm text-muted"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {t.privacy}</p>
      </div>
    </form>
  );
}
