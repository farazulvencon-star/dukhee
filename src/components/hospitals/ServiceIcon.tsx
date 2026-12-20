import { Activity, Ambulance, Baby, BedDouble, Droplet, Droplets, FlaskConical, HeartPulse, Magnet, Pill, ScanLine, ScanSearch, Scissors, Siren, Accessibility, Waves, BriefcaseMedical, MonitorDot, type LucideIcon } from "lucide-react";

// প্রতিটি সেবার আইকন (lucide) — key = src/lib/hospitals.ts-এর SERVICES
const ICONS: Record<string, LucideIcon> = {
  emergency: Siren, icu: MonitorDot, ccu: HeartPulse, nicu: Baby, ot: Scissors, maternity: Baby, dialysis: Droplets,
  lab: FlaskConical, xray: ScanLine, ultrasound: Waves, ct: ScanSearch, mri: Magnet, ecg: Activity, pharmacy: Pill,
  ambulance: Ambulance, blood_bank: Droplet, cabin: BedDouble, physio: Accessibility,
};

export default function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? BriefcaseMedical;
  return <Icon className={className} aria-hidden />;
}
