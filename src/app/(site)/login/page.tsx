import type { Metadata } from "next";
import { LogIn } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Login" };

export default function Page() {
  return <ComingSoon title="Login" text="Login and registration will open soon." icon={<LogIn />} />;
}
