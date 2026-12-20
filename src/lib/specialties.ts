import type { HealthIconName } from "@/components/icons/HealthIcon";

/*
 * Doctor specialties: the one list for the home page, the doctors page and the smart search.
 * `name` is the key stored in doctors.specialty (English). `title` = what the doctor is called.
 * `keywords` = how people actually write their problem — English, Bangla and Banglish —
 * so "বুকে ব্যথা" or "buke betha" finds a heart doctor. Lowercase; matched as substrings.
 */
export type Specialty = {
  name: string;
  text: string;
  bn: [string, string];
  icon: HealthIconName;
  title: { en: string; bn: string };
  keywords: string[];
};

export const specialties: Specialty[] = [
  { name: "Internal Medicine", text: "Fever, dengue, typhoid, weakness", bn: ["মেডিসিন", "জ্বর, ডেঙ্গু, টাইফয়েড, দুর্বলতা"], icon: "stethoscope",
    title: { en: "Medicine specialist", bn: "মেডিসিন বিশেষজ্ঞ" },
    keywords: ["medicine", "fever", "dengue", "typhoid", "weakness", "jaundice", "chikungunya", "infection", "jor", "jwor", "জ্বর", "ডেঙ্গু", "টাইফয়েড", "দুর্বল", "জন্ডিস", "মেডিসিন", "চিকুনগুনিয়া"] },
  { name: "General Physician", text: "Cold & flu, fever, headache, body ache", bn: ["সাধারণ চিকিৎসক", "সর্দি-কাশি, জ্বর, মাথাব্যথা, গা ব্যথা"], icon: "doctor",
    title: { en: "General physician", bn: "সাধারণ চিকিৎসক" },
    keywords: ["general", "gp", "mbbs", "cold", "flu", "cough", "headache", "body ache", "vomit", "sordi", "kashi", "সর্দি", "কাশি", "মাথা ব্যথা", "মাথাব্যথা", "গা ব্যথা", "বমি", "সাধারণ"] },
  { name: "Neuromedicine", text: "Migraine, stroke, seizure, numbness", bn: ["স্নায়ুরোগ (নিউরো)", "মাইগ্রেন, স্ট্রোক, খিঁচুনি, অবশ ভাব"], icon: "neurology",
    title: { en: "Neurologist", bn: "স্নায়ুরোগ বিশেষজ্ঞ" },
    keywords: ["neuro", "brain", "migraine", "stroke", "seizure", "epilepsy", "numb", "paralysis", "dizziness", "vertigo", "parkinson", "মাইগ্রেন", "স্ট্রোক", "খিঁচুনি", "মৃগী", "অবশ", "মাথা ঘোরা", "স্নায়ু", "নিউরো", "ব্রেন", "মস্তিষ্ক"] },
  { name: "Gynaecology & Obstetrics", text: "Pregnancy care, irregular periods, PCOS", bn: ["গাইনি ও প্রসূতি", "গর্ভকালীন যত্ন, অনিয়মিত মাসিক, PCOS"], icon: "pregnant",
    title: { en: "Gynaecologist", bn: "গাইনি বিশেষজ্ঞ" },
    keywords: ["gynae", "gyne", "gynec", "obstetric", "pregnan", "period", "menstru", "pcos", "pcod", "infertility", "delivery", "white discharge", "uterus", "gaini", "গাইনি", "গর্ভ", "প্রসূতি", "মাসিক", "পিরিয়ড", "বাচ্চা হচ্ছে না", "বন্ধ্যা", "ডেলিভারি", "সিজার", "জরায়ু", "সাদা স্রাব"] },
  { name: "Urology", text: "Kidney stone, burning urine, prostate, UTI", bn: ["মূত্ররোগ (ইউরোলজি)", "কিডনিতে পাথর, প্রস্রাবে জ্বালা, প্রোস্টেট"], icon: "bladder",
    title: { en: "Urologist", bn: "মূত্ররোগ বিশেষজ্ঞ" },
    keywords: ["urolog", "urine", "uti", "prostate", "kidney stone", "stone", "bladder", "prosrab", "প্রস্রাব", "প্রসাব", "পাথর", "প্রোস্টেট", "মূত্র", "ইউরো"] },
  { name: "Oncology", text: "Breast lump, cancer screening, chemotherapy", bn: ["ক্যান্সার", "স্তনে চাকা, ক্যান্সার পরীক্ষা, কেমোথেরাপি"], icon: "ribbon",
    title: { en: "Oncologist", bn: "ক্যান্সার বিশেষজ্ঞ" },
    keywords: ["cancer", "oncolog", "tumou", "tumor", "chemo", "radiotherapy", "lump", "breast", "ক্যান্সার", "ক্যানসার", "টিউমার", "কেমো", "চাকা", "স্তন"] },
  { name: "Rheumatology", text: "Joint pain, arthritis, gout, back stiffness", bn: ["বাতরোগ", "গিঁটে ব্যথা, আর্থ্রাইটিস, গেঁটেবাত"], icon: "joints",
    title: { en: "Rheumatologist", bn: "বাতরোগ বিশেষজ্ঞ" },
    keywords: ["rheumat", "arthritis", "gout", "joint pain", "uric", "lupus", "bat", "বাত", "গিঁট", "গিরা", "জয়েন্ট", "আর্থ্রাইটিস", "ইউরিক"] },
  { name: "Family Medicine", text: "Routine checkup, BP, diabetes, fever", bn: ["ফ্যামিলি মেডিসিন", "নিয়মিত চেকআপ, প্রেশার, ডায়াবেটিস"], icon: "family",
    title: { en: "Family physician", bn: "ফ্যামিলি চিকিৎসক" },
    keywords: ["family", "checkup", "check up", "routine", "চেকআপ", "চেক আপ", "পরিবার", "ফ্যামিলি"] },
  { name: "Cardiology", text: "Chest pain, high BP, palpitations", bn: ["হৃদরোগ", "বুকে ব্যথা, উচ্চ রক্তচাপ, বুক ধড়ফড়"], icon: "heart",
    title: { en: "Cardiologist", bn: "হৃদরোগ বিশেষজ্ঞ" },
    keywords: ["cardio", "heart", "chest pain", "blood pressure", "high bp", "bp", "pressure", "palpitation", "hypertension", "buke betha", "hart", "হার্ট", "হৃদ", "বুকে ব্যথা", "বুক ব্যথা", "বুক ধড়ফড়", "ধড়ফড়", "প্রেশার", "প্রেসার", "রক্তচাপ", "হার্ট অ্যাটাক"] },
  { name: "Endocrinology", text: "Diabetes, thyroid, obesity, hormones", bn: ["ডায়াবেটিস ও হরমোন", "ডায়াবেটিস, থাইরয়েড, অতিরিক্ত ওজন"], icon: "thyroid",
    title: { en: "Endocrinologist", bn: "ডায়াবেটিস ও হরমোন বিশেষজ্ঞ" },
    keywords: ["endocrin", "diabet", "sugar", "thyroid", "hormone", "obesity", "insulin", "dayabetis", "ডায়াবেটিস", "ডায়বেটিস", "সুগার", "থাইরয়েড", "হরমোন", "মোটা", "ইনসুলিন"] },
  { name: "Gastroenterology", text: "Gastric, acidity, fatty liver, constipation", bn: ["পেট ও লিভার", "গ্যাস্ট্রিক, এসিডিটি, ফ্যাটি লিভার, কোষ্ঠকাঠিন্য"], icon: "stomach",
    title: { en: "Gastroenterologist", bn: "পেট ও লিভার বিশেষজ্ঞ" },
    keywords: ["gastro", "gastric", "acidity", "stomach", "liver", "hepatitis", "constipation", "diarrh", "ulcer", "ibs", "pet betha", "পেট", "গ্যাস্ট্রিক", "গ্যাস", "এসিডিটি", "লিভার", "কোষ্ঠ", "পাতলা পায়খানা", "আলসার", "হেপাটাইটিস"] },
  { name: "Physical Medicine", text: "Back pain, neck pain, paralysis, sports injury", bn: ["ফিজিক্যাল মেডিসিন", "কোমর ব্যথা, ঘাড় ব্যথা, প্যারালাইসিস"], icon: "backPain",
    title: { en: "Physical medicine specialist", bn: "ফিজিক্যাল মেডিসিন বিশেষজ্ঞ" },
    keywords: ["physical medicine", "physio", "back pain", "neck pain", "sciatica", "frozen shoulder", "komor", "কোমর", "ঘাড়", "সায়াটিকা", "ফিজিও", "প্যারালাইসিস"] },
  { name: "Nutrition", text: "Weight loss, diet plan, diabetic diet", bn: ["পুষ্টিবিদ", "ওজন কমানো, ডায়েট চার্ট, ডায়াবেটিক খাবার"], icon: "nutrition",
    title: { en: "Nutritionist", bn: "পুষ্টিবিদ" },
    keywords: ["nutrition", "diet", "weight loss", "weight gain", "food", "পুষ্টি", "ডায়েট", "ওজন", "খাবার"] },
  { name: "Dentistry", text: "Toothache, cavity, gum bleeding, root canal", bn: ["দাঁতের ডাক্তার", "দাঁতে ব্যথা, ক্যাভিটি, মাড়ি থেকে রক্ত"], icon: "tooth",
    title: { en: "Dentist", bn: "দাঁতের ডাক্তার" },
    keywords: ["dent", "tooth", "teeth", "gum", "cavity", "root canal", "braces", "dat", "দাঁত", "দাত", "মাড়ি", "রুট ক্যানেল"] },
  { name: "ENT", text: "Sinusitis, tonsillitis, ear pain, hearing loss", bn: ["নাক-কান-গলা", "সাইনাস, টনসিল, কানে ব্যথা, কম শোনা"], icon: "ear",
    title: { en: "ENT specialist", bn: "নাক-কান-গলা বিশেষজ্ঞ" },
    keywords: ["ent", "ear", "nose", "throat", "sinus", "tonsil", "hearing", "voice", "kan", "কান", "নাক", "গলা", "সাইনাস", "টনসিল", "কম শোনা"] },
  { name: "Dermatology", text: "Acne, hair fall, eczema, fungal infection", bn: ["চর্মরোগ", "ব্রণ, চুল পড়া, একজিমা, দাদ-চুলকানি"], icon: "skin",
    title: { en: "Dermatologist", bn: "চর্মরোগ বিশেষজ্ঞ" },
    keywords: ["derma", "skin", "acne", "pimple", "hair fall", "eczema", "fungal", "itch", "allergy", "psoriasis", "chulkani", "চর্ম", "চামড়া", "ব্রণ", "চুল পড়া", "একজিমা", "দাদ", "চুলকানি", "এলার্জি", "অ্যালার্জি"] },
  { name: "Pediatrics", text: "Child fever, cough, diarrhoea, vaccination", bn: ["শিশুরোগ", "শিশুর জ্বর, কাশি, ডায়রিয়া, টিকা"], icon: "baby",
    title: { en: "Child specialist", bn: "শিশু বিশেষজ্ঞ" },
    keywords: ["pediatric", "paediatric", "child", "baby", "kid", "newborn", "vaccin", "shishu", "শিশু", "বাচ্চা", "নবজাতক", "টিকা"] },
  { name: "Nephrology", text: "Kidney disease, dialysis, high creatinine", bn: ["কিডনি রোগ", "কিডনির সমস্যা, ডায়ালাইসিস, ক্রিয়েটিনিন বেশি"], icon: "kidneys",
    title: { en: "Kidney specialist", bn: "কিডনি বিশেষজ্ঞ" },
    keywords: ["nephro", "kidney", "dialysis", "creatinine", "kidni", "কিডনি", "ডায়ালাইসিস", "ক্রিয়েটিনিন"] },
  { name: "Psychology", text: "Anxiety, stress, depression, relationships", bn: ["মনোবিদ", "দুশ্চিন্তা, মানসিক চাপ, মন খারাপ, সম্পর্ক"], icon: "mentalHealth",
    title: { en: "Psychologist", bn: "মনোবিদ" },
    keywords: ["psycholog", "counsel", "anxiety", "stress", "relationship", "দুশ্চিন্তা", "মানসিক চাপ", "মন খারাপ", "কাউন্সেলিং", "সম্পর্ক"] },
  { name: "Ophthalmology", text: "Blurry vision, cataract, red eye, glaucoma", bn: ["চক্ষুরোগ", "ঝাপসা দেখা, ছানি, চোখ লাল, গ্লুকোমা"], icon: "eye",
    title: { en: "Eye specialist", bn: "চক্ষু বিশেষজ্ঞ" },
    keywords: ["ophthalm", "eye", "vision", "cataract", "glaucoma", "glasses", "chokh", "চোখ", "চক্ষু", "ঝাপসা", "ছানি", "চশমা", "গ্লুকোমা"] },
  { name: "Orthopedics", text: "Fracture, knee pain, back pain, joint injury", bn: ["হাড় ও জোড়া", "হাড় ভাঙা, হাঁটু ব্যথা, কোমর ব্যথা"], icon: "bone",
    title: { en: "Orthopedic specialist", bn: "হাড় ও জোড়া বিশেষজ্ঞ" },
    keywords: ["ortho", "bone", "fracture", "knee", "joint injury", "ligament", "spine", "har", "হাড়", "ভাঙা", "হাঁটু", "মচকা", "মেরুদণ্ড"] },
  { name: "Psychiatry", text: "Depression, insomnia, bipolar, OCD", bn: ["মানসিক রোগ", "বিষণ্ণতা, ঘুম না হওয়া, বাইপোলার, OCD"], icon: "head",
    title: { en: "Psychiatrist", bn: "মানসিক রোগ বিশেষজ্ঞ" },
    keywords: ["psychiat", "depression", "insomnia", "sleep", "bipolar", "ocd", "schizo", "addiction", "mental", "মানসিক", "বিষণ্ণ", "ঘুম", "বাইপোলার", "নেশা"] },
  { name: "General Surgery", text: "Hernia, gallstone, appendicitis, lumps", bn: ["জেনারেল সার্জারি", "হার্নিয়া, পিত্তথলির পাথর, অ্যাপেন্ডিক্স"], icon: "stitches",
    title: { en: "Surgeon", bn: "সার্জন" },
    keywords: ["surgery", "surgeon", "operation", "hernia", "gallstone", "gall bladder", "appendi", "সার্জারি", "সার্জন", "অপারেশন", "হার্নিয়া", "পিত্ত", "অ্যাপেন্ডিক্স"] },
  { name: "Colorectal Surgery", text: "Piles, fissure, fistula, rectal bleeding", bn: ["পাইলস ও কোলোরেক্টাল", "পাইলস, ফিসার, ফিস্টুলা, পায়খানায় রক্ত"], icon: "intestine",
    title: { en: "Colorectal surgeon", bn: "কোলোরেক্টাল সার্জন" },
    keywords: ["colorectal", "piles", "hemorrhoid", "haemorrhoid", "fissure", "fistula", "rectal", "anal", "পাইলস", "অর্শ", "ফিসার", "ফিস্টুলা", "পায়খানায় রক্ত", "ভগন্দর"] },
];

export const specialtyByName = (name: string) => specialties.find((s) => s.name === name);

export const specialtyLabel = (name: string, lang: "en" | "bn") => {
  const s = specialtyByName(name);
  return s ? (lang === "bn" ? s.bn[0] : s.name) : name;
};

// common spelling variants people type → one form ("ব্যাথা" → "ব্যথা", "batha" → "betha", "pete" → "pet")
const VARIANTS: [RegExp, string][] = [
  [/ব্যাথ/g, "ব্যথ"], [/বেথা/g, "ব্যথা"], [/\b(batha|bytha|byatha|beta)\b/g, "betha"], [/\bpete\b/g, "pet"], [/\bbuk\b/g, "buke"], [/\bmathay?\b/g, "matha"],
];
export const norm = (q: string) => {
  let s = q.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
  for (const [re, to] of VARIANTS) s = s.replace(re, to);
  return s;
};

/*
 * Smart search: which specialties does this text point to? Each keyword, specialty name,
 * Bangla name and doctor title found in the text scores; longer matches score more
 * ("chest pain" beats "pain"). Returns the best few, best first.
 */
export type SpecialtyMatch = { s: Specialty; term: string };

/** Like matchSpecialties, but also says which word in the text pointed to each specialty (shown to the patient). */
export function matchWithTerms(query: string, limit = 3): SpecialtyMatch[] {
  const q = norm(query);
  if (q.length < 2) return [];
  const scored = specialties.map((s) => {
    const terms = [s.name.toLowerCase(), s.bn[0], s.title.en.toLowerCase(), s.title.bn, ...s.keywords];
    let score = 0;
    let best = "";
    for (const term of terms) {
      const t = norm(term);
      if (!t) continue;
      // short Latin terms ("bp", "ent", "gp") must be whole words, else "parent" would match "ent"
      // and every term must start at a word start, else "চুলকানি" would match "কান" (ear)
      const hit = t.length <= 3 && /^[a-z]+$/.test(t) ? new RegExp(`(^|\\s)${t}(\\s|$)`).test(q) : new RegExp(`(^|\\s)${t}`, "u").test(q) || (q.length >= 4 && t.startsWith(q));
      if (hit) {
        score += t.length;
        if (t.length > best.length) best = q.includes(t) ? term : query.trim();
      }
    }
    return { s, score, term: best };
  });
  return scored.filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map(({ s, term }) => ({ s, term }));
}

export function matchSpecialties(query: string, limit = 3): Specialty[] {
  return matchWithTerms(query, limit).map((m) => m.s);
}

/*
 * জরুরি লক্ষণ: এগুলো লিখলে পাতায় লাল সতর্কবার্তা দেখায় — "হঠাৎ বা তীব্র হলে এখনই ৯৯৯"।
 * ডাক্তার খোঁজা বন্ধ হয় না, শুধু মনে করিয়ে দেয়।
 */
const URGENT = [
  "বুকে ব্যথা", "chest pain", "buke betha", "heart attack", "হার্ট অ্যাটাক", "শ্বাসকষ্ট", "শ্বাস নিতে কষ্ট", "breathing", "shash kosto",
  "stroke", "স্ট্রোক", "অজ্ঞান", "unconscious", "faint", "রক্তবমি", "blood vomit", "খিঁচুনি", "seizure", "বিষ খে", "poison", "সাপে কাট", "snake bite",
  "মুখ বেঁকে", "কথা জড়িয়ে", "প্রচুর রক্ত", "heavy bleeding",
].map(norm);
export function isUrgent(query: string): boolean {
  const q = norm(query);
  return q.length >= 3 && URGENT.some((u) => q.includes(u));
}
