"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { login, register, type AuthState } from "@/app/actions/auth";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

const T = {
  en: {
    loginTitle: "Log in", registerTitle: "Create your account",
    loginLead: "Log in with your mobile number.", registerLead: "Free account with your mobile number — needed to write reviews.",
    name: "Your name", phone: "Mobile number", password: "Password", passwordHint: "At least 8 characters", confirm: "Write the password again",
    show: "Show password", hide: "Hide password",
    loginBtn: "Log in", registerBtn: "Create account", wait: "Please wait…",
    noAccount: "No account yet?", haveAccount: "Already have an account?", toRegister: "Sign up", toLogin: "Log in",
    errors: {
      name: "Please write your name.", phone: "Please give a correct Bangladeshi mobile number (01XXXXXXXXX).", password: "Password must be at least 8 characters.",
      confirm: "The two passwords are not the same.", exists: "An account with this number already exists. Please log in.", wrong: "Mobile number or password is wrong.",
      busy: "Too many wrong tries. Please wait 15 minutes.", server: "Sorry, something went wrong. Please try again later.",
    },
  },
  bn: {
    loginTitle: "লগ ইন", registerTitle: "অ্যাকাউন্ট খুলুন",
    loginLead: "আপনার মোবাইল নম্বর দিয়ে লগ ইন করুন।", registerLead: "মোবাইল নম্বর দিয়ে বিনা খরচে অ্যাকাউন্ট — রিভিউ লিখতে এটা লাগবে।",
    name: "আপনার নাম", phone: "মোবাইল নম্বর", password: "পাসওয়ার্ড", passwordHint: "কমপক্ষে ৮ অক্ষর", confirm: "পাসওয়ার্ড আবার লিখুন",
    show: "পাসওয়ার্ড দেখুন", hide: "পাসওয়ার্ড লুকান",
    loginBtn: "লগ ইন", registerBtn: "অ্যাকাউন্ট খুলুন", wait: "একটু অপেক্ষা করুন…",
    noAccount: "অ্যাকাউন্ট নেই?", haveAccount: "আগেই অ্যাকাউন্ট আছে?", toRegister: "সাইন আপ", toLogin: "লগ ইন",
    errors: {
      name: "আপনার নাম লিখুন।", phone: "সঠিক মোবাইল নম্বর দিন (০১XXXXXXXXX)।", password: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।",
      confirm: "দুইবার লেখা পাসওয়ার্ড মেলেনি।", exists: "এই নম্বরে আগেই অ্যাকাউন্ট আছে। লগ ইন করুন।", wrong: "মোবাইল নম্বর বা পাসওয়ার্ড ভুল।",
      busy: "অনেকবার ভুল হয়েছে। ১৫ মিনিট পরে আবার চেষ্টা করুন।", server: "দুঃখিত, সমস্যা হয়েছে। একটু পরে আবার চেষ্টা করুন।",
    },
  },
};

export default function AuthForm({ lang, mode, next }: { lang: Lang; mode: "login" | "register"; next: string }) {
  const t = T[lang];
  const [state, action, pending] = useActionState<AuthState, FormData>(mode === "login" ? login : register, {});
  const [show, setShow] = useState(false);
  const field = "min-h-12 w-full rounded-btn border border-border bg-surface px-3 text-base outline-none transition placeholder:text-muted focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)]";
  const err = state.error ? t.errors[state.error] : null;
  const q = next !== "/" ? `?next=${encodeURIComponent(next)}` : "";

  return (
    <div className="mx-auto w-full max-w-md rounded-card border border-border bg-surface p-5 sm:p-8">
      <h1 className="text-2xl font-semibold">{mode === "login" ? t.loginTitle : t.registerTitle}</h1>
      <p className="mt-1 text-muted">{mode === "login" ? t.loginLead : t.registerLead}</p>

      <form action={action} className="mt-5 space-y-4" noValidate>
        <input type="hidden" name="next" value={next} />
        {mode === "register" && (
          <label className="block">
            <span className="mb-1 block font-medium">{t.name}</span>
            <input name="name" autoComplete="name" required defaultValue={state.values?.name} className={field} />
          </label>
        )}
        <label className="block">
          <span className="mb-1 block font-medium">{t.phone}</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" required defaultValue={state.values?.phone} className={field} />
        </label>
        <label className="block">
          <span className="mb-1 block font-medium">{t.password}</span>
          <span className="relative block">
            <input name="password" type={show ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={8} className={cn(field, "pr-12")} />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? t.hide : t.show} className="absolute right-0 top-0 grid h-12 w-12 place-items-center text-muted hover:text-text">
              {show ? <EyeOff className="h-5 w-5" aria-hidden /> : <Eye className="h-5 w-5" aria-hidden />}
            </button>
          </span>
          {mode === "register" && <span className="mt-1 block text-sm text-muted">{t.passwordHint}</span>}
        </label>
        {mode === "register" && (
          <label className="block">
            <span className="mb-1 block font-medium">{t.confirm}</span>
            <input name="confirm" type={show ? "text" : "password"} autoComplete="new-password" required className={field} />
          </label>
        )}

        {err && <p role="alert" className="rounded-btn bg-background px-3 py-2 font-medium ring-1 ring-border">{err}</p>}

        <button type="submit" disabled={pending} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-medium text-surface transition hover:bg-primary-hover disabled:opacity-70">
          {pending && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />} {pending ? t.wait : mode === "login" ? t.loginBtn : t.registerBtn}
        </button>
      </form>

      <p className="mt-5 text-center text-muted">
        {mode === "login" ? t.noAccount : t.haveAccount}{" "}
        <Link href={`${mode === "login" ? "/register" : "/login"}${q}`} className="font-medium text-primary-ink underline-offset-4 hover:underline">{mode === "login" ? t.toRegister : t.toLogin}</Link>
      </p>
    </div>
  );
}
