import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getLang } from "@/lib/lang";
import { getCurrentUser } from "@/lib/auth";
import { formatDate, getAuthorProfile, myArticles } from "@/lib/articles";
import { cn } from "@/lib/cn";
import WriteForm from "@/components/articles/WriteForm";

/*
 * স্বাস্থ্য পরামর্শে লিখুন — লগইন লাগে (না থাকলে লগইন পাতায়, পরে এখানে ফেরে)।
 * নার্স পাতার মতো মাথা + ০১-০৩ নিয়ম, তারপর ফর্ম, নিচে "আমার লেখা" (অপেক্ষায় / প্রকাশিত / বাতিল)।
 */
const T = {
  en: {
    metaTitle: "Write a health tip", eyebrow: "Dukhee Health Tips", title: "Write for Health Tips", sub: "Share what you know about health in simple words. Our team reads every article and publishes it after approval.",
    rules: ["Write in simple words anyone can understand", "Give general advice — no medicine doses or risky treatment", "Published only after Dukhee approves"],
    formT: "Your article", mineT: "My articles", mineNone: "You have not sent any article yet.",
    st: { draft: "Draft", pending: "Waiting for approval", published: "Published", rejected: "Not approved" }, view: "View", back: "Back to Health Tips",
  },
  bn: {
    metaTitle: "স্বাস্থ্য পরামর্শ লিখুন", eyebrow: "দূঃখি স্বাস্থ্য পরামর্শ", title: "স্বাস্থ্য পরামর্শে লিখুন", sub: "স্বাস্থ্য নিয়ে যা জানেন, সহজ ভাষায় সবার সাথে ভাগ করুন। আমাদের টিম প্রতিটা লেখা পড়ে, অনুমোদনের পর প্রকাশ করে।",
    rules: ["এমন সহজ ভাষায় লিখুন, যাতে সবাই বোঝেন", "সাধারণ পরামর্শ দিন — ওষুধের মাত্রা বা ঝুঁকির চিকিৎসা নয়", "দূঃখি অনুমোদন দিলেই শুধু প্রকাশ হবে"],
    formT: "আপনার লেখা", mineT: "আমার লেখা", mineNone: "এখনো কোনো লেখা পাঠাননি।",
    st: { draft: "খসড়া", pending: "অনুমোদনের অপেক্ষায়", published: "প্রকাশিত", rejected: "অনুমোদন হয়নি" }, view: "দেখুন", back: "স্বাস্থ্য পরামর্শে ফিরুন",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLang()].metaTitle, robots: { index: false } };
}

const W = "mx-auto max-w-6xl px-4";

export default async function WritePage() {
  const lang = await getLang();
  const t = T[lang];
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/health-tips/write");
  const [profile, mine] = await Promise.all([getAuthorProfile(user.id), myArticles(user.id)]);
  const n2 = (i: number) => (lang === "bn" ? ["০১", "০২", "০৩"][i] : `0${i + 1}`);

  return (
    <div>
      <section className="border-b border-border bg-[linear-gradient(180deg,var(--color-primary-soft)_0%,var(--color-surface)_100%)]">
        <div className={`${W} py-14 sm:py-16`}>
          <Link href="/health-tips" className="text-sm text-muted transition hover:text-primary-ink">{t.back}</Link>
          <p className="mt-6 text-sm tracking-wide text-primary-ink">{t.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-medium leading-tight tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{t.sub}</p>
          <dl className="mt-12 grid gap-6 sm:grid-cols-3">
            {t.rules.map((f, i) => (
              <div key={f} className="border-t border-border pt-4">
                <dt className="font-heading text-sm text-primary-ink">{n2(i)}</dt>
                <dd className="mt-1 text-[0.95rem] text-text/80">{f}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section data-no-reveal className={`${W} py-14`}>
        <div data-reveal="rise" className="mx-auto max-w-4xl rounded-card border border-border bg-surface p-5 shadow-soft sm:p-8">
          <WriteForm lang={lang} defaultName={user.name} profile={profile} photoUrl={profile?.hasPhoto ? `/api/author-photo/${user.id}` : null} />
        </div>
      </section>

      <section data-no-reveal id="mine" className="scroll-mt-32 border-t border-border bg-surface">
        <div className={`${W} py-14`}>
          <h2 data-reveal className="font-heading text-2xl font-medium sm:text-3xl">{t.mineT}</h2>
          {mine.length === 0 ? (
            <p data-reveal className="mt-4 text-muted">{t.mineNone}</p>
          ) : (
            <ul data-stagger className="mt-8 divide-y divide-border border-y border-border">
              {mine.map((a) => (
                <li key={a.id} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="font-medium">{a.title}</p>
                    <p className="mt-0.5 text-sm text-muted">{formatDate(lang, a.created_at)}{a.note && a.status === "rejected" ? ` · ${a.note}` : ""}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className={cn("rounded-full px-3 py-1 text-sm", a.status === "published" ? "bg-primary-soft text-primary-ink" : "border border-border text-muted")}>{t.st[a.status]}</span>
                    {a.status === "published" && <Link href={`/health-tips/${a.slug}`} className="inline-flex min-h-11 items-center text-primary-ink hover:underline">{t.view}</Link>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
