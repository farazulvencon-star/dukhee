import type { Metadata } from "next";
import { UserRound } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "আমার অ্যাকাউন্ট" };

export default function Page() {
  return <ComingSoon title="আমার অ্যাকাউন্ট" text="অ্যাকাউন্ট সুবিধা লগইন চালু হলে পাওয়া যাবে।" icon={<UserRound />} />;
}
