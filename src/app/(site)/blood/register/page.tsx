import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarClock, CircleCheck, Lock, PauseCircle, PlayCircle } from "lucide-react";
import DonorForm from "@/components/blood/DonorForm";
import DonorQuotes from "@/components/blood/DonorQuotes";
import { updateDonor } from "../actions";
import { getLang } from "@/lib/lang";
import { getCurrentUser } from "@/lib/auth";
import { getMyDonor } from "@/lib/donors";
import { daysUntilEligible } from "@/lib/blood";
import { districtLabel } from "@/lib/districts";
import { num } from "@/lib/i18n";

const T = {
  en: {
    meta: "Become a blood donor", back: "Blood donors", title: "Become a blood donor", lead: "It takes one minute. Your phone number stays private — only the Dukhee team calls you when someone needs your blood group.",
    loginTitle: "Log in to register as a donor", loginText: "So that our team can reach you by the number in your account.", login: "Log in", register: "Create account",
    youAre: "You are a blood donor", ready: "You can give blood now", wait: (n: string) => `You can give again in ${n} days`, paused: "You are hidden from the list for now",
    donated: "I gave blood today", pause: "Hide me for now", resume: "Show me in the list again", edit: "Change your details",
  },
  bn: {
    meta: "রক্তদাতা হোন", back: "রক্তদাতা", title: "রক্তদাতা হিসেবে নাম লেখান", lead: "এক মিনিট লাগবে। আপনার ফোন নম্বর গোপন থাকবে — কারো আপনার গ্রুপের রক্ত লাগলে শুধু দূঃখি টিম আপনাকে ফোন করবে।",
    loginTitle: "রক্তদাতা হতে লগ ইন করুন", loginText: "যাতে আপনার অ্যাকাউন্টের নম্বরে আমাদের টিম আপনাকে ফোন করতে পারে।", login: "লগ ইন", register: "নতুন অ্যাকাউন্ট",
    youAre: "আপনি রক্তদাতা", ready: "আপনি এখন রক্ত দিতে পারবেন", wait: (n: string) => `আর ${n} দিন পর আবার দিতে পারবেন`, paused: "এখন আপনি তালিকায় লুকানো আছেন",
    donated: "আজ রক্ত দিয়েছি", pause: "কিছুদিন লুকিয়ে রাখুন", resume: "আবার তালিকায় দেখান", edit: "তথ্য বদলান",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLang()].meta };
}

export default async function DonorRegisterPage() {
  const lang = await getLang();
  const t = T[lang];
  const user = await getCurrentUser();
  const me = user ? await getMyDonor(user.id) : null;
  const wait = me ? daysUntilEligible(me.last_donated) : 0;
  const next = encodeURIComponent("/blood/register");
  const btn = "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 font-medium transition hover:border-emergency";

  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-4 sm:pt-6">
      <Link href="/blood" className="inline-flex min-h-11 items-center gap-2 font-medium text-primary-ink hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> {t.back}</Link>

      <section className="mt-2 rounded-card border border-border bg-surface p-5 sm:p-7">
        <DonorQuotes lang={lang} />
      </section>

      <h1 className="mt-6 font-heading text-2xl font-semibold">{me ? t.edit : t.title}</h1>
      {!me && <p className="mt-1 text-muted">{t.lead}</p>}

      {me && (
        <div className="mt-4 rounded-card border border-emergency/30 bg-emergency-soft p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-surface font-heading text-xl font-bold text-emergency">{me.blood_group}</span>
            <div className="min-w-0">
              <p className="font-semibold">{t.youAre} · {[me.area, districtLabel(me.district, lang)].filter(Boolean).join(", ")}</p>
              <p className="flex items-center gap-1.5 text-[0.95rem] text-muted">
                {me.status === "paused" ? <><PauseCircle className="h-4 w-4" aria-hidden /> {t.paused}</>
                  : wait === 0 ? <><CircleCheck className="h-4 w-4 text-primary-ink" aria-hidden /> {t.ready}</>
                  : <><CalendarClock className="h-4 w-4" aria-hidden /> {t.wait(num(lang, wait))}</>}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <form action={updateDonor}><input type="hidden" name="what" value="donated" /><button className={btn}>{t.donated}</button></form>
            <form action={updateDonor}>
              <input type="hidden" name="what" value={me.status === "paused" ? "resume" : "pause"} />
              <button className={btn}>{me.status === "paused" ? <><PlayCircle className="h-4 w-4" aria-hidden /> {t.resume}</> : <><PauseCircle className="h-4 w-4" aria-hidden /> {t.pause}</>}</button>
            </form>
          </div>
        </div>
      )}

      <div className="mt-5">
        {user ? (
          <DonorForm lang={lang} existing={me} key={me ? `${me.blood_group}-${me.district}-${me.last_donated}` : "new"} />
        ) : (
          <div className="flex flex-col gap-3 rounded-card border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-primary-ink" aria-hidden />
              <div><p className="font-medium">{t.loginTitle}</p><p className="text-sm text-muted">{t.loginText}</p></div>
            </div>
            <div className="flex gap-2">
              <Link href={`/login?next=${next}`} className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-emergency px-5 font-medium text-surface hover:bg-emergency-hover sm:flex-none">{t.login}</Link>
              <Link href={`/register?next=${next}`} className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full border border-border px-4 font-medium hover:bg-background sm:flex-none">{t.register}</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
