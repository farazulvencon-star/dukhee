"use client";

import { startTransition, useActionState, useRef, useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { applyHealthCard, type HealthCardState } from "@/app/(site)/health-card/actions";
import { divisions, districtBn, divisionBn } from "@/lib/districts";
import { cn } from "@/lib/cn";
import { normalizePhone } from "@/lib/phone";
import { num, type Lang } from "@/lib/i18n";

/*
 * হেলথ কার্ডের আবেদন — নার্সের ফর্মের মতোই ৪ ধাপ (একবারে একটা প্রশ্নের দল, উপরে অগ্রগতি)। সব ঘর বাধ্যতামূলক।
 * সব ধাপ একটাই <form>-এ থাকে (লুকানো ধাপের লেখাও থেকে যায়), শেষ ধাপে জমা।
 */
const T = {
  en: {
    steps: ["Reason", "Family", "Card holder", "Contact"],
    stepOf: (a: string, b: string) => `Step ${a} of ${b}`,
    q: ["Who is the card for, and why?", "About the family", "Whose name goes on the card?", "How can we reach you?"],
    forWhom: "Card for", fors: { self: "Myself", parent: "My father or mother", family: "Someone else in the family" },
    reason: "Main reason",
    services: {
      low_income: ["Low income", "Hard to pay for treatment"],
      elderly: ["Elderly, no one to look after", "Living alone or without support"],
      disability: ["Person with disability", "Physical or other disability"],
      long_illness: ["Long-term illness", "Needs treatment again and again"],
      other: ["Other hardship", "We will hear it on the phone"],
    },
    family: "People in the family", familyPh: "e.g. 5",
    income: "Family income per month", incomes: { lt5k: "Below ৳5,000", "5to10k": "৳5,000–10,000", "10to20k": "৳10,000–20,000", gt20k: "Above ৳20,000" },
    occupation: "Work of the main earner", occupationPh: "e.g. day labourer, farmer",
    holder: "Card holder’s name", age: "Age", agePh: "e.g. 62",
    district: "District", pick: "Select district", address: "Village / area", addressPh: "Village, union or area",
    name: "Your name", phone: "Mobile number", phoneHint: "Our team will call this number to verify",
    agree: "The information I gave is true. I agree that the Dukhee team may call to check it.",
    back: "Back", next: "Next", send: "Send application", sending: "Sending…",
    summary: "Your application",
    okTitle: "Application received", ok: "Our team will call you to check the information. After checking, we will tell you about the card. Keep your phone close.",
    errors: { forWhom: "Please choose who the card is for.", reason: "Please choose the main reason.", family: "Please write how many people are in the family.", income: "Please choose the monthly income.", occupation: "Please write the main earner’s work.", holder: "Please write the card holder’s name.", age: "Please write the age.", district: "Please select the district.", address: "Please write the village or area.", name: "Please write your name.", phone: "Please give a correct mobile number (01XXXXXXXXX).", agree: "Please confirm that the information is true.", busy: "You sent many applications. Please wait a few minutes.", server: "Sorry, it could not be sent. Please try again a little later." },
    privacy: "Your information is only used by the Dukhee team to check this application. Applying is free.",
  },
  bn: {
    steps: ["কারণ", "পরিবার", "কার্ডধারী", "যোগাযোগ"],
    stepOf: (a: string, b: string) => `ধাপ ${a} / ${b}`,
    q: ["কার্ড কার জন্য, কেন দরকার?", "পরিবারের কথা", "কার্ডে কার নাম থাকবে?", "আপনার সাথে কীভাবে যোগাযোগ করব?"],
    forWhom: "কার্ড কার জন্য", fors: { self: "আমার নিজের", parent: "বাবা বা মায়ের", family: "পরিবারের অন্য কারো" },
    reason: "মূল কারণ",
    services: {
      low_income: ["আয় কম", "চিকিৎসার খরচ চালানো কঠিন"],
      elderly: ["বয়স্ক, দেখার কেউ নেই", "একা থাকেন বা সাহায্য নেই"],
      disability: ["প্রতিবন্ধী মানুষ", "শারীরিক বা অন্য প্রতিবন্ধিতা"],
      long_illness: ["লম্বা সময়ের রোগ", "বারবার চিকিৎসা লাগে"],
      other: ["অন্য কষ্ট", "ফোনে আমরা শুনে নেব"],
    },
    family: "পরিবারে কতজন", familyPh: "যেমন: ৫",
    income: "পরিবারের মাসিক আয়", incomes: { lt5k: "৫,০০০ টাকার কম", "5to10k": "৫,০০০–১০,০০০ টাকা", "10to20k": "১০,০০০–২০,০০০ টাকা", gt20k: "২০,০০০ টাকার বেশি" },
    occupation: "যিনি আয় করেন, তাঁর কাজ", occupationPh: "যেমন: দিনমজুর, কৃষক",
    holder: "কার্ডধারীর নাম", age: "বয়স", agePh: "যেমন: ৬২",
    district: "জেলা", pick: "জেলা বাছুন", address: "গ্রাম / এলাকা", addressPh: "গ্রাম, ইউনিয়ন বা এলাকা",
    name: "আপনার নাম", phone: "মোবাইল নম্বর", phoneHint: "যাচাইয়ের জন্য এই নম্বরে আমাদের টিম ফোন করবে",
    agree: "আমার দেওয়া তথ্য সত্য। দূঃখি টিম ফোন করে যাচাই করতে পারবে।",
    back: "আগের ধাপ", next: "পরের ধাপ", send: "আবেদন পাঠান", sending: "পাঠানো হচ্ছে…",
    summary: "আপনার আবেদন",
    okTitle: "আবেদন পেয়েছি", ok: "আমাদের টিম ফোন করে তথ্য যাচাই করবে। যাচাইয়ের পর কার্ডের কথা জানাব। ফোনটা কাছে রাখুন।",
    errors: { forWhom: "কার্ড কার জন্য বাছুন।", reason: "মূল কারণ বাছুন।", family: "পরিবারে কতজন লিখুন।", income: "মাসিক আয় বাছুন।", occupation: "যিনি আয় করেন তাঁর কাজ লিখুন।", holder: "কার্ডধারীর নাম লিখুন।", age: "বয়স লিখুন।", district: "জেলা বাছুন।", address: "গ্রাম বা এলাকা লিখুন।", name: "আপনার নাম লিখুন।", phone: "সঠিক মোবাইল নম্বর দিন (০১XXXXXXXXX)।", agree: "তথ্য সত্য — এখানে টিক দিন।", busy: "অনেকবার আবেদন পাঠিয়েছেন। কয়েক মিনিট পরে চেষ্টা করুন।", server: "দুঃখিত, এখন পাঠানো গেল না। একটু পরে আবার চেষ্টা করুন।" },
    privacy: "আপনার তথ্য শুধু এই আবেদন যাচাইয়ে দূঃখি টিম ব্যবহার করবে। আবেদন বিনামূল্যে।",
  },
};

type Err = NonNullable<HealthCardState["error"]>;
// কোন ধাপে কোন ঘর
const STEP_FIELDS: Err[][] = [["forWhom", "reason"], ["family", "income", "occupation"], ["holder", "age", "district", "address"], ["name", "phone", "agree"]];
const stepOfError = (e?: Err) => Math.max(0, STEP_FIELDS.findIndex((s) => e && s.includes(e)));
const initial: HealthCardState = { status: "idle" };

export default function HealthCardForm({ lang, district }: { lang: Lang; district?: string | null }) {
  const t = T[lang];
  const [state, action, pending] = useActionState(applyHealthCard, initial);
  const v = state.values ?? {};
  const [step, setStep] = useState(0);
  const [localErr, setLocalErr] = useState<Err | null>(null);
  const [dist, setDist] = useState(v.district ?? district ?? "");
  const [seenErr, setSeenErr] = useState<HealthCardState | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [summary, setSummary] = useState<string[]>([]);

  // সার্ভারের ভুল এলে সেই ঘরের ধাপে ফিরে যাই
  if (state.status === "error" && seenErr !== state) {
    setSeenErr(state);
    setStep(stepOfError(state.error));
    setLocalErr(null);
  }

  const field = "min-h-12 w-full rounded-btn border border-border bg-surface px-3.5 text-base outline-none transition placeholder:text-muted/70 focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)]";
  const label = "mb-1.5 block text-[0.95rem] text-text";
  const pill = "flex min-h-12 cursor-pointer items-center justify-center rounded-btn border border-border bg-surface px-3 text-center text-[0.95rem] text-text/80 transition hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary-soft peer-checked:text-primary-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary";

  if (state.status === "ok") {
    return (
      <div role="status" className="px-2 py-10 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary-soft text-primary-ink"><Check className="h-7 w-7" aria-hidden /></span>
        <p className="mt-4 font-heading text-2xl font-medium">{t.okTitle}</p>
        <p className="mx-auto mt-2 max-w-md text-muted">{t.ok}</p>
      </div>
    );
  }

  const check = (s: number): Err | null => {
    const fd = new FormData(formRef.current!);
    const g = (k: string) => String(fd.get(k) ?? "").trim();
    for (const f of STEP_FIELDS[s]) {
      const val = g(f);
      if (f === "agree" ? val !== "yes" : f === "phone" ? !normalizePhone(val) : f === "family" ? !(Number(val.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)))) >= 1) : f === "age" ? val.length < 1 : val.length < (["forWhom", "reason", "income", "district"].includes(f) ? 1 : 2)) return f;
    }
    return null;
  };
  const next = () => {
    const e = check(step);
    setLocalErr(e);
    if (e) return;
    if (step === 2) {
      const fd = new FormData(formRef.current!);
      const r = String(fd.get("reason") ?? "") as keyof typeof t.services;
      setSummary([String(fd.get("holder") ?? ""), t.services[r]?.[0] ?? "", t.incomes[fd.get("income") as keyof typeof t.incomes] ?? "", (lang === "bn" ? districtBn[dist] : dist) || dist].filter(Boolean));
    }
    setStep((x) => Math.min(3, x + 1));
    // ফোনে পরের ধাপের শুরু যেন চোখের সামনে থাকে
    const top = formRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < 3) return next();
    const bad = check(3);
    setLocalErr(bad);
    if (bad) return;
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };
  const err = localErr ? t.errors[localErr] : state.status === "error" && seenErr === state ? t.errors[state.error ?? "server"] : null;
  const radios = (name: string, opts: Record<string, string>, cols: string, def?: string) => (
    <div className={cn("grid gap-2", cols)}>
      {Object.entries(opts).map(([k, l]) => (
        <label key={k}>
          <input type="radio" name={name} value={k} defaultChecked={(v[name] || def) === k} onChange={() => setLocalErr(null)} className="peer sr-only" />
          <span className={pill}>{l}</span>
        </label>
      ))}
    </div>
  );

  return (
    <form ref={formRef} className="scroll-mt-40" onSubmit={submit} onInput={() => localErr && setLocalErr(null)} noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      {/* অগ্রগতি */}
      <ol className="grid grid-cols-4 gap-2" aria-label={t.stepOf(num(lang, step + 1), num(lang, 4))}>
        {t.steps.map((s, i) => (
          <li key={s}>
            <span className={cn("block h-1 rounded-full transition-colors", i <= step ? "bg-primary" : "bg-border")} />
            <span className={cn("mt-2 block text-sm", i === step ? "text-primary-ink" : "text-muted")}>{s}</span>
          </li>
        ))}
      </ol>

      <div className="mt-8 min-h-[18rem]">
        <p className="text-sm text-muted">{t.stepOf(num(lang, step + 1), num(lang, 4))}</p>
        <h3 className="mt-1 font-heading text-xl font-medium sm:text-2xl">{t.q[step]}</h3>

        {/* ধাপ ১ — কার জন্য, কেন */}
        <div className={cn("mt-6 grid gap-6", step !== 0 && "hidden")}>
          <fieldset><legend className={label}>{t.forWhom}</legend>{radios("forWhom", t.fors, "grid-cols-1 sm:grid-cols-3")}</fieldset>
          <fieldset>
            <legend className={label}>{t.reason}</legend>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(t.services).map(([k, [title, sub]]) => (
                <label key={k}>
                  <input type="radio" name="reason" value={k} defaultChecked={v.reason === k} onChange={() => setLocalErr(null)} className="peer sr-only" />
                  <span className="flex h-full cursor-pointer items-start gap-3 rounded-card border border-border bg-surface p-4 transition hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary-soft peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary [&>i]:peer-checked:border-primary [&>i]:peer-checked:bg-primary">
                    <i aria-hidden className="mt-1 h-4 w-4 shrink-0 rounded-full border-2 border-border bg-surface not-italic" />
                    <span>
                      <span className="block font-medium">{title}</span>
                      <span className="mt-0.5 block text-sm text-muted">{sub}</span>
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* ধাপ ২ — পরিবার */}
        <div className={cn("mt-6 grid gap-6", step !== 1 && "hidden")}>
          <fieldset><legend className={label}>{t.income}</legend>{radios("income", t.incomes, "grid-cols-2 sm:grid-cols-4")}</fieldset>
          <div className="grid gap-5 sm:grid-cols-[12rem_1fr]">
            <label className="block">
              <span className={label}>{t.family}</span>
              <input name="family" defaultValue={v.family} inputMode="numeric" maxLength={3} placeholder={t.familyPh} className={field} />
            </label>
            <label className="block">
              <span className={label}>{t.occupation}</span>
              <input name="occupation" defaultValue={v.occupation} maxLength={120} placeholder={t.occupationPh} className={field} />
            </label>
          </div>
        </div>

        {/* ধাপ ৩ — কার্ডধারী */}
        <div className={cn("mt-6 grid gap-5 sm:grid-cols-2", step !== 2 && "hidden")}>
          <label className="block">
            <span className={label}>{t.holder}</span>
            <input name="holder" defaultValue={v.holder} maxLength={120} className={field} />
          </label>
          <label className="block">
            <span className={label}>{t.age}</span>
            <input name="age" defaultValue={v.age} inputMode="numeric" maxLength={20} placeholder={t.agePh} className={field} />
          </label>
          <label className="block">
            <span className={label}>{t.district}</span>
            <select name="district" value={dist} onChange={(e) => { setDist(e.target.value); setLocalErr(null); }} className={field}>
              <option value="">{t.pick}</option>
              {Object.entries(divisions).map(([div, list]) => (
                <optgroup key={div} label={lang === "bn" ? divisionBn[div] : div}>
                  {list.map((d) => <option key={d} value={d}>{lang === "bn" ? districtBn[d] ?? d : d}</option>)}
                </optgroup>
              ))}
            </select>
          </label>
          <label className="block">
            <span className={label}>{t.address}</span>
            <input name="address" defaultValue={v.address} maxLength={200} placeholder={t.addressPh} className={field} />
          </label>
        </div>

        {/* ধাপ ৪ — যোগাযোগ */}
        <div className={cn("mt-6", step !== 3 && "hidden")}>
          {summary.length > 0 && (
            <div className="mb-6 rounded-card bg-background px-4 py-3">
              <p className="text-sm text-muted">{t.summary}</p>
              <p className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-[0.95rem]">
                {summary.map((s, i) => <span key={s + i} className="flex items-center gap-2">{i > 0 && <span aria-hidden className="text-muted">·</span>}{s}</span>)}
              </p>
            </div>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className={label}>{t.name}</span>
              <input name="name" defaultValue={v.name} autoComplete="name" maxLength={120} className={field} />
            </label>
            <label className="block">
              <span className={label}>{t.phone}</span>
              <input name="phone" defaultValue={v.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" maxLength={16} className={field} />
              <span className="mt-1 block text-sm text-muted">{t.phoneHint}</span>
            </label>
          </div>
          <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-card border border-border p-4">
            <input type="checkbox" name="agree" value="yes" defaultChecked={Boolean(v.name)} onChange={() => setLocalErr(null)} className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-primary-ink)]" />
            <span className="text-[0.95rem]">{t.agree}</span>
          </label>
          <p className="mt-4 text-sm text-muted">{t.privacy}</p>
        </div>
      </div>

      {err && <p role="alert" className="mt-5 rounded-btn bg-emergency-soft px-3.5 py-2.5 text-[0.95rem] text-emergency-hover">{err}</p>}

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
        {step > 0 ? (
          <button type="button" onClick={() => { setStep((x) => x - 1); setLocalErr(null); }} className="inline-flex min-h-12 items-center rounded-full px-4 text-muted transition hover:bg-background hover:text-text">{t.back}</button>
        ) : <span />}
        {step < 3 ? (
          <button key="next" type="button" onClick={next} className="inline-flex min-h-12 items-center rounded-full bg-primary-ink px-8 font-medium text-surface transition hover:bg-text">{t.next}</button>
        ) : (
          <button key="send" type="submit" disabled={pending} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary-ink px-8 font-medium text-surface transition hover:bg-text disabled:opacity-70">
            {pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {t.sending}</> : t.send}
          </button>
        )}
      </div>
    </form>
  );
}
