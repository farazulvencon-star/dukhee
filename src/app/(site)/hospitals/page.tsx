import type { Metadata } from "next";
import { Hospital } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Hospitals & Labs" };

export default function Page() {
  return <ComingSoon title="Hospitals & Labs" text="Hospital and diagnostic centre listings are coming soon." icon={<Hospital />} />;
}
