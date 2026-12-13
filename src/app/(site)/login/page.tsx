import type { Metadata } from "next";
import { LogIn } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "লগইন" };

export default function Page() {
  return <ComingSoon title="লগইন" text="লগইন ও নিবন্ধন শীঘ্রই চালু হবে।" icon={<LogIn />} />;
}
