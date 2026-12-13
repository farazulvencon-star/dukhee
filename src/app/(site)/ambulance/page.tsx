import type { Metadata } from "next";
import { Ambulance, Phone } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";
import Button from "@/components/Button";
import { EMERGENCY_TEL } from "@/lib/nav";

export const metadata: Metadata = { title: "অ্যাম্বুলেন্স" };

export default function Page() {
  return (
    <ComingSoon
      title="অ্যাম্বুলেন্স"
      text="দূঃখির কম খরচের অ্যাম্বুলেন্স সেবা শীঘ্রই আসছে। এখন জরুরি প্রয়োজনে জাতীয় জরুরি সেবায় কল করুন।"
      icon={<Ambulance className="text-emergency" />}
      extra={<Button href={EMERGENCY_TEL} variant="emergency" size="lg" full icon={<Phone />}>৯৯৯-এ কল করুন</Button>}
    />
  );
}
