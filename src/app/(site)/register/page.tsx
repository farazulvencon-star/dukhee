import type { Metadata } from "next";
import { UserPlus } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Sign up" };

export default function Page() {
  return <ComingSoon title="Sign up" text="Registration will open soon." icon={<UserPlus />} />;
}
