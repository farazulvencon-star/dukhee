import type { Metadata } from "next";
import { HandHeart } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Become a Provider" };

export default function Page() {
  return <ComingSoon title="Become a Provider" text="Doctors, hospitals, nurses and ambulance providers will be able to join soon." icon={<HandHeart />} />;
}
