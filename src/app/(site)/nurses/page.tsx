import type { Metadata } from "next";
import { HeartHandshake } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Nurses & Home Care" };

export default function Page() {
  return <ComingSoon title="Nurses & Home Care" text="Verified nurses and home care services are coming soon." icon={<HeartHandshake />} />;
}
