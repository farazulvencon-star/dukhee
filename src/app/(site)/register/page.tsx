import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { getLang } from "@/lib/lang";
import { getCurrentUser, safeNext } from "@/lib/auth";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: lang === "bn" ? "অ্যাকাউন্ট খুলুন" : "Sign up", robots: { index: false } };
}

type SP = Promise<Record<string, string | string[] | undefined>>;

// register: মোবাইল নম্বর + পাসওয়ার্ড (নিজস্ব অথ)। আগেই লগইন থাকলে next-এ পাঠায়।
export default async function Page({ searchParams }: { searchParams: SP }) {
  const lang = await getLang();
  const sp = await searchParams;
  const next = safeNext(Array.isArray(sp.next) ? sp.next[0] : sp.next);
  if (await getCurrentUser()) redirect(next);
  return (
    <div className="px-4 py-8 sm:py-14">
      <AuthForm lang={lang} mode="register" next={next} />
    </div>
  );
}
