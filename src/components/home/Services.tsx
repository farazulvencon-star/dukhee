import {
  Stethoscope, Hospital, Star, CalendarCheck, IdCard, Droplet,
  HeartHandshake, Ambulance, Video, Pill, Tent,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import ServiceCard from "../ServiceCard";
import SectionTitle from "../SectionTitle";

// সব সেবা এখনো তৈরি হচ্ছে — তাই comingSoon; চালু হলে href দিয়ে comingSoon সরাও
// featured = বড় কার্ড (বেন্টো লেআউট)
type S = { icon: LucideIcon; title: string; text: string; tone: "primary" | "green" | "emergency" | "rating"; featured?: boolean; points?: string[]; span?: string };

const services: S[] = [
  { icon: Stethoscope, title: "ডাক্তার", text: "সঠিক ডাক্তার খুঁজে নিন, এক নজরে সব তথ্য", tone: "primary", featured: true, points: ["BMDC নম্বর যাচাই", "ফি ও চেম্বারের সময়", "যাচাইকৃত রিভিউ ও রেটিং"], span: "col-span-2 sm:row-span-2" },
  { icon: Hospital, title: "হাসপাতাল ও ডায়াগনস্টিক", text: "সেবা, দাম ও সনদ", tone: "primary", span: "col-span-2 sm:col-span-1 lg:col-span-2" },
  { icon: Star, title: "যাচাইকৃত রিভিউ", text: "অনুমোদনের পরেই প্রকাশ", tone: "rating" },
  { icon: CalendarCheck, title: "সিরিয়াল বুকিং", text: "ঘরে বসে সিরিয়াল", tone: "green" },
  { icon: IdCard, title: "হেলথ কার্ড", text: "ছাড় ও বিনামূল্যে সেবা", tone: "green", span: "col-span-2 sm:col-span-1 lg:col-span-2" },
  { icon: Droplet, title: "রক্তদাতা", text: "গ্রুপ ও এলাকা দিয়ে খুঁজুন", tone: "emergency" },
  { icon: Ambulance, title: "অ্যাম্বুলেন্স", text: "কম খরচে, দ্রুত", tone: "emergency" },
  { icon: HeartHandshake, title: "নার্স ও হোম কেয়ার", text: "যাচাইকৃত স্বাস্থ্যকর্মী", tone: "primary" },
  { icon: Video, title: "অনলাইন পরামর্শ", text: "বিশেষজ্ঞের সাথে কথা", tone: "primary" },
  { icon: Pill, title: "সাশ্রয়ী ওষুধ", text: "ন্যায্য দামে ওষুধ", tone: "green" },
  { icon: Tent, title: "ফ্রি মেডিকেল ক্যাম্প", text: "আপনার এলাকার ক্যাম্প", tone: "primary", span: "sm:col-span-2 lg:col-span-1" },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-8 pt-16">
      <SectionTitle eyebrow="এক প্ল্যাটফর্মে" title="আমাদের সেবা" subtitle="সেবাগুলো ধাপে ধাপে চালু হচ্ছে" />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {services.map(({ span, ...s }) => (
          <li key={s.title} className={span}>
            <ServiceCard {...s} comingSoon />
          </li>
        ))}
      </ul>
    </section>
  );
}
