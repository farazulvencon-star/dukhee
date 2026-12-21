// রক্তের গ্রুপ ও নিয়ম — ডাটাবেস ছাড়া, তাই ব্রাউজারেও চলে
export const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
export type BloodGroup = (typeof bloodGroups)[number];
export const isBloodGroup = (v: unknown): v is BloodGroup => typeof v === "string" && (bloodGroups as readonly string[]).includes(v);

/** শেষ রক্তদানের পর কত দিন অপেক্ষা (ইউজারের নিয়ম: ৩ মাস) */
export const GAP_DAYS = 90;
const DAY = 86_400_000;

/** আজ থেকে কত দিন পরে আবার দিতে পারবেন (০ = এখনই পারবেন) */
export function daysUntilEligible(lastDonated: string | null, today = new Date()): number {
  if (!lastDonated) return 0;
  const next = new Date(`${lastDonated.slice(0, 10)}T00:00:00Z`).getTime() + GAP_DAYS * DAY;
  const now = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  return Math.max(0, Math.ceil((next - now) / DAY));
}

/** এই গ্রুপের রোগীকে কোন কোন গ্রুপের রক্তদাতা রক্ত দিতে পারেন (লোহিত কণিকা) */
export const canReceiveFrom: Record<BloodGroup, BloodGroup[]> = {
  "A+": ["A+", "A-", "O+", "O-"],
  "A-": ["A-", "O-"],
  "B+": ["B+", "B-", "O+", "O-"],
  "B-": ["B-", "O-"],
  "AB+": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
  "AB-": ["A-", "B-", "AB-", "O-"],
  "O+": ["O+", "O-"],
  "O-": ["O-"],
};
