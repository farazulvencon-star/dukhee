import { ChevronDown, Phone } from "lucide-react";
import SectionTitle from "../SectionTitle";
import Button from "../Button";
import { EMERGENCY_TEL } from "@/lib/nav";

const faqs = [
  { q: "What is Dukhee?", a: "A healthcare platform for Bangladesh — verified doctors and hospitals, reviews, appointments, blood donors and a health card, all in one place." },
  { q: "How are reviews checked?", a: "Every review is checked by our team and published only after approval." },
  { q: "Are doctors verified?", a: "Yes. A doctor is marked verified only after their BMDC registration and details are checked." },
  { q: "Who can get the Health Card?", a: "Mainly underserved people. We will share how to apply soon." },
  { q: "Can anyone see a blood donor's phone number?", a: "No. A donor's number is never shown unless they give permission." },
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-40 border-t border-border bg-surface py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div>
          <SectionTitle align="left" eyebrow="FAQ" title="Questions & answers" subtitle="Can't find what you need? Contact options are coming soon." />
          <div className="rounded-[18px] bg-emergency-soft p-5">
            <p className="font-bold">In an emergency?</p>
            <p className="mt-1 text-muted">Call the national emergency service.</p>
            <Button href={EMERGENCY_TEL} variant="emergency" className="mt-4" icon={<Phone />}>Call 999</Button>
          </div>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-background text-primary-ink transition-transform group-open:rotate-180">
                  <ChevronDown className="h-5 w-5" aria-hidden />
                </span>
              </summary>
              <p className="pb-5 pr-12 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
