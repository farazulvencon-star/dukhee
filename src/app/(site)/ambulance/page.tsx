import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { Ambulance, Phone } from "lucide-react";
import AmbulanceForm from "@/components/ambulance/AmbulanceForm";
import { getLang } from "@/lib/lang";
import { EMERGENCY_TEL } from "@/lib/nav";
import { isDistrict, LOCATION_COOKIE } from "@/lib/districts";

/*
 * অ্যাম্বুলেন্স পাতা (২০২৭-০১-০১) — এক কলামের সাধারণ হালকা নকশা (দুই কলাম নয়, ইউজারের সিদ্ধান্ত)। এখনো কোনো অ্যাম্বুলেন্স সেবাদাতার তালিকা নেই (ভুয়া তালিকা নয়):
 * ১) জীবন ঝুঁকিতে → ৯৯৯  ২) টিমকে জানান (ambulance_requests)  ৩) কোন অ্যাম্বুলেন্স কখন  ৪) ফোনে কী বলবেন, আসা পর্যন্ত কী করবেন
 * টাকা নেওয়া/বুকিং নয় — আইনি অনুমতির আগে পেমেন্ট নিষেধ।
 */
const T = {
  en: {
    metaTitle: "Ambulance", metaDesc: "Need an ambulance? Call 999 in a life-threatening emergency, or tell the Dukhee team and we will help find an ambulance near you.",
    title: "Ambulance", sub: "Tell us where the patient is — our team calls you and helps find an ambulance nearby.",
    urgent: "Life in danger? Call 999 (free)",
    formT: "Ask our team for an ambulance",
    waitT: "Until the ambulance comes", wait: ["Keep the patient still — don’t move them much after a fall or accident", "Don’t give food or water to someone who is unconscious", "Keep prescriptions and reports ready"],
    joinT: "Run an ambulance service?", join: "Join Dukhee",
  },
  bn: {
    metaTitle: "অ্যাম্বুলেন্স", metaDesc: "অ্যাম্বুলেন্স লাগবে? জীবন ঝুঁকিতে থাকলে ৯৯৯-এ ফোন করুন, অথবা দূঃখি টিমকে জানান — আমরা কাছের অ্যাম্বুলেন্স খুঁজে দিতে সাহায্য করব।",
    title: "অ্যাম্বুলেন্স", sub: "রোগী কোথায় আছেন জানান — আমাদের টিম ফোন করে কাছের অ্যাম্বুলেন্স খুঁজে দিতে সাহায্য করবে।",
    urgent: "জীবন ঝুঁকিতে? ৯৯৯-এ কল করুন (ফ্রি)",
    formT: "টিমকে অ্যাম্বুলেন্সের কথা জানান",
    waitT: "অ্যাম্বুলেন্স আসা পর্যন্ত", wait: ["রোগীকে স্থির রাখুন — পড়ে গেলে বা দুর্ঘটনায় বেশি নাড়াবেন না", "অজ্ঞান রোগীকে কিছু খাওয়াবেন না, পানিও না", "প্রেসক্রিপশন আর রিপোর্ট হাতের কাছে রাখুন"],
    joinT: "আপনার অ্যাম্বুলেন্স সেবা আছে?", join: "দূঃখিতে যোগ দিন",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.metaTitle, description: t.metaDesc };
}

export default async function AmbulancePage() {
  const lang = await getLang();
  const t = T[lang];
  const saved = (await cookies()).get(LOCATION_COOKIE)?.value ?? "";
  const district = isDistrict(saved) ? saved : null;

  // এক কলাম, মাঝখানে, সাদা ফাঁকা — ইউজারের চাওয়া: সাধারণ, হালকা, সহজ
  return (
    <div className="mx-auto max-w-xl px-4 pb-16 pt-8 text-center sm:pt-14">
      <span aria-hidden className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emergency-soft text-emergency"><Ambulance className="h-7 w-7" /></span>
      <h1 className="mt-4 font-heading text-2xl font-medium tracking-tight sm:text-3xl">{t.title}</h1>
      <p className="mx-auto mt-2 max-w-md text-muted">{t.sub}</p>

      <a href={EMERGENCY_TEL} className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-emergency/40 px-6 font-medium text-emergency transition hover:bg-emergency-soft">
        <Phone className="h-5 w-5" aria-hidden /> {t.urgent}
      </a>

      <section id="request" className="mt-10 scroll-mt-40 rounded-card border border-border bg-surface p-5 text-left sm:p-7">
        <h2 className="text-center font-heading text-lg font-medium">{t.formT}</h2>
        <div className="mt-5"><AmbulanceForm lang={lang} district={district} /></div>
      </section>

      <section className="mt-10 text-left">
        <h2 className="text-center font-medium">{t.waitT}</h2>
        <ul className="mx-auto mt-4 max-w-md space-y-3 text-[0.95rem] text-muted">
          {t.wait.map((s) => <li key={s} className="flex gap-3"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{s}</li>)}
        </ul>
      </section>

      <p className="mt-12 text-[0.95rem] text-muted">
        {t.joinT} <Link href="/join" className="inline-flex min-h-11 items-center font-medium text-primary-ink underline-offset-4 hover:underline">{t.join}</Link>
      </p>
    </div>
  );
}
