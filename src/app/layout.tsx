import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { getLang } from "@/lib/lang";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Bengali: Hind Siliguri — clear, familiar letters that stay easy to read on small, cheap phones.
// Only the Bengali subset: Latin letters inside Bengali text keep Inter / Plus Jakarta Sans.
// Not preloaded — the browser fetches it only on pages that show Bengali text.
const hind = Hind_Siliguri({ subsets: ["bengali"], weight: ["400", "500", "600", "700"], variable: "--font-hind", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://dukhee.com"),
  title: { default: "Dukhee — Healthcare for Everyone", template: "%s | Dukhee" },
  description: "Transparent, affordable and accountable healthcare in Bangladesh. Verified doctors, hospitals, honest reviews and the Dukhee Health Card.",
};

export const viewport: Viewport = { themeColor: "#FFFFFF", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={await getLang()} className={`${jakarta.variable} ${inter.variable} ${hind.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
