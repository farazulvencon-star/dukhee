import { BadgeCheck } from "lucide-react";
import ReviewForm from "./ReviewForm";
import Stars, { fmtRating } from "./Stars";
import type { Review } from "@/lib/doctors";
import { num, type Lang } from "@/lib/i18n";

const T = {
  en: {
    reviews: "Patient reviews", noReviews: "No reviews yet", noReviewsText: "Be the first to share your experience.",
    approved: "Checked by Dukhee", visited: "Visited through Dukhee", visitedH: "Used Dukhee to go here", basedOn: (n: string) => `${n} checked review${n === "1" ? "" : "s"}`,
  },
  bn: {
    reviews: "রোগীদের রিভিউ", noReviews: "এখনো রিভিউ নেই", noReviewsText: "প্রথম রিভিউটা আপনিই লিখুন।",
    approved: "দূঃখি যাচাই করেছে", visited: "দূঃখির মাধ্যমে দেখিয়েছেন", visitedH: "দূঃখির মাধ্যমে সেবা নিয়েছেন", basedOn: (n: string) => `${n}টি যাচাই করা রিভিউ`,
  },
};

/* রিভিউ অংশ — ডাক্তার ও হাসপাতালের প্রোফাইলে একই: গড় রেটিং, তারকা-ভাগ, তালিকা, নিচে রিভিউ লেখার ফর্ম */
export default function ReviewsSection({ lang, reviews, rating, count, targetId, target = "doctor", sample, loggedIn, back }: {
  lang: Lang; reviews: Review[]; rating: number | null; count: number; targetId: number; target?: "doctor" | "hospital"; sample: boolean; loggedIn: boolean; back: string;
}) {
  const t = T[lang];
  const dist = [5, 4, 3, 2, 1].map((s) => ({ s, n: reviews.filter((r) => r.rating === s).length }));
  const fmtDate = (iso: string) => new Date(iso).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
  return (
    <section id="reviews" className="scroll-mt-32 rounded-card border border-border bg-surface p-4 sm:p-6">
      <h2 className="font-heading text-lg font-semibold">{t.reviews}</h2>

      {count > 0 && rating != null ? (
        <>
          <div className="mt-3 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
            <div className="flex items-center gap-3 sm:block sm:text-center">
              <p className="font-heading text-4xl font-semibold">{fmtRating(lang, rating)}</p>
              <div>
                <Stars value={rating} count={count} lang={lang} showCount={false} showValue={false} className="sm:mt-1 sm:justify-center" />
                <p className="text-sm text-muted">{t.basedOn(num(lang, count))}</p>
              </div>
            </div>
            <ul className="space-y-1">
              {dist.map(({ s, n }) => (
                <li key={s} className="flex items-center gap-3 text-sm">
                  <span className="w-3 text-muted">{num(lang, s)}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-background">
                    <span className="block h-full rounded-full bg-rating" style={{ width: `${reviews.length ? (n / reviews.length) * 100 : 0}%` }} />
                  </span>
                  <span className="w-5 text-right text-muted">{num(lang, n)}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="mt-4 divide-y divide-border border-t border-border">
            {reviews.map((r) => (
              <li key={r.id} className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-soft font-medium text-primary-ink">{r.author[0]}</span>
                    <div>
                      <p className="font-medium leading-tight">{r.author}</p>
                      <p className="flex items-center gap-1 text-sm text-muted"><BadgeCheck className="h-3.5 w-3.5 text-primary-ink" aria-hidden /> {r.visited ? (target === "hospital" ? t.visitedH : t.visited) : t.approved}</p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <Stars value={r.rating} count={1} lang={lang} showCount={false} showValue={false} />
                    <p className="text-sm text-muted">{fmtDate(r.created_at)}</p>
                  </div>
                </div>
                {r.comment && <p className="mt-2 whitespace-pre-line">{r.comment}</p>}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-2 text-muted">{t.noReviews}. {t.noReviewsText}</p>
      )}

      <div className="mt-4">
        <ReviewForm lang={lang} targetId={targetId} target={target} sample={sample} loggedIn={loggedIn} back={back} />
      </div>
    </section>
  );
}
