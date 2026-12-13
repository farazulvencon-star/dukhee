import type { Metadata } from "next";
import { HandHeart } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "সেবাদাতা হোন" };

export default function Page() {
  return <ComingSoon title="সেবাদাতা হোন" text="ডাক্তার, হাসপাতাল, নার্স বা অ্যাম্বুলেন্স সেবাদাতা হিসেবে যুক্ত হওয়ার সুযোগ শীঘ্রই আসছে।" icon={<HandHeart />} />;
}
