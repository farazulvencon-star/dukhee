import type { Metadata } from "next";
import { Ambulance, Phone } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";
import Button from "@/components/Button";
import { EMERGENCY_TEL } from "@/lib/nav";

export const metadata: Metadata = { title: "Ambulance" };

export default function Page() {
  return (
    <ComingSoon
      title="Ambulance"
      text="Dukhee's low-cost ambulance service is coming soon. In an emergency, call the national emergency service now."
      icon={<Ambulance className="text-emergency" />}
      extra={<Button href={EMERGENCY_TEL} variant="emergency" size="lg" full icon={<Phone />}>Call 999</Button>}
    />
  );
}
