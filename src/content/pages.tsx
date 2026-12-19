import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Ambulance, BookOpen, Droplet, HandHeart, HeartHandshake, Hospital, IdCard, LogIn, Phone, Route, Stethoscope, UserPlus, UserRound } from "lucide-react";
import ComingSoon from "@/components/ComingSoon";
import Button from "@/components/Button";
import { EMERGENCY_TEL } from "@/lib/nav";
import { lp, type Lang } from "@/lib/i18n";

// The "coming soon" pages, written in both languages. Each route file is one line:
//   const p = soonPage("doctors", "en"); export const metadata = p.metadata; export default p.Page;
type Copy = { title: string; heading?: string; text: string };
type Def = { path: string; icon: ReactNode; en: Copy; bn: Copy; extra?: (lang: Lang) => ReactNode };

const call999 = (lang: Lang) => (
  <Button href={EMERGENCY_TEL} variant="emergency" size="lg" full icon={<Phone />}>
    {lang === "bn" ? "৯৯৯-এ কল করুন" : "Call 999"}
  </Button>
);

const defs = {
  doctors: {
    path: "/doctors", icon: <Stethoscope />,
    en: { title: "Find a Doctor", text: "We are adding verified doctors. Doctor search is coming soon." },
    bn: { title: "ডাক্তার খুঁজুন", text: "আমরা যাচাই করা (BMDC নিবন্ধিত) ডাক্তারদের যুক্ত করছি। খুব শিগগির বিভাগ, রোগের লক্ষণ বা জেলা দিয়ে ডাক্তার খুঁজে সিরিয়াল দিতে পারবেন।" },
  },
  hospitals: {
    path: "/hospitals", icon: <Hospital />,
    en: { title: "Hospitals & Labs", text: "Hospital and diagnostic centre listings are coming soon." },
    bn: { title: "হাসপাতাল ও ল্যাব", text: "আপনার কাছের হাসপাতাল, ক্লিনিক আর ডায়াগনস্টিক সেন্টারের তালিকা, তাদের সেবা ও টেস্টের খরচ শীঘ্রই এখানে দেখতে পাবেন।" },
  },
  blood: {
    path: "/blood", icon: <Droplet className="text-emergency" />,
    en: { title: "Blood Donors", heading: "Blood Donor Network", text: "Searching donors by blood group and area, and donor registration, are coming soon. No one's phone number is ever shown without consent." },
    bn: { title: "রক্তদাতা", heading: "রক্তদাতা নেটওয়ার্ক", text: "রক্তের গ্রুপ আর এলাকা দিয়ে রক্তদাতা খোঁজা এবং রক্তদাতা হিসেবে নাম লেখানো শীঘ্রই চালু হবে। অনুমতি ছাড়া কারো ফোন নম্বর কখনো দেখানো হয় না।" },
  },
  nurses: {
    path: "/nurses", icon: <HeartHandshake />,
    en: { title: "Nurses & Home Care", text: "Verified nurses and home care services are coming soon." },
    bn: { title: "নার্স ও হোম কেয়ার", text: "বাসায় এসে সেবা দেবেন এমন যাচাই করা নার্স আর হোম কেয়ার সেবা শীঘ্রই আসছে।" },
  },
  ambulance: {
    path: "/ambulance", icon: <Ambulance className="text-emergency" />, extra: call999,
    en: { title: "Ambulance", text: "Dukhee's low-cost ambulance service is coming soon. In an emergency, call the national emergency service now." },
    bn: { title: "অ্যাম্বুলেন্স", text: "দূঃখির কম খরচের অ্যাম্বুলেন্স সেবা শীঘ্রই আসছে। জরুরি অবস্থায় দেরি না করে এখনই জাতীয় জরুরি সেবা ৯৯৯-এ ফোন করুন।" },
  },
  "health-card": {
    path: "/health-card", icon: <IdCard />,
    en: { title: "Dukhee Health Card", text: "Discounts and free services for underserved people. Applications open soon." },
    bn: { title: "দূঃখি হেলথ কার্ড", text: "অসহায় ও সুবিধাবঞ্চিত মানুষের জন্য চিকিৎসায় ছাড় আর বিনামূল্যে সেবা। আবেদন শীঘ্রই শুরু হবে।" },
  },
  "health-tips": {
    path: "/health-tips", icon: <BookOpen />,
    en: { title: "Health Tips", text: "Reliable health information and advice is coming soon." },
    bn: { title: "স্বাস্থ্য পরামর্শ", text: "নির্ভরযোগ্য স্বাস্থ্য তথ্য আর সহজ ভাষায় ভালো থাকার পরামর্শ শীঘ্রই আসছে।" },
  },
  "hospital-companion": {
    path: "/hospital-companion", icon: <Route />,
    en: { title: "Hospital Companion", text: "Our companion goes with elderly and village patients to the hospital — tickets, tests, reports and the doctor. Online booking is coming soon." },
    bn: { title: "হাসপাতাল সঙ্গী", text: "বয়স্ক আর গ্রামের রোগীর সাথে আমাদের সঙ্গী সারাদিন হাসপাতালে থাকেন — টিকিট, টেস্ট, রিপোর্ট তোলা থেকে ডাক্তার দেখানো পর্যন্ত। অনলাইনে বুকিং শীঘ্রই চালু হবে।" },
  },
  join: {
    path: "/join", icon: <HandHeart />,
    en: { title: "Become a Provider", text: "Doctors, hospitals, nurses and ambulance providers will be able to join soon." },
    bn: { title: "সেবাদাতা হিসেবে যোগ দিন", text: "ডাক্তার, হাসপাতাল, ক্লিনিক, নার্স আর অ্যাম্বুলেন্স সেবাদাতারা শীঘ্রই দূঃখিতে যোগ দিতে পারবেন।" },
  },
  login: {
    path: "/login", icon: <LogIn />,
    en: { title: "Login", text: "Login and registration will open soon." },
    bn: { title: "লগ ইন", text: "লগ ইন আর রেজিস্ট্রেশন শীঘ্রই চালু হবে।" },
  },
  register: {
    path: "/register", icon: <UserPlus />,
    en: { title: "Sign up", text: "Registration will open soon." },
    bn: { title: "সাইন আপ", text: "রেজিস্ট্রেশন শীঘ্রই চালু হবে।" },
  },
  account: {
    path: "/account", icon: <UserRound />,
    en: { title: "My Account", text: "Your account will be available once login opens." },
    bn: { title: "আমার অ্যাকাউন্ট", text: "লগ ইন চালু হলে এখানে আপনার অ্যাকাউন্ট দেখতে পাবেন।" },
  },
} satisfies Record<string, Def>;

export type SoonKey = keyof typeof defs;

// hreflang links between the two languages of one page
export const alternates = (path: string, lang: Lang): Metadata["alternates"] => ({
  canonical: lp(lang, path),
  languages: { en: path, bn: lp("bn", path), "x-default": path },
});

export function soonPage(key: SoonKey, lang: Lang) {
  const d: Def = defs[key];
  const c = d[lang];
  const metadata: Metadata = { title: c.title, description: c.text, alternates: alternates(d.path, lang) };
  function Page() {
    return <ComingSoon lang={lang} title={c.heading ?? c.title} text={c.text} icon={d.icon} extra={d.extra?.(lang)} />;
  }
  return { metadata, Page };
}
