import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { getLang } from "@/lib/lang";

// Public site, in the visitor's language (header switch → cookie; same addresses for both).
export async function generateMetadata(): Promise<Metadata> {
  if ((await getLang()) !== "bn") return {};
  return {
    title: { default: "দূঃখি — সবার জন্য চিকিৎসাসেবা", template: "%s | দূঃখি" },
    description: "বাংলাদেশের সবার জন্য স্বচ্ছ, সাশ্রয়ী আর দায়িত্বশীল চিকিৎসাসেবা: যাচাই করা ডাক্তার, হাসপাতাল, সৎ রিভিউ, রক্তদাতা আর দূঃখি হেলথ কার্ড।",
    openGraph: { locale: "bn_BD" },
  };
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang={await getLang()}>{children}</SiteShell>;
}
