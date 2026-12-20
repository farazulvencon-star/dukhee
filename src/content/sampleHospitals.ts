import type { HospitalCardData, HospitalFull, HospitalType, Price } from "@/lib/hospitals";
import { matchServices } from "@/lib/services";
import { matchSpecialties } from "@/lib/specialties";

/*
 * নমুনা (ডেমো) হাসপাতাল — শুধু দেখানোর জন্য যে পাতা কেমন হবে। এরা আসল নয়:
 * নাম "নমুনা হাসপাতাল/ডায়াগনস্টিক/ক্লিনিক", প্রতিটি কার্ডে "নমুনা" ব্যাজ, ছবিগুলো আঁকা (public/samples/hospital-*.svg)।
 * খরচ ও রিভিউও নমুনা। ডাটাবেসে একটিও প্রকাশিত হাসপাতাল এলে এগুলো আর দেখায় না, নমুনা প্রোফাইলও 404।
 */
export type SampleHospital = HospitalCardData & { area_bn: string; address_bn: string };

const base = { verified: true, doctors: 0, rating: null, reviews: 0 } as const;
const H = (
  id: number, type: HospitalType, photo: number, district: string, area: string, area_bn: string, beds: number | null, emergency: boolean, services: string[],
): SampleHospital => ({
  ...base, id, type, photo: `/samples/hospital-${photo}.svg`,
  name: type === "hospital" ? "Sample Hospital" : type === "diagnostic" ? "Sample Diagnostic Centre" : "Sample Clinic",
  name_bn: type === "hospital" ? "নমুনা হাসপাতাল" : type === "diagnostic" ? "নমুনা ডায়াগনস্টিক সেন্টার" : "নমুনা ক্লিনিক",
  district, area, area_bn, address: `Road 1, ${area}`, address_bn: `রোড ১, ${area_bn}`, beds, emergency_24h: emergency, services,
});

export const sampleHospitals: SampleHospital[] = [
  H(-1, "hospital", 1, "Dhaka", "Dhanmondi", "ধানমন্ডি", 250, true, ["emergency", "icu", "ccu", "ot", "maternity", "lab", "xray", "ultrasound", "ct", "mri", "ecg", "pharmacy", "ambulance", "cabin"]),
  H(-2, "diagnostic", 2, "Dhaka", "Mirpur", "মিরপুর", null, false, ["lab", "xray", "ultrasound", "ct", "ecg"]),
  H(-3, "hospital", 3, "Rangpur", "Jahaj Company Mor", "জাহাজ কোম্পানি মোড়", 120, true, ["emergency", "icu", "nicu", "ot", "maternity", "lab", "xray", "ultrasound", "ambulance", "cabin"]),
  H(-4, "clinic", 3, "Sylhet", "Zindabazar", "জিন্দাবাজার", 30, false, ["maternity", "lab", "ultrasound", "pharmacy", "cabin"]),
  H(-5, "hospital", 1, "Chattogram", "GEC Circle", "জিইসি মোড়", 300, true, ["emergency", "icu", "ccu", "nicu", "ot", "dialysis", "lab", "xray", "ultrasound", "ct", "mri", "ecg", "blood_bank", "cabin", "physio"]),
  H(-6, "diagnostic", 2, "Rajshahi", "Laxmipur", "লক্ষ্মীপুর", null, false, ["lab", "xray", "ultrasound", "ecg"]),
];

/* নমুনা খরচ (স্পষ্ট "নমুনা") — আসল দাম নয় */
export const samplePrices: Price[] = [
  { item: "CBC (complete blood count)", item_bn: "সিবিসি (রক্তের সাধারণ পরীক্ষা)", price: 400, note: null },
  { item: "Blood sugar (fasting)", item_bn: "রক্তে সুগার (খালি পেটে)", price: 150, note: null },
  { item: "Urine routine test", item_bn: "প্রস্রাবের সাধারণ পরীক্ষা", price: 250, note: null },
  { item: "Chest X-ray", item_bn: "বুকের এক্স-রে", price: 600, note: null },
  { item: "Ultrasound (whole abdomen)", item_bn: "আলট্রাসনোগ্রাম (পুরো পেট)", price: 1500, note: null },
  { item: "ECG", item_bn: "ইসিজি", price: 400, note: null },
  { item: "General ward bed (per day)", item_bn: "সাধারণ ওয়ার্ডের বেড (প্রতিদিন)", price: 1200, note: null },
];

export const sampleHospitalProfile = {
  hours: { en: "Outdoor: Sat–Thu, 9 am – 9 pm · Emergency: 24 hours", bn: "আউটডোর: শনি–বৃহস্পতি, সকাল ৯টা – রাত ৯টা · জরুরি: ২৪ ঘণ্টা" },
  hoursDiag: { en: "Every day, 8 am – 10 pm", bn: "প্রতিদিন, সকাল ৮টা – রাত ১০টা" },
  about: {
    en: "This is a sample profile. It shows how a real hospital’s page will look — services, approximate costs, doctors and patient reviews.",
    bn: "এটা একটা নমুনা প্রোফাইল। আসল হাসপাতালের পাতা কেমন হবে — কী কী সেবা আছে, আনুমানিক খরচ, কোন ডাক্তার বসেন আর রোগীদের রিভিউ — তা বোঝানোর জন্য।",
  },
};

const SAMPLE_REVIEWS = [
  { rating: 5, en: "Clean and well organised. The Dukhee team arranged my mother’s admission, so we did not have to run around.", bn: "পরিষ্কার-পরিচ্ছন্ন, সব গোছানো। দূঃখি টিম মায়ের ভর্তির ব্যবস্থা করে দিয়েছে, তাই দৌড়াদৌড়ি করতে হয়নি।" },
  { rating: 4, en: "Test reports came on time. The waiting area was a bit crowded.", bn: "টেস্টের রিপোর্ট সময়মতো পেয়েছি। অপেক্ষার জায়গায় একটু ভিড় ছিল।" },
  { rating: 5, en: "The staff explained the bill clearly. No hidden charges.", bn: "স্টাফরা বিল পরিষ্কার করে বুঝিয়ে দিয়েছেন। লুকানো কোনো খরচ ছিল না।" },
];
export function sampleHospitalReviews(lang: "en" | "bn") {
  return SAMPLE_REVIEWS.map((r, i) => ({
    id: -(i + 1), rating: r.rating, comment: r[lang], author: lang === "bn" ? "নমুনা রোগী" : "Sample patient", visited: i === 0,
    created_at: new Date(Date.UTC(2026, 10, 24 - i * 8)).toISOString(),
  }));
}
for (const h of sampleHospitals) { h.doctors = h.type === "diagnostic" ? 0 : 3; h.reviews = SAMPLE_REVIEWS.length; h.rating = SAMPLE_REVIEWS.reduce((a, r) => a + r.rating, 0) / SAMPLE_REVIEWS.length; }

export const sampleHospitalBySlug = (slug: string) => {
  const m = /^sample-(\d{1,2})$/.exec(slug);
  return m ? sampleHospitals.find((h) => h.id === -Number(m[1])) ?? null : null;
};

export function sampleHospitalFull(h: SampleHospital, lang: "en" | "bn"): HospitalFull {
  return {
    ...h,
    area: lang === "bn" ? h.area_bn : h.area,
    address: lang === "bn" ? h.address_bn : h.address,
    about: sampleHospitalProfile.about.en, about_bn: sampleHospitalProfile.about.bn,
    open_hours: (h.type === "diagnostic" ? sampleHospitalProfile.hoursDiag : sampleHospitalProfile.hours)[lang],
    prices: samplePrices.filter((p) => h.type !== "diagnostic" || !p.item.includes("bed")),
  };
}

/* নমুনাতেও আসল সার্চের মতো ছাঁকা: ধরন, জরুরি, সেবা/নাম, এলাকা (না পেলে সারা দেশ) */
export function filterSampleHospitals(opts: { q: string; type: string; emergency: boolean; district: string | null; sort: string }) {
  const q = opts.q.trim().toLowerCase();
  const sv = q ? matchServices(q, 5).map((m) => m.s.key) : [];
  const sp = q ? matchSpecialties(q).length > 0 : false; // রোগের কথা → যেখানে (নমুনা) ডাক্তার বসেন
  let list = sampleHospitals.filter((h) =>
    (!opts.type || h.type === opts.type) &&
    (!opts.emergency || h.emergency_24h) &&
    (!q || sv.some((k) => h.services.includes(k)) || (sp && h.doctors > 0) || [h.name, h.name_bn ?? "", h.area ?? "", h.area_bn].some((x) => x.toLowerCase().includes(q)) ||
      samplePrices.some((p) => p.item.toLowerCase().includes(q) || (p.item_bn ?? "").includes(q))),
  );
  let widened = false;
  if (opts.district) {
    const local = list.filter((h) => h.district === opts.district);
    if (local.length) list = local; else widened = list.length > 0;
  }
  if (sv[0]) list = [...list].sort((a, b) => Number(b.services.includes(sv[0])) - Number(a.services.includes(sv[0])));
  return { list, widened };
}
