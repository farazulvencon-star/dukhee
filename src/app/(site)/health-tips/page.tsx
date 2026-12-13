import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Health Tips" };

export default function Page() {
  return <ComingSoon title="Health Tips" text="Reliable health information and advice is coming soon." icon={<BookOpen />} />;
}
