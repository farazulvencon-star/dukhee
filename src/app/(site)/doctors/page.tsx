import type { Metadata } from "next";
import { Stethoscope } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Find a Doctor" };

export default function Page() {
  return <ComingSoon title="Find a Doctor" text="We are adding verified doctors. Doctor search is coming soon." icon={<Stethoscope />} />;
}
