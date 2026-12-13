import type { Metadata } from "next";
import { IdCard } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "দূঃখি হেলথ কার্ড" };

export default function Page() {
  return <ComingSoon title="দূঃখি হেলথ কার্ড" text="সুবিধাবঞ্চিত মানুষের জন্য ছাড় ও বিনামূল্যে সেবার কার্ড। আবেদন শীঘ্রই চালু হবে।" icon={<IdCard />} />;
}
