import type { DoctorCardData } from "@/lib/doctors";

/*
 * নমুনা (ডেমো) ডাক্তার কার্ড — শুধু দেখানোর জন্য যে কার্ড কেমন দেখাবে।
 * এরা আসল ডাক্তার নয়: নাম "নমুনা ডাক্তার", হাসপাতাল "নমুনা হাসপাতাল", প্রতিটি কার্ডে "নমুনা" ব্যাজ,
 * কোনো লিংক/বুকিং নেই। ছবিগুলো আঁকা ছবি (public/samples/), কোনো আসল মানুষের নয়। ডাটাবেসে একজনও প্রকাশিত ডাক্তার এলে এগুলো আর দেখায় না।
 */
type Sample = DoctorCardData & { hospital_bn: string; area_bn: string; designation_bn: string };

const base = { name_bn: "নমুনা ডাক্তার", bmdc_no: null, chamber: null, verified: true } as const;

export const sampleDoctors: Sample[] = [
  { ...base, id: -1, photo: "/samples/doctor-1.svg", name: "Sample Doctor", specialty: "Cardiology", degrees: "MBBS, FCPS (Medicine), MD (Cardiology)", designation: "Associate Professor", designation_bn: "সহযোগী অধ্যাপক", district: "Dhaka", area: "Dhanmondi", area_bn: "ধানমন্ডি", fee: 1000, gender: "male", experience_years: 14, hospital: "Sample Hospital", hospital_bn: "নমুনা হাসপাতাল", rating: 4.8, reviews: 36 },
  { ...base, id: -2, photo: "/samples/doctor-2.svg", name: "Sample Doctor", specialty: "Gynaecology & Obstetrics", degrees: "MBBS, FCPS (Obs & Gynae)", designation: "Consultant", designation_bn: "কনসালট্যান্ট", district: "Chattogram", area: "GEC Circle", area_bn: "জিইসি মোড়", fee: 800, gender: "female", experience_years: 10, hospital: "Sample Hospital", hospital_bn: "নমুনা হাসপাতাল", rating: 4.9, reviews: 52 },
  { ...base, id: -3, photo: "/samples/doctor-3.svg", name: "Sample Doctor", specialty: "Pediatrics", degrees: "MBBS, DCH, MD (Paediatrics)", designation: "Child Specialist", designation_bn: "শিশু বিশেষজ্ঞ", district: "Rangpur", area: "Jahaj Company Mor", area_bn: "জাহাজ কোম্পানি মোড়", fee: 600, gender: "male", experience_years: 8, hospital: "Sample Hospital", hospital_bn: "নমুনা হাসপাতাল", rating: 4.6, reviews: 21 },
  { ...base, id: -4, photo: "/samples/doctor-4.svg", name: "Sample Doctor", specialty: "Dermatology", degrees: "MBBS, DDV, FCPS (Dermatology)", designation: "Consultant", designation_bn: "কনসালট্যান্ট", district: "Sylhet", area: "Zindabazar", area_bn: "জিন্দাবাজার", fee: 700, gender: "female", experience_years: 7, hospital: "Sample Hospital", hospital_bn: "নমুনা হাসপাতাল", rating: 4.7, reviews: 18 },
  { ...base, id: -5, photo: "/samples/doctor-5.svg", name: "Sample Doctor", specialty: "Internal Medicine", degrees: "MBBS, FCPS (Medicine)", designation: "Medicine Specialist", designation_bn: "মেডিসিন বিশেষজ্ঞ", district: "Rajshahi", area: "Laxmipur", area_bn: "লক্ষ্মীপুর", fee: 500, gender: "male", experience_years: 12, hospital: "Sample Hospital", hospital_bn: "নমুনা হাসপাতাল", rating: 4.5, reviews: 44 },
  { ...base, id: -6, photo: "/samples/doctor-6.svg", name: "Sample Doctor", specialty: "Orthopedics", degrees: "MBBS, MS (Orthopaedics)", designation: "Bone & Joint Surgeon", designation_bn: "হাড় ও জোড়া সার্জন", district: "Khulna", area: "Sonadanga", area_bn: "সোনাডাঙ্গা", fee: 900, gender: "male", experience_years: 16, hospital: "Sample Hospital", hospital_bn: "নমুনা হাসপাতাল", rating: 4.8, reviews: 29 },
  { ...base, id: -7, photo: "/samples/doctor-3.svg", name: "Sample Doctor", specialty: "Gastroenterology", degrees: "MBBS, MD (Gastroenterology)", designation: "Liver & Stomach Specialist", designation_bn: "পেট ও লিভার বিশেষজ্ঞ", district: "Dhaka", area: "Mirpur", area_bn: "মিরপুর", fee: 800, gender: "male", experience_years: 11, hospital: "Sample Hospital", hospital_bn: "নমুনা হাসপাতাল", rating: 4.7, reviews: 33 },
  { ...base, id: -8, photo: "/samples/doctor-4.svg", name: "Sample Doctor", specialty: "Dentistry", degrees: "BDS, FCPS (Dental Surgery)", designation: "Dental Surgeon", designation_bn: "দাঁতের সার্জন", district: "Cumilla", area: "Kandirpar", area_bn: "কান্দিরপাড়", fee: 500, gender: "female", experience_years: 6, hospital: "Sample Hospital", hospital_bn: "নমুনা হাসপাতাল", rating: 4.6, reviews: 15 },
  { ...base, id: -9, photo: "/samples/doctor-5.svg", name: "Sample Doctor", specialty: "Neuromedicine", degrees: "MBBS, MD (Neurology)", designation: "Neurologist", designation_bn: "স্নায়ুরোগ বিশেষজ্ঞ", district: "Dhaka", area: "Shyamoli", area_bn: "শ্যামলী", fee: 1000, gender: "male", experience_years: 13, hospital: "Sample Hospital", hospital_bn: "নমুনা হাসপাতাল", rating: 4.8, reviews: 27 },
];

/*
 * নমুনা কার্ডেও আসল সার্চের মতো ছাঁকা — যাতে বোঝা যায় সার্চ/ফিল্টার কীভাবে কাজ করবে।
 * q: মিলে যাওয়া বিভাগ (matched) বা নাম/ডিগ্রি/বিভাগের লেখা; এলাকায় না থাকলে সারা দেশ (widened)।
 */
export function filterSamples(opts: { q: string; matched: string[]; specialty: string; gender: string; district: string | null; sort: string }) {
  const q = opts.q.toLowerCase();
  let list = sampleDoctors.filter((d) =>
    (!opts.specialty || d.specialty === opts.specialty) &&
    (!opts.gender || d.gender === opts.gender) &&
    (!q || opts.matched.includes(d.specialty) || [d.specialty, d.degrees ?? "", d.designation ?? "", d.designation_bn].some((x) => x.toLowerCase().includes(q))),
  );
  let widened = false;
  if (opts.district) {
    const local = list.filter((d) => d.district === opts.district);
    if (local.length) list = local; else widened = list.length > 0;
  }
  const by: Record<string, (a: Sample, b: Sample) => number> = {
    rating: (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
    experience: (a, b) => (b.experience_years ?? 0) - (a.experience_years ?? 0),
    fee: (a, b) => (a.fee ?? 0) - (b.fee ?? 0),
  };
  if (by[opts.sort]) list = [...list].sort(by[opts.sort]);
  else if (opts.matched.length) list = [...list].sort((a, b) => opts.matched.indexOf(a.specialty) - opts.matched.indexOf(b.specialty));
  return { list, widened };
}

/* ---------- নমুনা প্রোফাইল (/doctors/sample-1 …) ---------- */

export const sampleSlug = (d: { id: number }) => `sample-${-d.id}`;
export const sampleBySlug = (slug: string) => {
  const m = /^sample-(\d{1,2})$/.exec(slug);
  return m ? sampleDoctors.find((d) => d.id === -Number(m[1])) ?? null : null;
};

export const sampleProfile = {
  visiting: { en: "Sat–Thu, 5 pm – 9 pm", bn: "শনি–বৃহস্পতি, বিকাল ৫টা – রাত ৯টা" },
  about: {
    en: "This is a sample profile. It shows how a real doctor’s page will look — qualifications, chamber, visiting time and patient reviews.",
    bn: "এটা একটা নমুনা প্রোফাইল। আসল ডাক্তারের পাতা কেমন হবে — যোগ্যতা, চেম্বার, রোগী দেখার সময় আর রোগীদের রিভিউ — তা বোঝানোর জন্য।",
  },
};

// নমুনা রিভিউ — স্পষ্ট "নমুনা" লেখা থাকে, কোনো আসল রোগীর নয়
const SAMPLE_REVIEWS = [
  { rating: 5, en: "Listened to me carefully and explained everything simply. The Dukhee team booked the serial on the same day.", bn: "মন দিয়ে কথা শুনেছেন, সব সহজ করে বুঝিয়ে দিয়েছেন। দূঃখি টিম সেদিনই সিরিয়াল করে দিয়েছে।" },
  { rating: 4, en: "Good doctor. I had to wait a little at the chamber, but the treatment helped.", bn: "ভালো ডাক্তার। চেম্বারে একটু অপেক্ষা করতে হয়েছে, তবে চিকিৎসায় উপকার পেয়েছি।" },
  { rating: 5, en: "Wrote only the medicines I needed and told me what to eat. Very kind.", bn: "যতটুকু দরকার ততটুকুই ওষুধ দিয়েছেন, কী খেতে হবে বলে দিয়েছেন। খুব ভালো ব্যবহার।" },
];
export function sampleReviews(lang: "en" | "bn") {
  return SAMPLE_REVIEWS.map((r, i) => ({
    id: -(i + 1), rating: r.rating, comment: r[lang], author: lang === "bn" ? "নমুনা রোগী" : "Sample patient", visited: i === 0,
    created_at: new Date(Date.UTC(2026, 10, 20 - i * 9)).toISOString(),
  }));
}
// নমুনা কার্ডের রেটিং নমুনা রিভিউ থেকেই (৩টি, গড় ৪.৭) — কার্ড আর প্রোফাইলে একই সংখ্যা
for (const d of sampleDoctors) { d.reviews = SAMPLE_REVIEWS.length; d.rating = SAMPLE_REVIEWS.reduce((a, r) => a + r.rating, 0) / SAMPLE_REVIEWS.length; }
