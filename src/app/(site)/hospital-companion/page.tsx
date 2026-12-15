import type { Metadata } from "next";
import { Route } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Hospital Companion" };

export default function Page() {
  return (
    <ComingSoon
      title="Hospital Companion"
      text="Our companion goes with elderly and village patients to the hospital — tickets, tests, reports and the doctor. Online booking is coming soon."
      icon={<Route />}
    />
  );
}
