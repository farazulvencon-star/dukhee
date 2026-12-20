import { norm } from "./specialties";

/* হাসপাতালের ধরন ও সেবার তালিকা + সেবা-সার্চ — ডাটাবেস ছাড়া, তাই ব্রাউজারেও চলে (সার্চ বক্সের পরামর্শ) */

export type HospitalType = "hospital" | "diagnostic" | "clinic";
export const HOSPITAL_TYPES: { key: HospitalType; en: string; bn: string; plural: { en: string; bn: string } }[] = [
  { key: "hospital", en: "Hospital", bn: "হাসপাতাল", plural: { en: "Hospitals", bn: "হাসপাতাল" } },
  { key: "diagnostic", en: "Diagnostic centre", bn: "ডায়াগনস্টিক সেন্টার", plural: { en: "Diagnostic centres", bn: "ডায়াগনস্টিক" } },
  { key: "clinic", en: "Clinic", bn: "ক্লিনিক", plural: { en: "Clinics", bn: "ক্লিনিক" } },
];
export const isHospitalType = (v: string): v is HospitalType => HOSPITAL_TYPES.some((t) => t.key === v);
export const typeLabel = (t: string, lang: "en" | "bn") => HOSPITAL_TYPES.find((x) => x.key === t)?.[lang] ?? t;

/*
 * সেবার তালিকা — hospitals.services-এ এই key-গুলো কমা দিয়ে থাকে।
 * keywords = মানুষ যেভাবে লেখে (ইংরেজি, বাংলা, বাংলিশ), যাতে "আল্ট্রা" লিখলেও আলট্রাসনোগ্রাম পাওয়া যায়।
 */
export type Service = { key: string; en: string; bn: string; keywords: string[] };
export const SERVICES: Service[] = [
  { key: "emergency", en: "24-hour emergency", bn: "২৪ ঘণ্টা জরুরি বিভাগ", keywords: ["emergency", "24 hour", "jorurui", "jaruri", "জরুরি", "ইমার্জেন্সি", "এমার্জেন্সি"] },
  { key: "icu", en: "ICU", bn: "আইসিইউ", keywords: ["icu", "intensive", "আইসিইউ", "আই সি ইউ"] },
  { key: "ccu", en: "CCU (heart)", bn: "সিসিইউ (হার্ট)", keywords: ["ccu", "cardiac care", "সিসিইউ"] },
  { key: "nicu", en: "NICU (newborn)", bn: "এনআইসিইউ (নবজাতক)", keywords: ["nicu", "newborn", "এনআইসিইউ", "নবজাতক"] },
  { key: "ot", en: "Operation theatre", bn: "অপারেশন থিয়েটার", keywords: ["operation", "surgery", "ot", "opareshon", "অপারেশন", "সার্জারি", "অস্ত্রোপচার"] },
  { key: "maternity", en: "Delivery & maternity", bn: "ডেলিভারি ও প্রসূতি", keywords: ["delivery", "maternity", "caesar", "cesar", "normal delivery", "ডেলিভারি", "প্রসূতি", "সিজার", "বাচ্চা প্রসব", "প্রসব"] },
  { key: "dialysis", en: "Dialysis", bn: "ডায়ালাইসিস", keywords: ["dialysis", "dialisis", "ডায়ালাইসিস", "ডায়ালিসিস"] },
  { key: "lab", en: "Blood & urine tests", bn: "রক্ত ও প্রস্রাব পরীক্ষা", keywords: ["lab", "pathology", "blood test", "cbc", "sugar test", "urine test", "test", "রক্ত পরীক্ষা", "প্রস্রাব পরীক্ষা", "সুগার", "ল্যাব", "প্যাথলজি", "টেস্ট", "পরীক্ষা"] },
  { key: "xray", en: "X-ray", bn: "এক্স-রে", keywords: ["xray", "x ray", "x-ray", "এক্সরে", "এক্স রে", "এক্স-রে"] },
  { key: "ultrasound", en: "Ultrasound", bn: "আলট্রাসনোগ্রাম", keywords: ["ultrasound", "ultra", "usg", "sonogram", "আলট্রা", "আল্ট্রা", "আলট্রাসনো", "আল্ট্রাসনো", "সনোগ্রাম"] },
  { key: "ct", en: "CT scan", bn: "সিটি স্ক্যান", keywords: ["ct scan", "ct", "সিটি স্ক্যান", "সিটি"] },
  { key: "mri", en: "MRI", bn: "এমআরআই", keywords: ["mri", "এমআরআই", "এম আর আই"] },
  { key: "ecg", en: "ECG & Echo", bn: "ইসিজি ও ইকো", keywords: ["ecg", "echo", "ইসিজি", "ইকো"] },
  { key: "pharmacy", en: "Pharmacy", bn: "ফার্মেসি", keywords: ["pharmacy", "medicine shop", "ফার্মেসি", "ওষুধের দোকান"] },
  { key: "ambulance", en: "Ambulance", bn: "অ্যাম্বুলেন্স", keywords: ["ambulance", "অ্যাম্বুলেন্স", "এম্বুলেন্স"] },
  { key: "blood_bank", en: "Blood bank", bn: "ব্লাড ব্যাংক", keywords: ["blood bank", "ব্লাড ব্যাংক", "রক্ত ব্যাংক"] },
  { key: "cabin", en: "Cabin & ward", bn: "কেবিন ও ওয়ার্ড", keywords: ["cabin", "ward", "bed", "admit", "কেবিন", "ওয়ার্ড", "বেড", "ভর্তি"] },
  { key: "physio", en: "Physiotherapy", bn: "ফিজিওথেরাপি", keywords: ["physio", "physiotherapy", "ফিজিও", "ফিজিওথেরাপি"] },
];
export const serviceByKey = (k: string) => SERVICES.find((s) => s.key === k);
export const parseServices = (v: string | null | undefined) => (v ?? "").split(",").map((x) => x.trim()).filter((k) => serviceByKey(k));

export type ServiceMatch = { s: Service; term: string };
/** লেখার মধ্যে কোন সেবার কথা আছে — শব্দের শুরু থেকে মিলতে হবে (ডাক্তারের সার্চের একই নিয়ম) */
export function matchServices(query: string, limit = 3): ServiceMatch[] {
  const q = norm(query);
  if (q.length < 2) return [];
  return SERVICES.map((s) => {
    let score = 0;
    let term = "";
    for (const raw of [s.en, s.bn, ...s.keywords]) {
      const t = norm(raw);
      if (!t) continue;
      const hit = t.length <= 3 && /^[a-z]+$/.test(t) ? new RegExp(`(^|\\s)${t}(\\s|$)`).test(q) : new RegExp(`(^|\\s)${t}`, "u").test(q) || (q.length >= 3 && t.startsWith(q));
      if (hit) { score += t.length; if (t.length > term.length) term = q.includes(t) ? raw : query.trim(); }
    }
    return { s, score, term };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map(({ s, term }) => ({ s, term }));
}

