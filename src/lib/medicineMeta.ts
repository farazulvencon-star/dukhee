/* ওষুধের দোকানের বিভাগ, ধরন আর দাম দেখানো — ডাটাবেস ছাড়া, ক্লায়েন্ট আর সার্ভার দুদিকেই চলে। */
import { num, type Lang } from "./i18n";

type L = Record<Lang, string>;
export const MED_CATEGORIES: Record<string, L> = {
  fever_pain: { en: "Fever & pain", bn: "জ্বর ও ব্যথা" },
  gastric: { en: "Gastric & acidity", bn: "গ্যাস্ট্রিক" },
  cold_allergy: { en: "Cold, cough & allergy", bn: "সর্দি-কাশি ও অ্যালার্জি" },
  diabetes: { en: "Diabetes", bn: "ডায়াবেটিস" },
  heart_bp: { en: "Pressure & heart", bn: "প্রেসার ও হার্ট" },
  vitamins: { en: "Vitamins & minerals", bn: "ভিটামিন ও মিনারেল" },
  mother_baby: { en: "Mother & baby", bn: "মা ও শিশু" },
  skin: { en: "Skin", bn: "চর্মরোগ" },
  antibiotic: { en: "Antibiotics", bn: "অ্যান্টিবায়োটিক" },
  first_aid: { en: "First aid", bn: "প্রাথমিক চিকিৎসা" },
  devices: { en: "Health devices", bn: "স্বাস্থ্য যন্ত্র" },
  other: { en: "Other", bn: "অন্যান্য" },
};
export const isMedCategory = (c: unknown): c is string => typeof c === "string" && c in MED_CATEGORIES;

export const MED_FORMS: Record<string, L> = {
  tablet: { en: "Tablet", bn: "ট্যাবলেট" }, capsule: { en: "Capsule", bn: "ক্যাপসুল" }, syrup: { en: "Syrup", bn: "সিরাপ" },
  suspension: { en: "Suspension", bn: "সাসপেনশন" }, injection: { en: "Injection", bn: "ইনজেকশন" }, cream: { en: "Cream / ointment", bn: "ক্রিম / মলম" },
  drops: { en: "Drops", bn: "ড্রপ" }, inhaler: { en: "Inhaler", bn: "ইনহেলার" }, saline: { en: "Saline", bn: "স্যালাইন" },
  device: { en: "Device", bn: "যন্ত্র" }, other: { en: "Other", bn: "অন্যান্য" },
};

export const taka = (lang: Lang, n: number) =>
  `৳${num(lang, n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }))}`;

export const MAX_QTY = 20;
export const MAX_LINES = 30;
