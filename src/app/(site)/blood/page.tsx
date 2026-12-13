import type { Metadata } from "next";
import { Droplet } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Blood Donors" };

export default function Page() {
  return (
    <ComingSoon
      title="Blood Donor Network"
      text="Searching donors by blood group and area, and donor registration, are coming soon. No one's phone number is ever shown without consent."
      icon={<Droplet className="text-emergency" />}
    />
  );
}
