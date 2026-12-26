import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { getLang } from "@/lib/lang";
import { getCurrentUser } from "@/lib/auth";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "bn"
    ? {
        title: { absolute: "দূঃখি — সবার জন্য চিকিৎসাসেবা | ডাক্তার, হাসপাতাল, রক্তদাতা, অ্যাম্বুলেন্স" },
        description: "যাচাই করা ডাক্তারের সিরিয়াল, কাছের হাসপাতাল ও টেস্টের খরচ, রক্তদাতা, বাসায় নার্স, হাসপাতালে সারাদিনের সঙ্গী আর জরুরি অ্যাম্বুলেন্স — গ্রাম আর শহরের সবার জন্য এক জায়গায়।",
        alternates: { canonical: "/" },
      }
    : { alternates: { canonical: "/" } };
}

export default async function Home() {
  const user = await getCurrentUser();
  return <HomePage lang={await getLang()} userName={user?.name.split(/\s+/)[0] ?? null} />;
}
