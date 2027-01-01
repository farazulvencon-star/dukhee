"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { requestAmbulance, type AmbulanceState } from "@/app/(site)/ambulance/actions";
import { divisions, districtBn, divisionBn } from "@/lib/districts";
import { EMERGENCY_TEL } from "@/lib/nav";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    kind: "Which ambulance?", regular: "Regular", ac: "AC", icu: "ICU", unsure: "Not sure",
    needed: "When?", now: "Right now", today: "Later today", later: "Another day",
    district: "District", pick: "Select district", pickup: "Where is the patient?", pickupPh: "Village / area, road, a landmark",
    destination: "Going to", destinationPh: "For example: district sadar hospital",
    name: "Your name", phone: "Your mobile number", phoneHint: "Our team will call this number",
    note: "Patient’s condition", notePh: "e.g. breathing trouble, needs oxygen",
    send: "Ask for an ambulance", sending: "Sending…",
    okTitle: "Request received!", ok: "Our team will call you and help find an ambulance near you. Keep your phone close. If the patient’s life is in danger, call 999 now.", call: "Call 999",
    errors: { district: "Please select the district.", pickup: "Please write where the patient is.", destination: "Please write where the patient will go.", note: "Please write how the patient is.", name: "Please write your name.", phone: "Please give a correct mobile number (01XXXXXXXXX).", busy: "You sent many requests. Please wait a few minutes.", server: "Sorry, it could not be sent. Please call 999 if it is urgent." },
    privacy: "Your number is only used by the Dukhee team for this request. No payment is taken here.",
  },
  bn: {
    kind: "কেমন অ্যাম্বুলেন্স?", regular: "সাধারণ", ac: "এসি", icu: "আইসিইউ", unsure: "জানি না",
    needed: "কখন লাগবে?", now: "এখনই", today: "আজ পরে", later: "অন্য দিন",
    district: "জেলা", pick: "জেলা বাছুন", pickup: "রোগী কোথায় আছেন?", pickupPh: "গ্রাম / এলাকা, রাস্তা, চেনা কোনো জায়গা",
    destination: "কোথায় যাবেন?", destinationPh: "যেমন: জেলা সদর হাসপাতাল",
    name: "আপনার নাম", phone: "আপনার মোবাইল নম্বর", phoneHint: "এই নম্বরে আমাদের টিম ফোন করবে",
    note: "রোগীর অবস্থা", notePh: "যেমন: শ্বাসকষ্ট, অক্সিজেন লাগবে",
    send: "অ্যাম্বুলেন্স চাই", sending: "পাঠানো হচ্ছে…",
    okTitle: "অনুরোধ পেয়েছি!", ok: "আমাদের টিম আপনাকে ফোন করে কাছের অ্যাম্বুলেন্স খুঁজে দিতে সাহায্য করবে। ফোনটা কাছে রাখুন। রোগীর জীবন ঝুঁকিতে থাকলে এখনই ৯৯৯-এ ফোন করুন।", call: "৯৯৯-এ কল করুন",
    errors: { district: "জেলা বাছুন।", pickup: "রোগী কোথায় আছেন লিখুন।", destination: "কোথায় যাবেন লিখুন।", note: "রোগীর অবস্থা লিখুন।", name: "আপনার নাম লিখুন।", phone: "সঠিক মোবাইল নম্বর দিন (০১XXXXXXXXX)।", busy: "অনেকবার অনুরোধ পাঠিয়েছেন। কয়েক মিনিট পরে চেষ্টা করুন।", server: "দুঃখিত, এখন পাঠানো গেল না। জরুরি হলে ৯৯৯-এ ফোন করুন।" },
    privacy: "আপনার নম্বর শুধু এই কাজের জন্য দূঃখি টিম ব্যবহার করবে। এখানে কোনো টাকা নেওয়া হয় না।",
  },
};

const initial: AmbulanceState = { status: "idle" };

export default function AmbulanceForm({ lang, district }: { lang: Lang; district?: string | null }) {
  const t = T[lang];
  const [state, action, pending] = useActionState(requestAmbulance, initial);
  const v = state.values ?? {};
  const [dist, setDist] = useState(v.district ?? district ?? "");
  const field = "min-h-12 w-full rounded-btn border border-border bg-surface px-3 text-base outline-none transition placeholder:text-muted focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)]";
  const chip = "flex min-h-11 cursor-pointer items-center justify-center rounded-btn border border-border px-2 text-center text-[0.95rem] text-muted transition peer-checked:border-emergency peer-checked:bg-emergency-soft peer-checked:font-medium peer-checked:text-emergency peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary";
  const label = "mb-1.5 block text-[0.95rem] font-medium";

  if (state.status === "ok") {
    return (
      <div role="status" className="rounded-card border border-border bg-surface p-6 text-center">
        <CheckCircle2 className="mx-auto h-11 w-11 text-primary-ink" aria-hidden />
        <p className="mt-3 font-heading text-xl font-medium">{t.okTitle}</p>
        <p className="mt-2 text-muted">{t.ok}</p>
        <a href={EMERGENCY_TEL} className="mt-5 inline-flex min-h-12 items-center rounded-full border border-emergency/40 px-6 font-medium text-emergency hover:bg-emergency-soft">{t.call}</a>
      </div>
    );
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };
  const err = state.status === "error" ? t.errors[state.error ?? "server"] : null;

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="grid gap-5 md:grid-cols-2">
        <fieldset>
          <legend className={label}>{t.kind}</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(["regular", "ac", "icu", "unsure"] as const).map((k) => (
              <label key={k}>
                <input type="radio" name="kind" value={k} defaultChecked={(v.kind || "unsure") === k} className="peer sr-only" />
                <span className={chip}>{t[k]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={label}>{t.needed}</legend>
          <div className="grid grid-cols-3 gap-2">
            {(["now", "today", "later"] as const).map((w) => (
              <label key={w}>
                <input type="radio" name="needed" value={w} defaultChecked={(v.needed || "now") === w} className="peer sr-only" />
                <span className={chip}>{t[w]}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        <label className="block">
          <span className={label}>{t.district}</span>
          <select required aria-required name="district" value={dist} onChange={(e) => setDist(e.target.value)} className={field}>
            <option value="">{t.pick}</option>
            {Object.entries(divisions).map(([div, list]) => (
              <optgroup key={div} label={lang === "bn" ? divisionBn[div] : div}>
                {list.map((d) => <option key={d} value={d}>{lang === "bn" ? districtBn[d] ?? d : d}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={label}>{t.pickup}</span>
          <input required aria-required name="pickup" defaultValue={v.pickup} maxLength={160} placeholder={t.pickupPh} className={field} />
        </label>
        <label className="block">
          <span className={label}>{t.destination}</span>
          <input required aria-required name="destination" defaultValue={v.destination} maxLength={160} placeholder={t.destinationPh} className={field} />
        </label>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        <label className="block">
          <span className={label}>{t.name}</span>
          <input required aria-required name="name" defaultValue={v.name} autoComplete="name" maxLength={120} className={field} />
        </label>
        <label className="block">
          <span className={label}>{t.phone}</span>
          <input required aria-required name="phone" defaultValue={v.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" maxLength={16} className={field} />
          <span className="mt-1 block text-sm text-muted">{t.phoneHint}</span>
        </label>
        <label className="block">
          <span className={label}>{t.note}</span>
          <input required aria-required name="note" defaultValue={v.note} maxLength={500} placeholder={t.notePh} className={field} />
        </label>
      </div>

      {err && <p role="alert" className="rounded-btn bg-emergency-soft px-3 py-2 text-[0.95rem] text-emergency-hover">{err}</p>}
      <div>
        <button type="submit" disabled={pending} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-emergency px-8 font-medium text-surface transition hover:bg-emergency-hover disabled:opacity-70 sm:w-auto">
          {pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {t.sending}</> : t.send}
        </button>
        <p className="mt-3 flex items-start gap-1.5 text-sm text-muted"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {t.privacy}</p>
      </div>
    </form>
  );
}
