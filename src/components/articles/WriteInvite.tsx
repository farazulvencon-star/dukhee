import Link from "next/link";
import { num, type Lang } from "@/lib/i18n";

/*
 * "লিখুন" আমন্ত্রণ কার্ড (শুধু কার্ড; জায়গা ঠিক করে পাতা) — আলাদা কার্ডে মন ছোঁয়া কথা, যাতে মানুষ নিজের নাম-পরিচয়ে লিখতে উদ্বুদ্ধ হন (ইউজারের সিদ্ধান্ত:
 * মাথায় সরাসরি "লিখুন" বোতাম নয়)। তালিকায় প্রথম সারির লেখার পরে (নিচে পড়ে গেলে কেউ দেখবে না — ইউজার), পড়ার পাতায় রেটিং/শেয়ারের পরে, মন্তব্যের আগে। আইকন নেই — লেখা, নম্বর আর দাগ।
 */
const T = {
  en: {
    eyebrow: "Your knowledge can change someone’s day",
    title: "What you know may be exactly what someone needs tonight",
    text: "Somewhere a mother is awake, worried about her child’s fever. An old man does not know which test he needs. If you are a doctor, a nurse, a health worker — or someone who has cared for a patient — your simple words can show them the way.",
    points: [
      { t: "In your own name", d: "Your name, photo and identity stay with your article. People will know who stood beside them." },
      { t: "Your work is your identity", d: "Doctor, nurse, health worker or an experienced carer — readers trust a real person." },
      { t: "Our team is with you", d: "We read every article, help fix it if needed, and then publish it." },
    ],
    cta: "Start writing", note: "You need to log in to write · published after approval",
  },
  bn: {
    eyebrow: "আপনার জানা কথা কারো দিন বদলে দিতে পারে",
    title: "আপনি যা জানেন, আজ রাতে হয়তো কারো ঠিক সেটাই দরকার",
    text: "কোথাও কোনো মা রাত জেগে আছেন, সন্তানের জ্বর নিয়ে দুশ্চিন্তায়। কোনো বয়স্ক মানুষ বুঝতে পারছেন না কোন টেস্ট লাগবে। আপনি ডাক্তার, নার্স, স্বাস্থ্যকর্মী — কিংবা রোগীর পাশে থেকে শিখেছেন এমন কেউ হলে, আপনার সহজ কয়েকটা কথাই তাঁদের পথ দেখাতে পারে।",
    points: [
      { t: "নিজের নামে, নিজের ছবিতে", d: "আপনার নাম, ছবি আর পরিচয় লেখার সাথে থাকবে। মানুষ জানবে, কে তাঁদের পাশে দাঁড়ালেন।" },
      { t: "আপনার কাজই আপনার পরিচয়", d: "ডাক্তার, নার্স, স্বাস্থ্যকর্মী বা অভিজ্ঞ কেউ — আসল মানুষের কথায় পাঠক ভরসা পান।" },
      { t: "আমাদের টিম পাশে আছে", d: "প্রতিটা লেখা আমরা পড়ে দেখি, দরকার হলে ঠিক করতে সাহায্য করি, তারপর প্রকাশ করি।" },
    ],
    cta: "লেখা শুরু করুন", note: "লিখতে লগ ইন লাগে · অনুমোদনের পর প্রকাশ",
  },
};

export default function WriteInvite({ lang, compact = false, className = "" }: { lang: Lang; compact?: boolean; className?: string }) {
  const t = T[lang];
  return (
        <div data-reveal="rise" className={`grid gap-10 rounded-card border border-primary/25 bg-[linear-gradient(135deg,var(--color-primary-soft)_0%,var(--color-surface)_70%)] p-6 sm:p-10 ${compact ? "" : "lg:grid-cols-[1.1fr_1fr] lg:gap-14"} ${className}`}>
          <div>
            <p className="text-sm tracking-wide text-primary-ink">{t.eyebrow}</p>
            <h2 className="mt-3 font-heading text-2xl font-medium leading-snug sm:text-3xl">{t.title}</h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-text/75">{t.text}</p>
            <Link href="/health-tips/write" className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary-ink px-9 font-medium text-surface transition hover:bg-text sm:w-auto">{t.cta}</Link>
            <p className="mt-3 text-sm text-muted">{t.note}</p>
          </div>
          <ol data-stagger className="grid content-center gap-6">
            {t.points.map((p, i) => (
              <li key={p.t} className="draw-line pt-4">
                <p className="font-heading text-sm text-primary-ink">{num(lang, String(i + 1).padStart(2, "0"))}</p>
                <p className="mt-1 font-medium">{p.t}</p>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
  );
}
