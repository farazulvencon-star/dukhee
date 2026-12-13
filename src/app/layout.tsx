import type { Metadata, Viewport } from "next";
import { Anek_Bangla, Hind_Siliguri } from "next/font/google";
import "./globals.css";

const anek = Anek_Bangla({ subsets: ["bengali", "latin"], axes: ["wdth"], variable: "--font-anek", display: "swap" });
const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dukhee.com"),
  title: { default: "দূঃখি — সুস্থতা হোক সবার", template: "%s | দূঃখি" },
  description: "স্বচ্ছ, সাশ্রয়ী ও জবাবদিহিমূলক স্বাস্থ্যসেবা। যাচাইকৃত ডাক্তার, হাসপাতাল, রিভিউ ও হেলথ কার্ড।",
};

export const viewport: Viewport = { themeColor: "#0F5C66", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${anek.variable} ${hind.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
