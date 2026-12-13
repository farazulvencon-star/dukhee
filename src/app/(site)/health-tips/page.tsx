import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "স্বাস্থ্য তথ্য" };

export default function Page() {
  return <ComingSoon title="স্বাস্থ্য তথ্য" text="নির্ভরযোগ্য স্বাস্থ্য তথ্য ও পরামর্শ শীঘ্রই আসছে।" icon={<BookOpen />} />;
}
