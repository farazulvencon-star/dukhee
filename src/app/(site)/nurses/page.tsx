import type { Metadata } from "next";
import { HeartHandshake } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "নার্স ও স্বাস্থ্যকর্মী" };

export default function Page() {
  return <ComingSoon title="নার্স ও স্বাস্থ্যকর্মী" text="যাচাইকৃত নার্স ও হোম কেয়ার সেবা শীঘ্রই আসছে।" icon={<HeartHandshake />} />;
}
