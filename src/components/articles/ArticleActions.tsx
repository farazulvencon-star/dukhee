"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { Loader2, Star } from "lucide-react";
import { postComment, rateArticle, type CommentState, type RateState } from "@/app/(site)/health-tips/actions";
import { cn } from "@/lib/cn";
import { num, type Lang } from "@/lib/i18n";

/*
 * লেখার নিচের কাজ: তারকা রেটিং, শেয়ার, মন্তব্যের ফর্ম। রেটিং ও মন্তব্যে লগইন লাগে (সার্ভারেও যাচাই)।
 * তারকা একমাত্র হলুদ (rating) জায়গা। শেয়ার বোতাম শুধু লেখা — আইকন নয়।
 */
const T = {
  en: {
    rateT: "Was this helpful?", rated: "Your rating", none: "No ratings yet", of: (a: string, c: string) => `${a} out of 5 · ${c} ratings`,
    stars: ["Not helpful", "A little", "Okay", "Helpful", "Very helpful"], own: "You can’t rate your own article.", thanks: "Thanks for rating.",
    loginRate: "Log in to rate", shareT: "Share", fb: "Facebook", wa: "WhatsApp", copy: "Copy link", copied: "Link copied", more: "More…",
    commentT: "Write a comment", commentPh: "Your question or thoughts…", send: "Post comment", sending: "Posting…", loginComment: "Log in to comment",
    cErr: { login: "Please log in again.", short: "Please write a little more.", busy: "Please wait a few minutes before commenting again.", server: "Sorry, it could not be posted. Please try again." },
    cOk: "Comment posted.", err: "Sorry, something went wrong. Please try again.",
  },
  bn: {
    rateT: "লেখাটা কি কাজে লেগেছে?", rated: "আপনার রেটিং", none: "এখনো কেউ রেটিং দেননি", of: (a: string, c: string) => `৫-এর মধ্যে ${a} · ${c} জনের রেটিং`,
    stars: ["কাজে লাগেনি", "একটু", "মোটামুটি", "কাজে লেগেছে", "খুব কাজে লেগেছে"], own: "নিজের লেখায় রেটিং দেওয়া যায় না।", thanks: "রেটিং দেওয়ার জন্য ধন্যবাদ।",
    loginRate: "রেটিং দিতে লগ ইন করুন", shareT: "শেয়ার করুন", fb: "ফেসবুক", wa: "হোয়াটসঅ্যাপ", copy: "লিংক কপি", copied: "লিংক কপি হয়েছে", more: "অন্যভাবে…",
    commentT: "মন্তব্য লিখুন", commentPh: "আপনার প্রশ্ন বা মতামত…", send: "মন্তব্য পাঠান", sending: "পাঠানো হচ্ছে…", loginComment: "মন্তব্য করতে লগ ইন করুন",
    cErr: { login: "আবার লগ ইন করুন।", short: "আরেকটু লিখুন।", busy: "কয়েক মিনিট পরে আবার মন্তব্য করুন।", server: "দুঃখিত, এখন পাঠানো গেল না। আবার চেষ্টা করুন।" },
    cOk: "মন্তব্য যোগ হয়েছে।", err: "দুঃখিত, কিছু ভুল হয়েছে। আবার চেষ্টা করুন।",
  },
};

const fmt1 = (lang: Lang, n: number) => num(lang, n.toFixed(1));

export function RateBox({ lang, articleId, avg, count, mine, loggedIn, loginHref }: { lang: Lang; articleId: number; avg: number | null; count: number; mine: number | null; loggedIn: boolean; loginHref: string }) {
  const t = T[lang];
  const [state, action, pending] = useActionState<RateState, FormData>(rateArticle, { status: "idle", rating: mine ?? undefined });
  const [hover, setHover] = useState(0);
  const current = state.rating ?? mine ?? 0;
  const shown = hover || current;
  return (
    <div>
      <p className="font-medium">{t.rateT}</p>
      <p className="mt-1 text-sm text-muted">{count ? t.of(fmt1(lang, avg ?? 0), num(lang, count)) : t.none}</p>
      {loggedIn ? (
        <form action={action} className="mt-3">
          <input type="hidden" name="article_id" value={articleId} />
          <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="submit" name="rating" value={n} disabled={pending} onMouseEnter={() => setHover(n)} aria-label={t.stars[n - 1]} aria-pressed={current === n}
                className="grid h-11 w-11 place-items-center rounded-full transition hover:bg-background disabled:opacity-60">
                <Star className={cn("h-7 w-7 transition", n <= shown ? "fill-current text-rating" : "text-muted/50")} aria-hidden />
              </button>
            ))}
            {pending && <Loader2 className="ml-2 h-5 w-5 animate-spin text-muted" aria-hidden />}
          </div>
          <p className="mt-1 min-h-6 text-sm text-muted" aria-live="polite">
            {hover ? t.stars[hover - 1] : state.status === "ok" ? t.thanks : state.status === "error" ? (state.error === "own" ? t.own : t.err) : current ? `${t.rated}: ${t.stars[current - 1]}` : ""}
          </p>
        </form>
      ) : (
        <Link href={loginHref} className="mt-3 inline-flex min-h-11 items-center rounded-full border border-primary-ink/30 px-5 font-medium text-primary-ink transition hover:border-primary-ink">{t.loginRate}</Link>
      )}
    </div>
  );
}

export function ShareBox({ lang, title }: { lang: Lang; title: string }) {
  const t = T[lang];
  const [copied, setCopied] = useState(false);
  const url = () => (typeof window === "undefined" ? "" : window.location.href.split("#")[0]);
  const open = (u: string) => window.open(u, "_blank", "noopener,noreferrer");
  const btn = "inline-flex min-h-11 items-center rounded-full border border-border bg-surface px-4 text-[0.95rem] text-text/80 transition hover:border-primary/50 hover:text-primary-ink";
  return (
    <div>
      <p className="font-medium">{t.shareT}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={btn} onClick={() => open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url())}`)}>{t.fb}</button>
        <button type="button" className={btn} onClick={() => open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url()}`)}`)}>{t.wa}</button>
        <button type="button" className={btn} onClick={async () => { try { await navigator.clipboard.writeText(url()); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* ignore */ } }}>{copied ? t.copied : t.copy}</button>
        {typeof navigator !== "undefined" && "share" in navigator && (
          <button type="button" className={btn} onClick={() => navigator.share({ title, url: url() }).catch(() => {})}>{t.more}</button>
        )}
      </div>
    </div>
  );
}

export function CommentForm({ lang, articleId, loggedIn, loginHref }: { lang: Lang; articleId: number; loggedIn: boolean; loginHref: string }) {
  const t = T[lang];
  const [state, action, pending] = useActionState<CommentState, FormData>(postComment, { status: "idle" });
  if (!loggedIn) {
    return <Link href={loginHref} className="inline-flex min-h-12 items-center rounded-full bg-primary-ink px-7 font-medium text-surface transition hover:bg-text">{t.loginComment}</Link>;
  }
  return (
    <form key={state.n ?? 0} action={action} className="grid gap-3">
      <input type="hidden" name="article_id" value={articleId} />
      <label className="block">
        <span className="mb-1.5 block text-[0.95rem]">{t.commentT}</span>
        <textarea name="body" rows={3} maxLength={1000} defaultValue={state.status === "error" ? state.value : ""} placeholder={t.commentPh}
          className="w-full rounded-btn border border-border bg-surface px-3.5 py-3 text-base outline-none transition placeholder:text-muted/70 focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)]" />
      </label>
      {state.status === "error" && <p role="alert" className="rounded-btn bg-emergency-soft px-3.5 py-2.5 text-[0.95rem] text-emergency-hover">{t.cErr[state.error ?? "server"]}</p>}
      {state.status === "ok" && <p role="status" className="text-[0.95rem] text-primary-ink">{t.cOk}</p>}
      <div className="flex justify-end">
        <button type="submit" disabled={pending} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary-ink px-7 font-medium text-surface transition hover:bg-text disabled:opacity-70">
          {pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {t.sending}</> : t.send}
        </button>
      </div>
    </form>
  );
}
