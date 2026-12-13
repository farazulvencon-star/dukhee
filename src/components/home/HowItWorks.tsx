import SectionTitle from "../SectionTitle";

const steps = [
  { title: "খুঁজুন", text: "বিশেষজ্ঞতা ও জেলা দিয়ে ডাক্তার বা হাসপাতাল খুঁজুন" },
  { title: "যাচাই করুন", text: "BMDC নম্বর, ফি ও রিভিউ দেখে নিন" },
  { title: "সিরিয়াল নিন", text: "সময় বেছে নিয়ে ঘরে বসেই সিরিয়াল নিন" },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <SectionTitle eyebrow="সহজ তিন ধাপ" title="কীভাবে কাজ করে" />
      <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
        {steps.map(({ title, text }, i) => (
          <li key={title} className="flex items-start gap-5 rounded-card bg-surface p-5 md:flex-col md:gap-4 md:p-7">
            <span className="font-heading font-wide text-5xl font-bold leading-none text-primary/20 md:text-6xl">
              {(i + 1).toLocaleString("bn-BD")}
            </span>
            <div>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
