"use client";

import { useActionState, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Film, ImagePlus, Loader2, Lock, PenLine, Star, X } from "lucide-react";
import { submitReview, type ReviewState } from "@/app/(site)/doctors/actions";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    open: "Write a review", title: "Share your experience", lead: "Our team checks every review before it shows.",
    loginTitle: "Log in to write a review", loginText: "So that every review comes from a real patient.", login: "Log in", register: "Create account",
    rating: "Your rating", stars: ["Very bad", "Bad", "Okay", "Good", "Very good"], comment: "What was your experience? (optional)", commentPh: "For example: listened carefully, explained the medicine well", commentPhHospital: "For example: clean, staff were helpful, test report came on time",
    proof: "Proof of visit (optional)", proofHint: "Photo of a prescription, bill, report or serial slip, or a short video. Up to 3 files.",
    add: "Add photo or video", remove: "Remove", private: "Only the Dukhee team sees this. It is never published.",
    send: "Submit review", sending: "Sending…", cancel: "Cancel",
    okTitle: "Thank you!", ok: "Your review will show here after our team checks it.",
    sampleOk: "This is a sample profile, so nothing was saved. On a real doctor’s page your review goes to our team for checking.",
    errors: {
      login: "Please log in again.", rating: "Please choose the stars.", comment: "Please write a little more, or leave it empty.",
      fileType: "Only photos (JPG, PNG, WEBP, HEIC) or videos (MP4, MOV, WEBM, 3GP) can be added.",
      fileSize: "File is too big. Photo up to 8 MB, video up to 30 MB, total 40 MB.", fileCount: "You can add up to 3 files.",
      duplicate: "You already reviewed this recently. Thank you!",
      busy: "Too many reviews in a short time. Please try later.", server: "Sorry, we couldn’t send it now. Please try again later.",
    },
  },
  bn: {
    open: "রিভিউ লিখুন", title: "আপনার অভিজ্ঞতা জানান", lead: "প্রতিটি রিভিউ আমাদের টিম দেখে তারপর প্রকাশ করে।",
    loginTitle: "রিভিউ দিতে লগ ইন করুন", loginText: "যাতে প্রতিটি রিভিউ আসল রোগীর কাছ থেকে আসে।", login: "লগ ইন", register: "নতুন অ্যাকাউন্ট",
    rating: "কত তারকা দেবেন", stars: ["খুব খারাপ", "খারাপ", "মোটামুটি", "ভালো", "খুব ভালো"], comment: "আপনার অভিজ্ঞতা কেমন ছিল? (না লিখলেও চলবে)", commentPh: "যেমন: মন দিয়ে কথা শুনেছেন, ওষুধ ভালো করে বুঝিয়ে দিয়েছেন", commentPhHospital: "যেমন: পরিষ্কার-পরিচ্ছন্ন, স্টাফরা সাহায্য করেছেন, রিপোর্ট সময়মতো পেয়েছি",
    proof: "সেবা নেওয়ার প্রমাণ (না দিলেও চলবে)", proofHint: "প্রেসক্রিপশন, বিল, রিপোর্ট বা সিরিয়ালের কাগজের ছবি, অথবা ছোট ভিডিও। সর্বোচ্চ ৩টি।",
    add: "ছবি বা ভিডিও দিন", remove: "সরান", private: "প্রমাণ শুধু দূঃখি টিম দেখবে, কখনো প্রকাশ হবে না।",
    send: "রিভিউ পাঠান", sending: "পাঠানো হচ্ছে…", cancel: "বাতিল",
    okTitle: "ধন্যবাদ!", ok: "আমাদের টিম দেখে নেওয়ার পর আপনার রিভিউ এখানে দেখা যাবে।",
    sampleOk: "এটা নমুনা প্রোফাইল, তাই কিছু জমা হয়নি। আসল ডাক্তারের পাতায় রিভিউ যাচাইয়ের জন্য আমাদের টিমের কাছে যাবে।",
    errors: {
      login: "আবার লগ ইন করুন।", rating: "তারকা বেছে নিন।", comment: "আরেকটু লিখুন, অথবা খালি রাখুন।",
      fileType: "শুধু ছবি (JPG, PNG, WEBP, HEIC) বা ভিডিও (MP4, MOV, WEBM, 3GP) দেওয়া যাবে।",
      fileSize: "ফাইল অনেক বড়। ছবি ৮ MB, ভিডিও ৩০ MB, সব মিলিয়ে ৪০ MB পর্যন্ত।", fileCount: "সর্বোচ্চ ৩টি ফাইল দেওয়া যাবে।",
      duplicate: "সম্প্রতি আপনি এখানে রিভিউ দিয়েছেন। ধন্যবাদ!",
      busy: "অল্প সময়ে অনেক রিভিউ এসেছে। পরে আবার চেষ্টা করুন।", server: "দুঃখিত, এখন পাঠানো গেল না। একটু পরে আবার চেষ্টা করুন।",
    },
  },
};

const MAX_FILES = 3;
const MB = 1024 * 1024;
const initial: ReviewState = { status: "idle" };
type Picked = { file: File; url: string | null };

// sample = নমুনা প্রোফাইল: ফর্ম চালানো যায়, কিন্তু সার্ভারে কিছু জমা হয় না
export default function ReviewForm({ lang, targetId, target = "doctor", sample, loggedIn, back }: { lang: Lang; targetId: number; target?: "doctor" | "hospital"; sample?: boolean; loggedIn: boolean; back: string }) {
  const t = T[lang];
  const [state, action, pending] = useActionState(sample ? sampleAction : submitReview, initial);
  const [open, setOpen] = useState(false);
  const [stars, setStars] = useState(Number(state.values?.rating) || 0);
  const [hover, setHover] = useState(0);
  const [files, setFiles] = useState<Picked[]>([]);
  const [localErr, setLocalErr] = useState<keyof typeof t.errors | null>(null);
  const picker = useRef<HTMLInputElement>(null);
  const field = "min-h-12 w-full rounded-btn border border-border bg-surface px-3 text-base outline-none transition placeholder:text-muted focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)]";

  if (state.status === "ok") {
    return (
      <div role="status" className="rounded-card border border-primary bg-primary-soft p-5 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-primary-ink" aria-hidden />
        <p className="mt-2 font-heading text-lg font-semibold">{t.okTitle}</p>
        <p className="mt-1">{sample ? t.sampleOk : t.ok}</p>
      </div>
    );
  }

  if (!loggedIn || state.error === "login") {
    const next = encodeURIComponent(`${back}#reviews`);
    return (
      <div className="flex flex-col gap-3 rounded-card border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-primary-ink" aria-hidden />
          <div>
            <p className="font-medium">{t.loginTitle}</p>
            <p className="text-sm text-muted">{t.loginText}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Link href={`/login?next=${next}`} className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-primary px-5 font-medium text-surface transition hover:bg-primary-hover sm:flex-none">{t.login}</Link>
          <Link href={`/register?next=${next}`} className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full border border-border px-4 font-medium transition hover:bg-surface sm:flex-none">{t.register}</Link>
        </div>
      </div>
    );
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-primary font-medium text-primary-ink transition hover:bg-primary-soft sm:w-auto sm:px-6">
        <PenLine className="h-5 w-5" aria-hidden /> {t.open}
      </button>
    );
  }

  const errKey = localErr ?? (state.status === "error" ? state.error : null);
  const err = errKey ? t.errors[errKey] : null;
  const shown = hover || stars;

  function pick(list: FileList | null) {
    setLocalErr(null);
    const add = Array.from(list ?? []);
    if (files.length + add.length > MAX_FILES) return setLocalErr("fileCount");
    for (const f of add) {
      const img = f.type.startsWith("image/") || /\.heic$/i.test(f.name);
      if (!img && !f.type.startsWith("video/")) return setLocalErr("fileType");
      if (f.size > (img ? 8 : 30) * MB) return setLocalErr("fileSize");
    }
    const all = [...files, ...add.map((file) => ({ file, url: file.type.startsWith("image/") ? URL.createObjectURL(file) : null }))];
    if (all.reduce((a, x) => a + x.file.size, 0) > 40 * MB) return setLocalErr("fileSize");
    setFiles(all);
  }

  function removeAt(i: number) {
    const u = files[i]?.url;
    if (u) URL.revokeObjectURL(u);
    setFiles(files.filter((_, j) => j !== i));
  }

  // ফাইলগুলো state-এ থাকে; পাঠানোর সময় FormData-তে যোগ করি
  function submit(form: FormData) {
    form.delete("proof");
    for (const p of files) form.append("proof", p.file);
    return action(form);
  }

  return (
    <form action={submit} className="rounded-card border border-border bg-background p-4 sm:p-5" noValidate>
      <h3 className="font-heading text-lg font-semibold">{t.title}</h3>
      <p className="mt-1 text-sm text-muted">{t.lead}</p>
      <input type="hidden" name={target === "hospital" ? "hospital_id" : "doctor_id"} value={targetId} />

      <fieldset className="mt-4">
        <legend className="mb-1 font-medium">{t.rating}</legend>
        <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer" onMouseEnter={() => setHover(n)}>
              <input type="radio" name="rating" value={n} checked={stars === n} onChange={() => setStars(n)} className="peer sr-only" />
              <span className="grid h-11 w-11 place-items-center rounded-full peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-primary">
                <Star className={cn("h-8 w-8 transition", n <= shown ? "fill-current text-rating" : "text-muted")} aria-hidden />
              </span>
              <span className="sr-only">{n} — {t.stars[n - 1]}</span>
            </label>
          ))}
          <span className="ml-2 text-sm font-medium text-muted" aria-hidden>{shown ? t.stars[shown - 1] : ""}</span>
        </div>
      </fieldset>

      <label className="mt-4 block">
        <span className="mb-1 block font-medium">{t.comment}</span>
        <textarea name="comment" rows={3} maxLength={1000} defaultValue={state.values?.comment} placeholder={target === "hospital" ? t.commentPhHospital : t.commentPh} className={cn(field, "py-2")} />
      </label>

      <div className="mt-4">
        <p className="font-medium">{t.proof}</p>
        <p className="text-sm text-muted">{t.proofHint}</p>
        {files.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-2">
            {files.map((p, i) => (
              <li key={i} className="relative h-20 w-20 overflow-hidden rounded-btn border border-border bg-surface">
                {p.url
                  ? <img src={p.url} alt="" className="h-full w-full object-cover" />
                  : <span className="grid h-full w-full place-items-center px-1 text-center text-xs text-muted"><Film className="mb-0.5 h-6 w-6 text-primary-ink" aria-hidden /><span className="line-clamp-1 w-full break-all">{p.file.name}</span></span>}
                <button type="button" onClick={() => removeAt(i)} aria-label={`${t.remove}: ${p.file.name}`} className="absolute right-0 top-0 grid h-8 w-8 place-items-center rounded-bl-btn bg-surface/90 text-text">
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}
        {files.length < MAX_FILES && (
          <button type="button" onClick={() => picker.current?.click()} className="mt-2 inline-flex min-h-12 items-center gap-2 rounded-btn border border-dashed border-primary px-4 font-medium text-primary-ink transition hover:bg-primary-soft">
            <ImagePlus className="h-5 w-5" aria-hidden /> {t.add}
          </button>
        )}
        <input ref={picker} type="file" accept="image/*,video/*,.heic" multiple className="sr-only" tabIndex={-1} aria-hidden
          onChange={(e) => { pick(e.target.files); e.target.value = ""; }} />
        <p className="mt-2 flex items-start gap-1.5 text-sm text-muted"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {t.private}</p>
      </div>

      {err && <p role="alert" className="mt-3 rounded-btn bg-surface px-3 py-2 text-[0.95rem] font-medium text-text ring-1 ring-border">{err}</p>}

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="submit" disabled={pending} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-surface transition hover:bg-primary-hover disabled:opacity-70">
          {pending && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />} {pending ? t.sending : t.send}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="inline-flex min-h-12 items-center rounded-full px-5 font-medium text-muted hover:bg-surface">{t.cancel}</button>
      </div>
    </form>
  );
}

// নমুনা: একই যাচাই, কিন্তু কিছু জমা নয়
async function sampleAction(_prev: ReviewState, form: FormData): Promise<ReviewState> {
  const values = { rating: String(form.get("rating") ?? ""), comment: String(form.get("comment") ?? "") };
  const r = Number(values.rating);
  if (!(r >= 1 && r <= 5)) return { status: "error", error: "rating", values };
  return { status: "ok" };
}
