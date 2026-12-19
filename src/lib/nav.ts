// All site navigation in one place. Labels in both languages; links are written without the
// /bn prefix — wrap them in lp(lang, href) from lib/i18n.
import { basePath, type Lang } from "./i18n";

type L = Record<Lang, string>;

// Header row 3 (category menu)
export const mainNav = [
  { href: "/", label: { en: "Home", bn: "হোম" } },
  { href: "/doctors", label: { en: "Doctors", bn: "ডাক্তার" } },
  { href: "/hospitals", label: { en: "Hospitals & Labs", bn: "হাসপাতাল ও ল্যাব" } },
  { href: "/blood", label: { en: "Blood Donors", bn: "রক্তদাতা" } },
  { href: "/nurses", label: { en: "Nurses & Home Care", bn: "নার্স ও হোম কেয়ার" } },
  { href: "/ambulance", label: { en: "Ambulance", bn: "অ্যাম্বুলেন্স" } },
  { href: "/health-card", label: { en: "Health Card", bn: "হেলথ কার্ড" } },
] as const satisfies readonly { href: string; label: L }[];

// "More" dropdown — no pages yet, so not clickable ("Soon")
export const moreNav: L[] = [
  { en: "Online Consultation", bn: "অনলাইনে ডাক্তার দেখানো" },
  { en: "Affordable Medicine", bn: "কম দামে ওষুধ" },
  { en: "Free Medical Camps", bn: "ফ্রি মেডিকেল ক্যাম্প" },
];
export const soonLabel: L = { en: "Soon", bn: "শীঘ্রই" };

// Header row 1 small links
export const topLinks = [
  { href: "/join", label: { en: "Become a Provider", bn: "সেবাদাতা হিসেবে যোগ দিন" } },
  { href: "/health-tips", label: { en: "Health Tips", bn: "স্বাস্থ্য পরামর্শ" } },
] as const satisfies readonly { href: string; label: L }[];

export const EMERGENCY_TEL = "tel:999"; // Bangladesh national emergency service

// href without the /bn prefix; works for both languages
export const isActive = (pathname: string, href: string) => {
  const p = basePath(pathname);
  return href === "/" ? p === "/" : p.startsWith(href);
};

// Social media links (vertical rail on the right + footer).
// href "" = account not ready yet → shown faded, not clickable (no broken links). Fill in when the user gives the URLs.
export const socialLinks = [
  { key: "facebook", label: "Facebook", href: "" },
  { key: "instagram", label: "Instagram", href: "" },
  { key: "linkedin", label: "LinkedIn", href: "" },
  { key: "youtube", label: "YouTube", href: "" },
  { key: "whatsapp", label: "WhatsApp", href: "" },
  { key: "x", label: "X", href: "" },
  { key: "tiktok", label: "TikTok", href: "" },
] as const;
