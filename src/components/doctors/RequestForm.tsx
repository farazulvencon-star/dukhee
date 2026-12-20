"use client";

import { useActionState } from "react";
import { CheckCircle2, Headset, Loader2, ShieldCheck } from "lucide-react";
import { requestDoctor, type RequestState } from "@/app/(site)/doctors/actions";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    title: "Get an appointment through Dukhee", titleGeneral: "Tell us what you need", titleHospital: "Contact through Dukhee",
    leadHospital: "Hospital numbers are not shared. Leave your number — our team will call you and arrange the test, admission or doctor’s serial.",
    problemPhHospital: "For example: need an ultrasound, want to admit my mother", whenHospital: "When do you need it?",
    lead: "Doctors’ numbers are not shared. Leave your number — our team will call you, help you choose and book the serial.",
    leadGeneral: "Not sure which doctor? Write your problem — our team will find the right doctor near you and call you.",
    name: "Your name", phone: "Mobile number", phoneHint: "Our team will call this number", problem: "Your problem (optional)", problemPh: "For example: fever for 3 days, chest pain",
    when: "When do you want to see the doctor?", today: "Today", tomorrow: "Tomorrow", week: "This week", any: "Any time",
    send: "Request a call", sending: "Sending…",
    okTitle: "Request received!", ok: "Our team will call you soon to arrange the appointment. Please keep your phone close.",
    another: "Send another request",
    errName: "Please write your name.", errPhone: "Please give a correct Bangladeshi mobile number (01XXXXXXXXX).",
    errBusy: "You have sent many requests. Please wait a few minutes.", errServer: "Sorry, we couldn’t send it right now. Please try again a little later.",
    privacy: "Your number is only used by the Dukhee team for this request.",
  },
  bn: {
    title: "দূঃখির মাধ্যমে সিরিয়াল নিন", titleGeneral: "আপনার কী দরকার, জানান", titleHospital: "দূঃখির মাধ্যমে যোগাযোগ করুন",
    leadHospital: "হাসপাতালের নম্বর দেওয়া হয় না। আপনার নম্বর দিন — আমাদের টিম ফোন করে টেস্ট, ভর্তি বা ডাক্তারের সিরিয়াল ঠিক করে দেবে।",
    problemPhHospital: "যেমন: আলট্রাসনোগ্রাম করাতে চাই, মাকে ভর্তি করাতে চাই", whenHospital: "কবে দরকার?",
    lead: "ডাক্তারের নম্বর দেওয়া হয় না। আপনার নম্বর দিন — আমাদের টিম আপনাকে ফোন করবে, ডাক্তার বাছতে সাহায্য করবে আর সিরিয়াল করে দেবে।",
    leadGeneral: "কোন ডাক্তার দেখাবেন বুঝতে পারছেন না? সমস্যাটা লিখুন — আমাদের টিম আপনার কাছের ঠিক ডাক্তার খুঁজে আপনাকে ফোন করবে।",
    name: "আপনার নাম", phone: "মোবাইল নম্বর", phoneHint: "এই নম্বরে আমাদের টিম ফোন করবে", problem: "আপনার সমস্যা (না লিখলেও চলবে)", problemPh: "যেমন: ৩ দিন ধরে জ্বর, বুকে ব্যথা",
    when: "কবে ডাক্তার দেখাতে চান?", today: "আজ", tomorrow: "আগামীকাল", week: "এই সপ্তাহে", any: "যেকোনো দিন",
    send: "ফোন করার অনুরোধ পাঠান", sending: "পাঠানো হচ্ছে…",
    okTitle: "অনুরোধ পেয়েছি!", ok: "আমাদের টিম শিগগিরই আপনাকে ফোন করে সিরিয়ালের ব্যবস্থা করবে। ফোনটা কাছে রাখুন।",
    another: "আরেকটি অনুরোধ পাঠান",
    errName: "আপনার নাম লিখুন।", errPhone: "সঠিক মোবাইল নম্বর দিন (০১XXXXXXXXX)।",
    errBusy: "অনেকবার অনুরোধ পাঠিয়েছেন। কয়েক মিনিট পরে আবার চেষ্টা করুন।", errServer: "দুঃখিত, এখন পাঠানো গেল না। একটু পরে আবার চেষ্টা করুন।",
    privacy: "আপনার নম্বর শুধু এই কাজের জন্য দূঃখি টিম ব্যবহার করবে।",
  },
};

const initial: RequestState = { status: "idle" };

export default function RequestForm({ lang, doctorId, hospitalId, hospital, district, general, className, bare }: { lang: Lang; doctorId?: number; hospitalId?: number; hospital?: boolean; district?: string | null; general?: boolean; className?: string; bare?: boolean }) {
  const t = T[lang];
  // hospital = হাসপাতালের পাতা (নমুনা হলে hospitalId থাকে না, শুধু লেখা বদলায়)
  const [state, action, pending] = useActionState(requestDoctor, initial);
  const field = "min-h-12 w-full rounded-btn border border-border bg-surface px-3 text-base outline-none transition placeholder:text-muted focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)]";

  if (state.status === "ok") {
    return (
      <div className={cn("rounded-card border border-primary bg-primary-soft p-5 text-center sm:p-6", className)} role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary-ink" aria-hidden />
        <p className="mt-3 font-heading text-xl font-bold">{t.okTitle}</p>
        <p className="mt-2 text-text">{t.ok}</p>
        <button type="button" onClick={() => window.location.reload()} className="mt-4 min-h-11 rounded-full px-4 font-semibold text-primary-ink hover:bg-surface">{t.another}</button>
      </div>
    );
  }

  const err = state.status === "error" ? { name: t.errName, phone: t.errPhone, busy: t.errBusy, server: t.errServer }[state.error ?? "server"] : null;

  return (
    <form action={action} className={cn(!bare && "rounded-card border border-border bg-surface p-5 shadow-soft sm:p-6", className)} noValidate>
      <div className={cn("flex items-start gap-3", bare && "hidden")}>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-ink"><Headset className="h-6 w-6" aria-hidden /></span>
        <div>
          <h2 className="font-heading text-xl font-bold leading-tight">{hospital ? t.titleHospital : general ? t.titleGeneral : t.title}</h2>
          <p className="mt-1 text-[0.95rem] text-muted">{hospital ? t.leadHospital : general ? t.leadGeneral : t.lead}</p>
        </div>
      </div>

      <input type="hidden" name="doctor_id" value={doctorId ?? ""} />
      <input type="hidden" name="hospital_id" value={hospitalId ?? ""} />
      <input type="hidden" name="district" value={district ?? ""} />
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="mt-5 grid gap-4">
        <label className="block">
          <span className="mb-1 block font-semibold">{t.name}</span>
          <input name="name" defaultValue={state.values?.name} required autoComplete="name" maxLength={120} className={field} aria-invalid={state.error === "name" || undefined} />
        </label>
        <label className="block">
          <span className="mb-1 block font-semibold">{t.phone}</span>
          <input name="phone" defaultValue={state.values?.phone} required type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" maxLength={16} className={field} aria-invalid={state.error === "phone" || undefined} aria-describedby="rq-phone-hint" />
          <span id="rq-phone-hint" className="mt-1 block text-sm text-muted">{t.phoneHint}</span>
        </label>
        <label className="block">
          <span className="mb-1 block font-semibold">{t.problem}</span>
          <textarea name="problem" defaultValue={state.values?.problem} rows={general ? 3 : 2} maxLength={500} placeholder={hospital ? t.problemPhHospital : t.problemPh} className={cn(field, "py-2.5")} />
        </label>
        <fieldset>
          <legend className="mb-1 font-semibold">{hospital ? t.whenHospital : t.when}</legend>
          <div className="grid grid-cols-2 gap-2">
            {(["today", "tomorrow", "week", "any"] as const).map((w) => (
              <label key={w} className="relative">
                <input type="radio" name="when" value={w} defaultChecked={w === (state.values?.when ?? "any")} className="peer sr-only" />
                <span className="flex min-h-11 cursor-pointer items-center justify-center rounded-btn border border-border px-2 text-center text-[0.95rem] font-semibold text-muted transition peer-checked:border-primary peer-checked:bg-primary-soft peer-checked:text-primary-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary">
                  {t[w]}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {err && <p className="mt-4 rounded-btn bg-emergency-soft px-3 py-2 text-[0.95rem] font-semibold text-emergency-hover" role="alert">{err}</p>}

      <button type="submit" disabled={pending} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-btn bg-primary px-5 text-lg font-semibold text-surface transition hover:bg-primary-hover disabled:opacity-70">
        {pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {t.sending}</> : t.send}
      </button>
      <p className="mt-3 flex items-start gap-1.5 text-sm text-muted"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {t.privacy}</p>
    </form>
  );
}
