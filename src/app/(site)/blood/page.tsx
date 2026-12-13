import type { Metadata } from "next";
import { Droplet } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "রক্তদাতা" };

export default function Page() {
  return (
    <ComingSoon
      title="রক্তদাতা নেটওয়ার্ক"
      text="রক্তের গ্রুপ ও এলাকা দিয়ে রক্তদাতা খোঁজা এবং নিবন্ধন শীঘ্রই চালু হবে। অনুমতি ছাড়া কারো ফোন নম্বর দেখানো হবে না।"
      icon={<Droplet className="text-emergency" />}
    />
  );
}
