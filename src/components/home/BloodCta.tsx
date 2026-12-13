import { Droplet, ShieldCheck } from "lucide-react";
import Button from "../Button";

export default function BloodCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="relative overflow-hidden rounded-card bg-emergency-soft p-6 sm:p-10">
        <Droplet aria-hidden className="absolute -right-6 -top-6 h-40 w-40 text-emergency/10" strokeWidth={1} />
        <div className="relative max-w-xl">
          <span className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-emergency text-surface">
            <Droplet className="h-6 w-6" aria-hidden />
          </span>
          <h2 className="text-2xl font-bold text-text sm:text-3xl">রক্ত দিন, জীবন বাঁচান</h2>
          <p className="mt-2 text-muted">রক্তদাতা হিসেবে নাম লেখান। দরকারে মানুষ আপনাকে খুঁজে পাবে।</p>
          <p className="mt-3 flex items-center gap-2 text-sm font-medium text-text">
            <ShieldCheck className="h-4 w-4 text-green" aria-hidden /> আপনার অনুমতি ছাড়া ফোন নম্বর দেখানো হবে না
          </p>
          <Button href="/blood" variant="emergency" size="lg" className="mt-6" icon={<Droplet />}>রক্তদাতা হোন</Button>
        </div>
      </div>
    </section>
  );
}
