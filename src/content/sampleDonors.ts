import type { Donor } from "@/lib/donors";
import { daysUntilEligible, type BloodGroup } from "@/lib/blood";

/*
 * নমুনা রক্তদাতা — শুধু দেখানোর জন্য যে তালিকা কেমন হবে। আসল মানুষ নন: নাম "নমুনা রক্তদাতা",
 * প্রতিটি কার্ডে "নমুনা" ব্যাজ, এঁদের জন্য অনুরোধ করা যায় না। একজনও আসল রক্তদাতা নাম লেখালে এগুলো আর দেখায় না।
 */
const ago = (days: number | null) => {
  if (days == null) return null;
  const d = new Date(Date.now() - days * 86_400_000);
  return d.toISOString().slice(0, 10);
};
const S = (id: number, blood_group: BloodGroup, district: string, area: string, area_bn: string, gender: "male" | "female", daysAgo: number | null) => ({
  id, name: "Sample donor", name_bn: "নমুনা রক্তদাতা", blood_group, district, area, area_bn, gender, last_donated: ago(daysAgo), verified: false,
});

export type SampleDonor = Donor & { name_bn: string; area_bn: string };

export const sampleDonors = (): SampleDonor[] => [
  S(-1, "B+", "Dhaka", "Mirpur", "মিরপুর", "male", 140),
  S(-2, "O+", "Dhaka", "Uttara", "উত্তরা", "female", null),
  S(-3, "A+", "Chattogram", "Agrabad", "আগ্রাবাদ", "male", 30),
  S(-4, "O-", "Rangpur", "Lalbag", "লালবাগ", "male", 200),
  S(-5, "AB+", "Sylhet", "Zindabazar", "জিন্দাবাজার", "female", 60),
  S(-6, "B-", "Rajshahi", "Shaheb Bazar", "সাহেব বাজার", "male", 95),
  S(-7, "A-", "Khulna", "Sonadanga", "সোনাডাঙ্গা", "female", null),
  S(-8, "O+", "Cumilla", "Kandirpar", "কান্দিরপাড়", "male", 10),
  S(-9, "AB-", "Dhaka", "Dhanmondi", "ধানমন্ডি", "male", 300),
];

export function filterSampleDonors(opts: { group: string; district: string | null; availableOnly: boolean }) {
  let list = sampleDonors().filter((d) => (!opts.group || d.blood_group === opts.group) && (!opts.availableOnly || daysUntilEligible(d.last_donated) === 0));
  let widened = false;
  if (opts.district) {
    const local = list.filter((d) => d.district === opts.district);
    if (local.length) list = local; else widened = list.length > 0;
  }
  list.sort((a, b) => Number(daysUntilEligible(a.last_donated) > 0) - Number(daysUntilEligible(b.last_donated) > 0));
  const all = sampleDonors();
  return { list, widened, total: all.length, available: all.filter((d) => daysUntilEligible(d.last_donated) === 0).length };
}
