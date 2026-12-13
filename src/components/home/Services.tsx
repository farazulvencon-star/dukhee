import {
  Stethoscope, Hospital, Star, CalendarCheck, IdCard, Droplet,
  HeartHandshake, Ambulance, Video, Pill, Tent,
} from "lucide-react";
import ServiceCard from "../ServiceCard";
import SectionTitle from "../SectionTitle";

// সব সেবা এখনো তৈরি হচ্ছে — তাই comingSoon; চালু হলে href দিয়ে comingSoon সরাও
const services = [
  { icon: Stethoscope, title: "ডাক্তার", text: "বিশেষজ্ঞতা, BMDC নম্বর, ফি ও চেম্বার", tone: "primary" },
  { icon: Hospital, title: "হাসপাতাল ও ডায়াগনস্টিক", text: "সেবা, দাম ও সনদ", tone: "primary" },
  { icon: Star, title: "যাচাইকৃত রিভিউ", text: "অনুমোদনের পরেই প্রকাশ", tone: "rating" },
  { icon: CalendarCheck, title: "সিরিয়াল বুকিং", text: "ঘরে বসে সিরিয়াল নিন", tone: "green" },
  { icon: IdCard, title: "হেলথ কার্ড", text: "ছাড় ও বিনামূল্যে সেবা", tone: "green" },
  { icon: Droplet, title: "রক্তদাতা", text: "গ্রুপ ও এলাকা দিয়ে খুঁজুন", tone: "emergency" },
  { icon: HeartHandshake, title: "নার্স ও হোম কেয়ার", text: "যাচাইকৃত স্বাস্থ্যকর্মী", tone: "primary" },
  { icon: Ambulance, title: "অ্যাম্বুলেন্স", text: "কম খরচে, দ্রুত", tone: "emergency" },
  { icon: Video, title: "অনলাইন পরামর্শ", text: "বিশেষজ্ঞের সাথে কথা বলুন", tone: "primary" },
  { icon: Pill, title: "সাশ্রয়ী ওষুধ", text: "ন্যায্য দামে ওষুধ", tone: "green" },
  { icon: Tent, title: "ফ্রি মেডিকেল ক্যাম্প", text: "আপনার এলাকার ক্যাম্প", tone: "primary" },
] as const;

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-6 pt-16">
      <SectionTitle title="আমাদের সেবা" subtitle="সেবাগুলো ধাপে ধাপে চালু হচ্ছে" />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {services.map((s) => (
          <li key={s.title}><ServiceCard {...s} comingSoon /></li>
        ))}
      </ul>
    </section>
  );
}
