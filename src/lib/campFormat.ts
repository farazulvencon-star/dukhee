/* ক্যাম্পের তারিখ/সময় দেখানো — ক্লায়েন্ট আর সার্ভার দুদিকেই। "YYYY-MM-DD HH:MM" স্ট্রিং (ঢাকার সময়) থেকে। */
import type { Lang } from "./i18n";

const asUtc = (s: string) => new Date(`${s.replace(" ", "T")}:00Z`);
const fmt = (lang: Lang, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", { timeZone: "UTC", ...o });

export const campDay = (lang: Lang, s: string) => fmt(lang, { day: "numeric" }).format(asUtc(s));
export const campMonth = (lang: Lang, s: string) => fmt(lang, { month: "short" }).format(asUtc(s));
export const campDate = (lang: Lang, s: string) => fmt(lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(asUtc(s));
const BN = "০১২৩৪৫৬৭৮৯";
const bnNum = (n: string) => n.replace(/[0-9]/g, (d) => BN[+d]);
// বাংলায় AM/PM নয় — ভোর/সকাল/দুপুর/বিকাল/সন্ধ্যা/রাত
export function campTime(lang: Lang, s: string) {
  if (lang === "en") return fmt(lang, { hour: "numeric", minute: "2-digit", hour12: true }).format(asUtc(s));
  const h = Number(s.slice(11, 13)), m = s.slice(14, 16);
  const part = h < 4 ? "রাত" : h < 6 ? "ভোর" : h < 12 ? "সকাল" : h < 15 ? "দুপুর" : h < 18 ? "বিকাল" : h < 20 ? "সন্ধ্যা" : "রাত";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${part} ${bnNum(String(h12))}টা${m !== "00" ? ` ${bnNum(m)} মিনিট` : ""}`;
}
export function campWhen(lang: Lang, start: string, end: string) {
  const sameDay = start.slice(0, 10) === end.slice(0, 10);
  return sameDay
    ? `${campDate(lang, start)}, ${campTime(lang, start)} – ${campTime(lang, end)}`
    : `${campDate(lang, start)} – ${campDate(lang, end)}`;
}
export const CAMP_TYPES: Record<string, Record<Lang, string>> = {
  general: { en: "General health camp", bn: "সাধারণ স্বাস্থ্য ক্যাম্প" }, eye: { en: "Eye camp", bn: "চোখের ক্যাম্প" }, dental: { en: "Dental camp", bn: "দাঁতের ক্যাম্প" },
  diabetes: { en: "Diabetes & pressure", bn: "ডায়াবেটিস ও প্রেসার" }, mother_child: { en: "Mother & child", bn: "মা ও শিশু" }, other: { en: "Health camp", bn: "স্বাস্থ্য ক্যাম্প" },
};
export const CAMP_STATE: Record<string, Record<Lang, string>> = {
  upcoming: { en: "Upcoming", bn: "আসছে" }, live: { en: "Happening now", bn: "এখন চলছে" }, done: { en: "Finished", bn: "শেষ হয়েছে" }, cancelled: { en: "Cancelled", bn: "বাতিল" },
};
