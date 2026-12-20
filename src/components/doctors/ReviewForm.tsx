"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, Loader2, PenLine, ShieldCheck, Star } from "lucide-react";
import { submitReview, type ReviewState } from "@/app/(site)/doctors/actions";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    open: "Write a review", title: "Share your experience", lead: "Your review helps other patients. Our team checks every review before it shows.",
    rating: "Your rating", stars: ["Very bad", "Bad", "Okay", "Good", "Very good"], comment: "What was your experience? (optional)", commentPh: "For example: listened carefully, explained the medicine well",
    name: "Your name", nameHint: "Only your first name and initial are shown", phone: "Mobile number", phoneHint: "Never shown. Used only to check the review is real.",
    send: "Submit review", sending: "Sending…", cancel: "Cancel",
    okTitle: "Thank you!", ok: "Your review will show here after our team checks it.",
    sampleOk: "This is a sample profile, so nothing was saved. On a real doctor’s page your review goes to our team for checking.",
    errors: {
      rating: "Please choose the stars.", comment: "Please write a little more, or leave it empty.", name: "Please write your name.",
      phone: "Please give a correct Bangladeshi mobile number (01XXXXXXXXX).", duplicate: "You already reviewed this doctor recently. Thank you!",
      busy: "Too many reviews from this number. Please try later.", server: "Sorry, we couldn’t send it now. Please try again later.",
    },
  },
  bn: {
    open: "রিভিউ লিখুন", title: "আপনার অভিজ্ঞতা জানান", lead: "আপনার রিভিউ অন্য রোগীদের কাজে লাগবে। প্রতিটি রিভিউ আমাদের টিম দেখে তারপর প্রকাশ করে।",
    rating: "কত তারকা দেবেন", stars: ["খুব খারাপ", "খারাপ", "মোটামুটি", "ভালো", "খুব ভালো"], comment: "আপনার অভিজ্ঞতা কেমন ছিল? (না লিখলেও চলবে)", commentPh: "যেমন: মন দিয়ে কথা শুনেছেন, ওষুধ ভালো করে বুঝিয়ে দিয়েছেন",
    name: "আপনার নাম", nameHint: "শুধু নামের প্রথম অংশ দেখানো হবে", phone: "মোবাইল নম্বর", phoneHint: "নম্বর কখনো দেখানো হবে না। শুধু রিভিউ সত্যি কিনা যাচাইয়ের জন্য।",
    send: "রিভিউ পাঠান", sending: "পাঠানো হচ্ছে…", cancel: "বাতিল",
    okTitle: "ধন্যবাদ!", ok: "আমাদের টিম দেখে নেওয়ার পর আপনার রিভিউ এখানে দেখা যাবে।",
    sampleOk: "এটা নমুনা প্রোফাইল, তাই কিছু জমা হয়নি। আসল ডাক্তারের পাতায় রিভিউ যাচাইয়ের জন্য আমাদের টিমের কাছে যাবে।",
    errors: {
      rating: "তারকা বেছে নিন।", comment: "আরেকটু লিখুন, অথবা খালি রাখুন।", name: "আপনার নাম লিখুন।",
      phone: "সঠিক মোবাইল নম্বর দিন (০১XXXXXXXXX)।", duplicate: "এই ডাক্তারের জন্য সম্প্রতি আপনি রিভিউ দিয়েছেন। ধন্যবাদ!",
      busy: "এই নম্বর থেকে অনেক রিভিউ এসেছে। পরে আবার চেষ্টা করুন।", server: "দুঃখিত, এখন পাঠানো গেল না। একটু পরে আবার চেষ্টা করুন।",
    },
  },
};

const initial: ReviewState = { status: "idle" };

// sample = নমুনা প্রোফাইল: ফর্ম দেখায় ও চালানো যায়, কিন্তু সার্ভারে কিছু জমা হয় না
export default function ReviewForm({ lang, doctorId, sample }: { lang: Lang; doctorId: number; sample?: boolean }) {
  const t = T[lang];
  const [state, action, pending] = useActionState(sample ? sampleAction : submitReview, initial);
  const [open, setOpen] = useState(false);
  const [stars, setStars] = useState(Number(state.values?.rating) || 0);
  const [hover, setHover] = useState(0);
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

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-primary font-medium text-primary-ink transition hover:bg-primary-soft sm:w-auto sm:px-6">
        <PenLine className="h-5 w-5" aria-hidden /> {t.open}
      </button>
    );
  }

  const err = state.status === "error" && state.error ? t.errors[state.error] : null;
  const shown = hover || stars;

  return (
    <form action={action} className="rounded-card border border-border bg-background p-4 sm:p-5" noValidate>
      <h3 className="font-heading text-lg font-semibold">{t.title}</h3>
      <p className="mt-1 text-sm text-muted">{t.lead}</p>
      <input type="hidden" name="doctor_id" value={doctorId} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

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
        <textarea name="comment" rows={3} maxLength={1000} defaultValue={state.values?.comment} placeholder={t.commentPh} className={cn(field, "py-2")} />
      </label>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block font-medium">{t.name}</span>
          <input name="name" autoComplete="name" defaultValue={state.values?.name} className={field} />
          <span className="mt-1 block text-sm text-muted">{t.nameHint}</span>
        </label>
        <label className="block">
          <span className="mb-1 block font-medium">{t.phone}</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" defaultValue={state.values?.phone} className={field} />
          <span className="mt-1 flex items-start gap-1 text-sm text-muted"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden /> {t.phoneHint}</span>
        </label>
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
  const values = { rating: String(form.get("rating") ?? ""), name: String(form.get("name") ?? ""), phone: String(form.get("phone") ?? ""), comment: String(form.get("comment") ?? "") };
  const r = Number(values.rating);
  if (!(r >= 1 && r <= 5)) return { status: "error", error: "rating", values };
  if (values.name.trim().length < 2) return { status: "error", error: "name", values };
  const p = values.phone.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d))).replace(/[\s\-()]/g, "").replace(/^\+?88/, "");
  if (!/^01[3-9]\d{8}$/.test(p)) return { status: "error", error: "phone", values };
  return { status: "ok" };
}
