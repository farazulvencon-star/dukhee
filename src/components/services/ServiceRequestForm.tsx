"use client";

import { startTransition, useActionState, useRef, useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { requestService, type ServiceState } from "@/app/actions/serviceRequest";
import { SERVICE_TEXT, SERVICE_TIMINGS, type ServiceKey } from "@/lib/serviceConfig";
import { divisions, districtBn, divisionBn } from "@/lib/districts";
import { cn } from "@/lib/cn";
import { normalizePhone } from "@/lib/phone";
import { num, type Lang } from "@/lib/i18n";

/*
 * সেবার অনুরোধ (সিরিয়াল/ল্যাব/মা ও শিশু/ফিজিও/ক্যাম্প) — নার্সের ফর্মের মতোই ৪ ধাপ; লেখা আসে serviceConfig থেকে (একবারে একটা প্রশ্নের দল, উপরে অগ্রগতি)। সব ঘর বাধ্যতামূলক।
 * সব ধাপ একটাই <form>-এ থাকে (লুকানো ধাপের লেখাও থেকে যায়), শেষ ধাপে জমা।
 */
const T = {
  en: {
    stepOf: (a: string, b: string) => `Step ${a} of ${b}`,
    district: "District", pick: "Select district", name: "Your name", phone: "Mobile number", phoneHint: "Our team will call this number",
    back: "Back", next: "Next", send: "Send request", sending: "Sending…", summary: "Your request",
    errors: { choice: "Please choose one.", timing: "Please choose when.", district: "Please select the district.", place: "Please fill this in.", info: "Please fill this in.", note: "Please write a little more.", name: "Please write your name.", phone: "Please give a correct mobile number (01XXXXXXXXX).", busy: "You sent many requests. Please wait a few minutes.", server: "Sorry, it could not be sent. Please try again a little later." },
    privacy: "Your number is only used by the Dukhee team for this request. No payment is taken here.",
  },
  bn: {
    stepOf: (a: string, b: string) => `ধাপ ${a} / ${b}`,
    district: "জেলা", pick: "জেলা বাছুন", name: "আপনার নাম", phone: "মোবাইল নম্বর", phoneHint: "এই নম্বরে আমাদের টিম ফোন করবে",
    back: "আগের ধাপ", next: "পরের ধাপ", send: "অনুরোধ পাঠান", sending: "পাঠানো হচ্ছে…", summary: "আপনার অনুরোধ",
    errors: { choice: "যেকোনো একটা বাছুন।", timing: "কবে, বাছুন।", district: "জেলা বাছুন।", place: "এই ঘরটা লিখুন।", info: "এই ঘরটা লিখুন।", note: "আরেকটু লিখুন।", name: "আপনার নাম লিখুন।", phone: "সঠিক মোবাইল নম্বর দিন (০১XXXXXXXXX)।", busy: "অনেকবার অনুরোধ পাঠিয়েছেন। কয়েক মিনিট পরে চেষ্টা করুন।", server: "দুঃখিত, এখন পাঠানো গেল না। একটু পরে আবার চেষ্টা করুন।" },
    privacy: "আপনার নম্বর শুধু এই কাজের জন্য দূঃখি টিম ব্যবহার করবে। এখানে কোনো টাকা নেওয়া হয় না।",
  },
};

type Err = NonNullable<ServiceState["error"]>;
// কোন ধাপে কোন ঘর
const STEP_FIELDS: Err[][] = [["choice"], ["timing"], ["district", "place", "info", "note"], ["name", "phone"]];
const stepOfError = (e?: Err) => Math.max(0, STEP_FIELDS.findIndex((s) => e && s.includes(e)));
const initial: ServiceState = { status: "idle" };

export type PickedDoctor = { id: number; name: string; sub: string; place: string };

export default function ServiceRequestForm({ lang, serviceKey, district, choice, doctor }: { lang: Lang; serviceKey: ServiceKey; district?: string | null; choice?: string | null; doctor?: PickedDoctor | null }) {
  const t = T[lang];
  const s = SERVICE_TEXT[serviceKey][lang];
  const timings = Object.fromEntries(SERVICE_TIMINGS[serviceKey].map((k) => [k, s.timings[k]]));
  const [state, action, pending] = useActionState(requestService, initial);
  const v = state.values ?? {};
  const [step, setStep] = useState(0);
  const [localErr, setLocalErr] = useState<Err | null>(null);
  const [dist, setDist] = useState(v.district ?? district ?? "");
  const [seenErr, setSeenErr] = useState<ServiceState | null>(null);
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
        <p className="mt-4 font-heading text-2xl font-medium">{s.okT}</p>
        <p className="mx-auto mt-2 max-w-md text-muted">{s.ok}</p>
      </div>
    );
  }

  const check = (s: number): Err | null => {
    const fd = new FormData(formRef.current!);
    const g = (k: string) => String(fd.get(k) ?? "").trim();
    for (const f of STEP_FIELDS[s]) {
      const val = g(f);
      if (f === "phone" ? !normalizePhone(val) : f === "info" ? val.length < 1 : val.length < (f === "choice" || f === "timing" || f === "district" ? 1 : 2)) return f;
    }
    return null;
  };
  const next = () => {
    const e = check(step);
    setLocalErr(e);
    if (e) return;
    if (step === 2) {
      const fd = new FormData(formRef.current!);
      setSummary([s.choices[String(fd.get("choice") ?? "")]?.t ?? "", s.timings[String(fd.get("timing") ?? "")] ?? "", (lang === "bn" ? districtBn[dist] : dist) || dist].filter(Boolean));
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
      <input type="hidden" name="service" value={serviceKey} />
      {doctor && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-card border border-primary/40 bg-primary-soft/50 px-4 py-3">
          <input type="hidden" name="doctor_id" value={doctor.id} />
          <div className="min-w-0">
            <p className="text-sm text-primary-ink">{lang === "bn" ? "বাছাই করা ডাক্তার" : "Chosen doctor"}</p>
            <p className="font-medium">{doctor.name}</p>
            <p className="text-[0.95rem] text-muted">{doctor.sub}</p>
          </div>
          <a href="?#find" className="inline-flex min-h-11 items-center rounded-full border border-border bg-surface px-4 text-[0.95rem] font-medium text-primary-ink hover:border-primary-ink">{lang === "bn" ? "বদলান" : "Change"}</a>
        </div>
      )}

      {/* অগ্রগতি */}
      <ol className="grid grid-cols-4 gap-2" aria-label={t.stepOf(num(lang, step + 1), num(lang, 4))}>
        {s.stepNames.map((name, i) => (
          <li key={name}>
            <span className={cn("block h-1 rounded-full transition-colors", i <= step ? "bg-primary" : "bg-border")} />
            <span className={cn("mt-2 block text-sm", i === step ? "text-primary-ink" : "text-muted")}>{name}</span>
          </li>
        ))}
      </ol>

      <div className="mt-8 min-h-[18rem]">
        <p className="text-sm text-muted">{t.stepOf(num(lang, step + 1), num(lang, 4))}</p>
        <h3 className="mt-1 font-heading text-xl font-medium sm:text-2xl">{s.q[step]}</h3>

        {/* ধাপ ১ — সেবা */}
        <div className={cn("mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3", step !== 0 && "hidden")}>
          {Object.entries(s.choices).map(([k, { t: title, d: sub }]) => (
            <label key={k}>
              <input type="radio" name="choice" value={k} defaultChecked={(v.choice || choice) === k} onChange={() => setLocalErr(null)} className="peer sr-only" />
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

        {/* ধাপ ২ — সময় */}
        <div className={cn("mt-6 grid gap-6", step !== 1 && "hidden")}>
          <fieldset><legend className={label}>{s.timingL}</legend>{radios("timing", timings, "grid-cols-1 sm:grid-cols-3")}</fieldset>
        </div>

        {/* ধাপ ৩ — রোগী */}
        <div className={cn("mt-6 grid gap-5 sm:grid-cols-2", step !== 2 && "hidden")}>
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
            <span className={label}>{s.placeL}</span>
            <input name="place" defaultValue={v.place ?? doctor?.place} maxLength={200} placeholder={s.placePh} className={field} />
          </label>
          <label className="block">
            <span className={label}>{s.infoL}</span>
            <input name="info" defaultValue={v.info} maxLength={60} placeholder={s.infoPh} className={field} />
          </label>
          <label className="block">
            <span className={label}>{s.noteL}</span>
            <input name="note" defaultValue={v.note} maxLength={500} placeholder={s.notePh} className={field} />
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
          <p className="mt-5 text-sm text-muted">{t.privacy}</p>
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
