import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LogOut, Phone, UserRound } from "lucide-react";
import { getLang } from "@/lib/lang";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "@/app/actions/auth";
import { num } from "@/lib/i18n";

const T = {
  en: { title: "My account", phone: "Mobile number", logout: "Log out", more: "Your appointments, reviews and Health Card will show here soon." },
  bn: { title: "আমার অ্যাকাউন্ট", phone: "মোবাইল নম্বর", logout: "লগ আউট", more: "আপনার সিরিয়াল, রিভিউ আর হেলথ কার্ড শিগগিরই এখানে দেখা যাবে।" },
};

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLang()].title, robots: { index: false } };
}

// আমার অ্যাকাউন্ট — আপাতত নাম, নম্বর আর লগ আউট। লগইন না থাকলে লগইন পাতায়।
export default async function AccountPage() {
  const lang = await getLang();
  const t = T[lang];
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/account");
  return (
    <div className="mx-auto max-w-md px-4 py-8 sm:py-14">
      <div className="rounded-card border border-border bg-surface p-5 sm:p-8">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-primary-soft text-primary-ink"><UserRound className="h-7 w-7" aria-hidden /></span>
        <h1 className="mt-3 text-2xl font-semibold">{user.name}</h1>
        <p className="mt-1 flex items-center gap-2 text-muted"><Phone className="h-4 w-4" aria-hidden /> {t.phone}: {num(lang, user.phone)}</p>
        <p className="mt-4 text-muted">{t.more}</p>
        <form action={logout} className="mt-6">
          <button type="submit" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border px-5 font-medium hover:bg-background">
            <LogOut className="h-5 w-5" aria-hidden /> {t.logout}
          </button>
        </form>
      </div>
    </div>
  );
}
