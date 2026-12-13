import type { Metadata } from "next";
import { Stethoscope } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "ডাক্তার খুঁজুন" };

export default function Page() {
  return <ComingSoon title="ডাক্তার খুঁজুন" text="যাচাইকৃত ডাক্তারদের তথ্য যুক্ত হচ্ছে। শীঘ্রই আসছে।" icon={<Stethoscope />} />;
}
