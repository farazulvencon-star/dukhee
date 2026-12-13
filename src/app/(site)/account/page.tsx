import type { Metadata } from "next";
import { UserRound } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "My Account" };

export default function Page() {
  return <ComingSoon title="My Account" text="Your account will be available once login opens." icon={<UserRound />} />;
}
