import type { Lang } from "@/lib/i18n";

/*
 * Partner hospitals (list from the user, 2026-12-20; the user confirmed they are Dukhee's partners).
 * Logos come from each hospital's own website and live in public/partners/.
 * Where a logo could not be downloaded (the site blocked access, or the logo is white),
 * `logo` is empty and the tile shows the name instead. When the admin panel is built
 * (phase 3), this list moves to the database.
 */
export type Partner = { name: Record<Lang, string>; area: Record<Lang, string>; logo?: string };

export const partners: Partner[] = [
  { name: { en: "Square Hospitals Ltd.", bn: "স্কয়ার হাসপাতাল" }, area: { en: "Panthapath, Dhaka", bn: "পান্থপথ, ঢাকা" } },
  { name: { en: "Evercare Hospital Dhaka", bn: "এভারকেয়ার হাসপাতাল ঢাকা" }, area: { en: "Bashundhara, Dhaka", bn: "বসুন্ধরা, ঢাকা" }, logo: "/partners/evercare-dhaka.png" },
  { name: { en: "Continental Hospital PLC", bn: "কন্টিনেন্টাল হাসপাতাল" }, area: { en: "Gulshan, Dhaka", bn: "গুলশান, ঢাকা" }, logo: "/partners/continental.png" },
  { name: { en: "LABAID Specialized Hospital", bn: "ল্যাবএইড স্পেশালাইজড হাসপাতাল" }, area: { en: "Dhanmondi, Dhaka", bn: "ধানমন্ডি, ঢাকা" }, logo: "/partners/labaid.png" },
  { name: { en: "Bangladesh Specialized Hospital", bn: "বাংলাদেশ স্পেশালাইজড হাসপাতাল" }, area: { en: "Shyamoli, Dhaka", bn: "শ্যামলী, ঢাকা" }, logo: "/partners/bangladesh-specialized.png" },
  { name: { en: "BRB Hospitals Limited", bn: "বিআরবি হাসপাতাল" }, area: { en: "Panthapath, Dhaka", bn: "পান্থপথ, ঢাকা" } },
  { name: { en: "Farazy Hospital Ltd.", bn: "ফরাজী হাসপাতাল" }, area: { en: "Banasree, Dhaka", bn: "বনশ্রী, ঢাকা" } },
  { name: { en: "Central Hospital Limited", bn: "সেন্ট্রাল হাসপাতাল" }, area: { en: "Green Road, Dhaka", bn: "গ্রিন রোড, ঢাকা" }, logo: "/partners/central.png" },
  { name: { en: "Apollo Clinic (JMI Specialized Hospital)", bn: "অ্যাপোলো ক্লিনিক (জেএমআই স্পেশালাইজড হাসপাতাল)" }, area: { en: "Dhanmondi, Dhaka", bn: "ধানমন্ডি, ঢাকা" }, logo: "/partners/apollo-clinic.png" },
  { name: { en: "Holy Family Red Crescent Medical College Hospital", bn: "হলি ফ্যামিলি রেড ক্রিসেন্ট মেডিকেল কলেজ হাসপাতাল" }, area: { en: "Eskaton, Dhaka", bn: "ইস্কাটন, ঢাকা" } },
  { name: { en: "Ibn Sina Specialized Hospital", bn: "ইবনে সিনা স্পেশালাইজড হাসপাতাল" }, area: { en: "Dhanmondi, Dhaka", bn: "ধানমন্ডি, ঢাকা" } },
  { name: { en: "Asgar Ali Hospital", bn: "আসগর আলী হাসপাতাল" }, area: { en: "Gendaria, Dhaka", bn: "গেন্ডারিয়া, ঢাকা" }, logo: "/partners/asgar-ali.png" },
  { name: { en: "National Heart Foundation Hospital", bn: "ন্যাশনাল হার্ট ফাউন্ডেশন হাসপাতাল" }, area: { en: "Mirpur, Dhaka", bn: "মিরপুর, ঢাকা" } },
  { name: { en: "Ad-din Women's Medical College Hospital", bn: "আদ-দ্বীন উইমেন্স মেডিকেল কলেজ হাসপাতাল" }, area: { en: "Dhaka", bn: "ঢাকা" } },
  { name: { en: "Ahsania Mission Cancer & General Hospital", bn: "আহসানিয়া মিশন ক্যান্সার ও জেনারেল হাসপাতাল" }, area: { en: "Uttara, Dhaka", bn: "উত্তরা, ঢাকা" }, logo: "/partners/ahsania-mission.png" },
  { name: { en: "Evercare Hospital Chattogram", bn: "এভারকেয়ার হাসপাতাল চট্টগ্রাম" }, area: { en: "Chattogram", bn: "চট্টগ্রাম" }, logo: "/partners/evercare-chattogram.png" },
  { name: { en: "Apollo Imperial Hospital", bn: "অ্যাপোলো ইম্পেরিয়াল হাসপাতাল" }, area: { en: "Chattogram", bn: "চট্টগ্রাম" }, logo: "/partners/apollo-imperial.png" },
  { name: { en: "Mount Adora Hospital", bn: "মাউন্ট এডোরা হাসপাতাল" }, area: { en: "Sylhet", bn: "সিলেট" }, logo: "/partners/mount-adora.png" },
  { name: { en: "Al Haramain Hospital", bn: "আল হারামাইন হাসপাতাল" }, area: { en: "Sylhet", bn: "সিলেট" }, logo: "/partners/al-haramain.png" },
  { name: { en: "Prime Hospital", bn: "প্রাইম হাসপাতাল" }, area: { en: "Rangpur", bn: "রংপুর" } },
];
