import type { Metadata } from "next";
import { Hospital } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "হাসপাতাল ও ডায়াগনস্টিক" };

export default function Page() {
  return <ComingSoon title="হাসপাতাল ও ডায়াগনস্টিক" text="হাসপাতাল ও ডায়াগনস্টিকের তথ্য শীঘ্রই আসছে।" icon={<Hospital />} />;
}
