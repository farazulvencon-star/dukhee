import type { Metadata } from "next";
import { IdCard } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Dukhee Health Card" };

export default function Page() {
  return <ComingSoon title="Dukhee Health Card" text="Discounts and free services for underserved people. Applications open soon." icon={<IdCard />} />;
}
