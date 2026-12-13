import {
  Stethoscope, Hospital, Star, CalendarCheck, IdCard, Droplet,
  HeartHandshake, Ambulance, Video, Pill, Tent, type LucideIcon,
} from "lucide-react";

type Service = { icon: LucideIcon; title: string; text: string; color: string };

const services: Service[] = [
  { icon: Stethoscope, title: "ডাক্তার প্রোফাইল", text: "বিশেষজ্ঞতা, ডিগ্রি, BMDC নম্বর, ফি ও চেম্বারের সময়", color: "bg-brand" },
  { icon: Hospital, title: "হাসপাতাল ও ডায়াগনস্টিক", text: "সেবা, দাম, সনদ ও রিভিউ এক জায়গায়", color: "bg-leaf" },
  { icon: Star, title: "যাচাইকৃত রিভিউ", text: "অ্যাডমিনের অনুমোদনের পরেই রিভিউ প্রকাশ", color: "bg-amber" },
  { icon: CalendarCheck, title: "অ্যাপয়েন্টমেন্ট ও সিরিয়াল", text: "ঘরে বসে সিরিয়াল নিন", color: "bg-brand" },
  { icon: IdCard, title: "হেলথ কার্ড", text: "সুবিধাবঞ্চিতদের জন্য ছাড় ও বিনামূল্যে সেবা", color: "bg-leaf" },
  { icon: Droplet, title: "রক্তদাতা নেটওয়ার্ক", text: "রক্তের গ্রুপ ও এলাকা দিয়ে খুঁজুন", color: "bg-alert" },
  { icon: HeartHandshake, title: "নার্স ও স্বাস্থ্যকর্মী", text: "যাচাইকৃত প্রোফাইল, চাকরি ও হোম কেয়ার", color: "bg-brand" },
  { icon: Ambulance, title: "কম খরচে অ্যাম্বুলেন্স", text: "প্রয়োজনের সময় দ্রুত ও সাশ্রয়ী", color: "bg-alert" },
  { icon: Video, title: "অনলাইন পরামর্শ", text: "২৪/৭ বিশেষজ্ঞের সাথে কথা বলুন", color: "bg-leaf" },
  { icon: Pill, title: "সাশ্রয়ী ওষুধ", text: "ন্যায্য দামে প্রয়োজনীয় ওষুধ", color: "bg-amber" },
  { icon: Tent, title: "ফ্রি মেডিকেল ক্যাম্প", text: "আপনার এলাকার বিনামূল্যে ক্যাম্পের খবর", color: "bg-brand" },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-brand sm:text-4xl">আমাদের সেবাসমূহ</h2>
        <p className="mt-2 text-ink/70">সেবাগুলো ধাপে ধাপে চালু হচ্ছে</p>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {services.map(({ icon: Icon, title, text, color }) => (
          <li key={title} className="group rounded-2xl border border-black/5 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5">
            <span className={`mb-3 grid h-11 w-11 place-items-center rounded-xl text-white ${color}`}>
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="text-lg font-semibold leading-snug text-ink">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink/65">{text}</p>
            <span className="mt-3 inline-block rounded-full bg-mist px-2.5 py-0.5 text-xs font-medium text-brand">শীঘ্রই আসছে</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
