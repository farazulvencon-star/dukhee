"use client";

import { startTransition, useActionState, useRef, useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { submitArticle, type WriteState } from "@/app/(site)/health-tips/actions";
import { ARTICLE_CATEGORIES, categoryLabel } from "@/lib/articleCategories";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

/*
 * লেখা জমা দেওয়ার ফর্ম — দুই ভাগ: "আপনার পরিচয়" (নাম, পরিচয়, ছবি, ছোট পরিচিতি) আর "আপনার লেখা"।
 * ছবি ব্রাউজারেই ৪০০px JPEG-এ ছোট করা হয় (কম ডাটা, দ্রুত)। সব ঘর বাধ্যতামূলক (পরিচিতি বাদে)।
 */
const T = {
  en: {
    youT: "About you", youS: "Readers will see this with your article.",
    name: "Your name (as it will be shown)", identity: "Who you are", identityPh: "e.g. Nurse, Rangpur Medical College Hospital",
    bio: "A few words about you (optional)", bioPh: "e.g. 10 years of caring for mothers and babies",
    photo: "Your photo", photoPick: "Choose photo", photoChange: "Change photo", photoHint: "A clear photo of your face. It is shown only after your article is approved.",
    artT: "Your article", category: "Topic", pick: "Select topic",
    title: "Title", titlePh: "e.g. How to care for the elderly in winter",
    summary: "Short summary (1–2 lines)", summaryPh: "What will readers learn from this article?",
    body: "Article", bodyPh: "Write in simple words…",
    fmtT: "How to format", fmt: ["Leave an empty line for a new paragraph", "## at the start of a line = heading", "- at the start = list item", "**word** = bold"],
    agree: "This is my own writing. It gives general advice, not dangerous treatment. I understand it will be published only after Dukhee approves it.",
    send: "Send for approval", sending: "Sending…",
    okT: "Article received", ok: "Our team will read it. After approval it will appear on Health Tips. You can see its status below.", another: "Write another",
    errors: { login: "Please log in again.", name: "Please write your name.", identity: "Please write who you are (e.g. your work).", bio: "Please shorten the note.", photo: "Please add your photo.", photoType: "The photo must be JPG, PNG or WebP.", photoSize: "The photo is too big.", category: "Please choose a topic.", title: "Please write a title (at least 8 letters).", summary: "Please write a short summary (at least 20 letters).", body: "The article is too short. Please write at least a few paragraphs.", agree: "Please tick the box to agree.", busy: "You can send up to 3 articles a day.", server: "Sorry, it could not be sent. Please try again a little later." },
  },
  bn: {
    youT: "আপনার পরিচয়", youS: "লেখার সাথে পাঠকেরা এটা দেখবেন।",
    name: "আপনার নাম (যেভাবে দেখাবে)", identity: "আপনি কে", identityPh: "যেমন: নার্স, রংপুর মেডিকেল কলেজ হাসপাতাল",
    bio: "নিজের সম্পর্কে দুই লাইন (না দিলেও চলবে)", bioPh: "যেমন: ১০ বছর ধরে মা ও শিশুর যত্ন নিয়ে কাজ করছি",
    photo: "আপনার ছবি", photoPick: "ছবি বাছুন", photoChange: "ছবি বদলান", photoHint: "মুখ পরিষ্কার দেখা যায় এমন ছবি। লেখা অনুমোদনের পরেই শুধু দেখানো হবে।",
    artT: "আপনার লেখা", category: "বিষয়", pick: "বিষয় বাছুন",
    title: "শিরোনাম", titlePh: "যেমন: শীতে বয়স্কদের যত্ন কীভাবে নেবেন",
    summary: "ছোট করে কী নিয়ে লেখা (১–২ লাইন)", summaryPh: "এই লেখা পড়ে পাঠক কী জানবেন?",
    body: "লেখা", bodyPh: "সহজ ভাষায় লিখুন…",
    fmtT: "কীভাবে সাজাবেন", fmt: ["নতুন অনুচ্ছেদের জন্য একটা লাইন ফাঁকা রাখুন", "লাইনের শুরুতে ## দিলে শিরোনাম", "শুরুতে - দিলে তালিকা", "**শব্দ** দিলে মোটা অক্ষর"],
    agree: "এটা আমার নিজের লেখা। এতে সাধারণ পরামর্শ আছে, ক্ষতিকর কোনো চিকিৎসা নয়। দূঃখি অনুমোদন দিলেই শুধু প্রকাশ হবে — জানি।",
    send: "অনুমোদনের জন্য পাঠান", sending: "পাঠানো হচ্ছে…",
    okT: "লেখা পেয়েছি", ok: "আমাদের টিম লেখাটা পড়বে। অনুমোদনের পর স্বাস্থ্য পরামর্শে দেখা যাবে। নিচে লেখার অবস্থা দেখতে পাবেন।", another: "আরেকটা লিখুন",
    errors: { login: "আবার লগ ইন করুন।", name: "আপনার নাম লিখুন।", identity: "আপনি কে লিখুন (যেমন আপনার কাজ)।", bio: "পরিচিতি একটু ছোট করুন।", photo: "আপনার ছবি দিন।", photoType: "ছবি JPG, PNG বা WebP হতে হবে।", photoSize: "ছবিটা অনেক বড়।", category: "বিষয় বাছুন।", title: "শিরোনাম লিখুন (অন্তত ৮ অক্ষর)।", summary: "ছোট করে কী নিয়ে লেখা তা লিখুন (অন্তত ২০ অক্ষর)।", body: "লেখাটা খুব ছোট। অন্তত কয়েকটা অনুচ্ছেদ লিখুন।", agree: "রাজি থাকলে ঘরে টিক দিন।", busy: "দিনে সর্বোচ্চ ৩টি লেখা পাঠানো যায়।", server: "দুঃখিত, এখন পাঠানো গেল না। একটু পরে আবার চেষ্টা করুন।" },
  },
};

// ছবি ছোট করা: লম্বা দিক ৪০০px, JPEG ৮৫%
async function shrink(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = url; });
    const s = Math.min(1, 400 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    return await new Promise<Blob>((ok, bad) => c.toBlob((b) => (b ? ok(b) : bad(new Error("toBlob"))), "image/jpeg", 0.85));
  } finally {
    URL.revokeObjectURL(url);
  }
}

const initial: WriteState = { status: "idle" };
type Profile = { display_name: string; identity: string; bio: string | null; hasPhoto: boolean } | null;

export default function WriteForm({ lang, defaultName, profile, photoUrl }: { lang: Lang; defaultName: string; profile: Profile; photoUrl: string | null }) {
  const t = T[lang];
  const [state, action, pending] = useActionState(submitArticle, initial);
  const [preview, setPreview] = useState<string | null>(null);
  const [localErr, setLocalErr] = useState<keyof typeof t.errors | null>(null);
  const [shrinking, setShrinking] = useState(false);
  const blob = useRef<Blob | null>(null);
  const v = state.values ?? {};

  const field = "min-h-12 w-full rounded-btn border border-border bg-surface px-3.5 text-base outline-none transition placeholder:text-muted/70 focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)]";
  const label = "mb-1.5 block text-[0.95rem] text-text";

  if (state.status === "ok") {
    return (
      <div role="status" className="px-2 py-10 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary-soft text-primary-ink"><Check className="h-7 w-7" aria-hidden /></span>
        <p className="mt-4 font-heading text-2xl font-medium">{t.okT}</p>
        <p className="mx-auto mt-2 max-w-md text-muted">{t.ok}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="#mine" className="inline-flex min-h-12 items-center rounded-full bg-primary-ink px-7 font-medium text-surface transition hover:bg-text">{lang === "bn" ? "লেখার অবস্থা" : "See status"}</a>
          <a href="/health-tips/write" className="inline-flex min-h-12 items-center rounded-full border border-primary-ink/30 px-7 font-medium text-primary-ink">{t.another}</a>
        </div>
      </div>
    );
  }

  const pickPhoto = async (f: File | undefined) => {
    setLocalErr(null);
    if (!f) return;
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { setLocalErr("photoType"); return; }
    setShrinking(true);
    try {
      blob.current = await shrink(f);
      setPreview((old) => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(blob.current!); });
    } catch {
      setLocalErr("photoType");
    } finally {
      setShrinking(false);
    }
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.delete("photo_pick");
    const g = (k: string) => String(fd.get(k) ?? "").trim();
    const bad: keyof typeof t.errors | null =
      g("name").length < 2 ? "name" : g("identity").length < 3 ? "identity" : !blob.current && !profile?.hasPhoto ? "photo"
      : !g("category") ? "category" : g("title").length < 8 ? "title" : g("summary").length < 20 ? "summary" : g("body").length < 300 ? "body" : g("agree") !== "yes" ? "agree" : null;
    setLocalErr(bad);
    if (bad) return;
    if (blob.current) fd.set("photo", blob.current, "photo.jpg");
    startTransition(() => action(fd));
  };
  const err = localErr ? t.errors[localErr] : state.status === "error" ? t.errors[state.error ?? "server"] : null;
  const shown = preview ?? photoUrl;

  return (
    <form onSubmit={submit} onInput={() => localErr && setLocalErr(null)} noValidate className="grid gap-10">
      {/* ১. পরিচয় */}
      <fieldset className="grid gap-5">
        <legend className="mb-5">
          <span className="block font-heading text-xl font-medium">{t.youT}</span>
          <span className="mt-1 block text-[0.95rem] text-muted">{t.youS}</span>
        </legend>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-full border border-border bg-background text-sm text-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {shown ? <img src={shown} alt="" className="h-full w-full object-cover" /> : t.photo}
          </div>
          <div>
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-primary-ink/30 px-5 font-medium text-primary-ink transition hover:border-primary-ink">
              {shrinking && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
              {shown ? t.photoChange : t.photoPick}
              <input name="photo_pick" type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => pickPhoto(e.target.files?.[0])} />
            </label>
            <p className="mt-2 max-w-md text-sm text-muted">{t.photoHint}</p>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block"><span className={label}>{t.name}</span><input name="name" defaultValue={v.name ?? profile?.display_name ?? defaultName} maxLength={120} className={field} /></label>
          <label className="block"><span className={label}>{t.identity}</span><input name="identity" defaultValue={v.identity ?? profile?.identity ?? ""} maxLength={160} placeholder={t.identityPh} className={field} /></label>
        </div>
        <label className="block"><span className={label}>{t.bio}</span><input name="bio" defaultValue={v.bio ?? profile?.bio ?? ""} maxLength={500} placeholder={t.bioPh} className={field} /></label>
      </fieldset>

      {/* ২. লেখা */}
      <div className="border-t border-border pt-8">
      <fieldset className="grid gap-5">
        <legend className="mb-5 font-heading text-xl font-medium">{t.artT}</legend>
        <div className="grid gap-5 sm:grid-cols-[14rem_1fr]">
          <label className="block">
            <span className={label}>{t.category}</span>
            <select name="category" defaultValue={v.category ?? ""} className={field}>
              <option value="">{t.pick}</option>
              {ARTICLE_CATEGORIES.map((c) => <option key={c} value={c}>{categoryLabel[c][lang]}</option>)}
            </select>
          </label>
          <label className="block"><span className={label}>{t.title}</span><input name="title" defaultValue={v.title} maxLength={200} placeholder={t.titlePh} className={field} /></label>
        </div>
        <label className="block"><span className={label}>{t.summary}</span><input name="summary" defaultValue={v.summary} maxLength={400} placeholder={t.summaryPh} className={field} /></label>
        <div className="grid gap-5 lg:grid-cols-[1fr_15rem]">
          <label className="block"><span className={label}>{t.body}</span><textarea name="body" defaultValue={v.body} rows={14} maxLength={60000} placeholder={t.bodyPh} className={cn(field, "py-3 leading-relaxed")} /></label>
          <div className="text-sm text-muted lg:pt-8">
            <p className="font-medium text-text">{t.fmtT}</p>
            <ul className="mt-2 space-y-2">{t.fmt.map((f) => <li key={f} className="flex gap-2"><span aria-hidden className="mt-[0.6rem] h-px w-3 shrink-0 bg-primary" />{f}</li>)}</ul>
          </div>
        </div>
        <label className="flex cursor-pointer items-start gap-3 rounded-card border border-border p-4">
          <input type="checkbox" name="agree" value="yes" className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-primary-ink)]" />
          <span className="text-[0.95rem]">{t.agree}</span>
        </label>
      </fieldset>
      </div>

      {err && <p role="alert" className="rounded-btn bg-emergency-soft px-3.5 py-2.5 text-[0.95rem] text-emergency-hover">{err}</p>}
      <div className="flex justify-end border-t border-border pt-5">
        <button type="submit" disabled={pending || shrinking} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary-ink px-8 font-medium text-surface transition hover:bg-text disabled:opacity-70 sm:w-auto">
          {pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {t.sending}</> : t.send}
        </button>
      </div>
    </form>
  );
}
