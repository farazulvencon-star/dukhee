import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

// Bengali public site ("/bn/..."). Same pages as the English one, written in Bengali.
export const metadata: Metadata = {
  title: { default: "দূঃখি — সবার জন্য চিকিৎসাসেবা", template: "%s | দূঃখি" },
  description: "বাংলাদেশের সবার জন্য স্বচ্ছ, সাশ্রয়ী আর দায়িত্বশীল চিকিৎসাসেবা: যাচাই করা ডাক্তার, হাসপাতাল, সৎ রিভিউ, রক্তদাতা আর দূঃখি হেলথ কার্ড।",
  openGraph: { locale: "bn_BD" },
};

export default function BnLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="bn">{children}</SiteShell>;
}
