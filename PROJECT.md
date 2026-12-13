# দূঃখি (Dukhee) — প্রজেক্ট ব্রিফ ও অগ্রগতি

> ভবিষ্যতের প্রতিটি সেশন: কাজ শুরুর আগে এই ফাইল পুরোটা পড়ো, কাজ শেষে "অগ্রগতি" ও "পরের ধাপ" আপডেট করো।

## প্রজেক্ট
- নাম: দূঃখি (Dukhee), ডোমেইন: dukhee.com
- বাংলাদেশের, বিশেষ করে সুবিধাবঞ্চিত মানুষের জন্য মাল্টি-সার্ভিস স্বাস্থ্যসেবা প্ল্যাটফর্ম।
- লক্ষ্য: স্বচ্ছ, সাশ্রয়ী, জবাবদিহিমূলক স্বাস্থ্যসেবা। মূল বৈশিষ্ট্য: যাচাইকৃত রিভিউ ও হেলথ কার্ড।

## সেবাসমূহ
1. ডাক্তার প্রোফাইল: বিশেষজ্ঞতা, ডিগ্রি, অভিজ্ঞতা, BMDC নম্বর, ফি, চেম্বারের সময়, রেটিং
2. হাসপাতাল/ডায়াগনস্টিক প্রোফাইল: সেবা, দাম, সনদ, রিভিউ
3. রিভিউ ও রেটিং — শুধু অ্যাডমিন অনুমোদনের পর প্রকাশ
4. অ্যাপয়েন্টমেন্ট ও সিরিয়াল বুকিং
5. হেলথ কার্ড: সুবিধাবঞ্চিতদের জন্য ছাড় ও ফ্রি সেবা
6. রক্তদাতা নেটওয়ার্ক: রক্তের গ্রুপ ও এলাকা দিয়ে খোঁজা
7. নার্স ও স্বাস্থ্যকর্মী: প্রোফাইল, যাচাই, চাকরি, হোম কেয়ার
8. কম খরচে অ্যাম্বুলেন্স
9. ২৪/৭ অনলাইন বিশেষজ্ঞ পরামর্শ
10. সাশ্রয়ী ওষুধ
11. ফ্রি মেডিকেল ক্যাম্প

রোল: visitor, patient, doctor, hospital admin, nurse, super admin.

## ডিজাইন
- সব UI টেক্সট বাংলায়। লাইট থিম, মোবাইল-ফার্স্ট, পরিচ্ছন্ন ও আকর্ষণীয়।
- রং ও বাকি টোকেন: নিচের "ধাপ ১.৫" লগ দেখো (Tailwind নাম: primary, green, emergency, rating, background, surface, border, text, muted)
- ফন্ট: Anek Bangla (হেডিং), Hind Siliguri (বডি) — next/font/google দিয়ে
- হিরো: public/hero.mp4 ফুল-উইডথ ব্যাকগ্রাউন্ড ভিডিও (autoplay, muted, loop, playsinline), শুধু "সুস্থতা হোক সবার" ও একটি বোতাম "ডাক্তার খুঁজুন"। ভিডিও না থাকলে নরম অ্যানিমেটেড গ্রেডিয়েন্ট।
- হোম: হেডার (জরুরি অ্যাম্বুলেন্স বোতাম), হিরো, সার্চ, সার্ভিস কার্ড, হেলথ কার্ড, FAQ, ফুটার

## অ্যাডমিন প্যানেল (/admin)
ড্যাশবোর্ড, ডাক্তার/হাসপাতাল যোগ/এডিট/যাচাই, রিভিউ অনুমোদন, হেলথ কার্ড, রক্তদাতা, অ্যাপয়েন্টমেন্ট, ইউজার ও রোল, সাইট কনটেন্ট।

## টেক স্ট্যাক
- Next.js (App Router, TypeScript, Tailwind v4, src/)
- ডাটাবেস: শুধু Hostinger MySQL, mysql2 + parameterized SQL (`src/lib/db.ts`)
- হোস্টিং: Hostinger Node.js Web App, GitHub main ব্রাঞ্চ থেকে ডিপ্লয় (build: `npm run build` = `next build --webpack`, start: `npm start`; কনফিগ `next.config.mjs`)
- এনভায়রনমেন্ট ভ্যারিয়েবল: DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD, AUTH_SECRET

## কঠোর নিষেধ
- Supabase, Firebase, PostgreSQL, SQLite, MongoDB বা কোনো বাইরের ডাটাবেস/অথ সার্ভিস নয় — কানেক্টর থাকলেও না।
- Prisma বা কোনো ORM নয়।
- অথেন্টিকেশন অ্যাপের ভেতরেই: bcrypt, নিরাপদ httpOnly কুকি, সার্ভার-সাইড রোল চেক।
- .env, পাসওয়ার্ড বা সিক্রেট কখনো কমিট নয়। ইউজারকে চ্যাটে পাসওয়ার্ড দিতে বলা যাবে না।
- টেবিল drop/truncate নয়। স্কিমা পরিবর্তন database/migrations/*.sql এ — এগুলো অ্যাপ চালু হলে স্বয়ংক্রিয়ভাবে চলে (ইউজারের সিদ্ধান্ত, নিচে লগ দেখো)।
- রক্তদাতার সম্মতি ছাড়া ফোন নম্বর দেখানো যাবে না।
- ভুয়া ডাক্তার, রিভিউ বা পরিসংখ্যান আসল হিসেবে দেখানো যাবে না।
- পেমেন্ট, ওষুধ বিক্রি, টেলিমেডিসিন — আইনি অনুমতি নিশ্চিত না হওয়া পর্যন্ত নয়।

## কাজের নিয়ম
- একবারে একটি ধাপ, তারপর ইউজারের অনুমোদনের অপেক্ষা।
- প্রতিটি কমিটের আগে `npm run build`; পাস করলে নিজে commit ও push।
- ইউজারকে সহজ বাংলায় জানাও: কী করলে, এবং তাকে এরপর কী করতে হবে।

## ধাপসমূহ ও অগ্রগতি
- [x] ধাপ ১: Next.js সেটআপ, হোম পেজ, /api/health (ডাটাবেস চেক)
- [x] ধাপ ১.৫: থিম ও ডিজাইন সিস্টেম (Phase 1.5: Theme)
- [ ] ধাপ ২: রেজিস্ট্রেশন, লগইন, রোল
- [ ] ধাপ ৩: অ্যাডমিন প্যানেল
- [ ] ধাপ ৪: ডাক্তার ও হাসপাতাল প্রোফাইল, সার্চ, রিভিউ
- [ ] ধাপ ৫: অ্যাপয়েন্টমেন্ট ও রক্তদাতা
- [ ] ধাপ ৬: হেলথ কার্ড ও নার্স
- [ ] ধাপ ৭: অ্যাম্বুলেন্স ও মেডিকেল ক্যাম্প
- [ ] ধাপ ৮: টেলিমেডিসিন, ওষুধ, পেমেন্ট (পরে, আইনি অনুমতির পর)

## লগ / সিদ্ধান্ত
### ২০২৬-১২-১৩ — ধাপ ১ সম্পন্ন
- Next.js 16 + React 19 + Tailwind v4 + TypeScript 5 ম্যানুয়ালি সেটআপ (starter ফাইলগুলো অক্ষত)। আইকন: lucide-react।
- হোম পেজ: `src/app/page.tsx`, কম্পোনেন্ট `src/components/` (Header, Hero, SearchBox, Services, HealthCard, Faq, Footer)।
- হেডারের লাল "জরুরি অ্যাম্বুলেন্স" বোতাম আপাতত জাতীয় জরুরি সেবা ৯৯৯-এ কল করে (নিজস্ব অ্যাম্বুলেন্স সেবা ধাপ ৭-এ)।
- সব সার্ভিস কার্ডে "শীঘ্রই আসছে" — কোনো ভুয়া পরিসংখ্যান বা ডাক্তার দেখানো হয়নি। হেলথ কার্ডের ছবি "নমুনা নকশা" লেখা।
- `/doctors` এখন একটি "শীঘ্রই" পেজ; সার্চ ফর্ম `?q=&district=` পাঠায়, ধাপ ৪-এ আসল সার্চ হবে।
- `/api/health`: `information_schema` থেকে টেবিল গুনে `{ok, database, tables, ms}` দেয়; ব্যর্থ হলে 503 ও শুধু এরর কোড (কোনো সিক্রেট নয়)।
- নোট: schema.sql-এর users.role এ 'admin' আছে, কিন্তু ব্রিফে hospital admin ও super admin আলাদা — ধাপ ২-এ মাইগ্রেশন দিয়ে রোল ঠিক করতে হবে (যেমন 'hospital_admin','super_admin')।
- নোট: hero.mp4 এখনো নেই; ফাইল না থাকলে অ্যানিমেটেড গ্রেডিয়েন্ট দেখায়।

### ২০২৬-১২-১৩ — Hostinger বিল্ড সমস্যা সমাধান
- সমস্যা: Hostinger-এ "GLIBC_2.29 not found" ও "Failed to load next.config.ts" — বিল্ড সার্ভারের glibc পুরনো, native SWC (GLIBC_2.30 লাগে) ও Turbopack চলে না।
- সমাধান: build স্ক্রিপ্ট `next build --webpack`; `next.config.ts` → `next.config.mjs`; `@next/swc-wasm-nodejs` (next-এর একই ভার্সন) যোগ করা হয়েছে যাতে native SWC ব্যর্থ হলে WASM দিয়ে বিল্ড হয়।
- যাচাই: অন্য native প্যাকেজ (Tailwind oxide, lightningcss: GLIBC_2.14; sharp: 2.17) পুরনো glibc-এ চলবে। `NEXT_TEST_WASM=1` দিয়ে শুধু WASM-এ বিল্ডও পাস করেছে।

### ২০২৬-১২-১৩ — অটো-মার্জ ওয়ার্কফ্লো
- main থেকে `.github/workflows/auto-merge.yml` merge করা হয়েছে: `claude/**` ব্রাঞ্চে push হলে GitHub Actions `npm ci` + `npm run build` চালায়, পাস করলে main-এ merge করে (তারপর Hostinger ডিপ্লয়)।
- `database/migrations/`-এ নতুন পরিবর্তন থাকলে অটো-মার্জ থেমে যায় — ইউজার আগে phpMyAdmin-এ SQL চালিয়ে হাতে merge করবেন।

### ২০২৬-১২-১৩ — স্বয়ংক্রিয় ডাটাবেস মাইগ্রেশন
- ইউজারের সিদ্ধান্ত: ডাটাবেস Hostinger MySQL-এই থাকবে; ডাটাবেসের কাজ Claude কোড দিয়ে করবে, ইউজার হাতে (phpMyAdmin) করবেন শুধু একান্ত প্রয়োজনে।
- Claude-এর সেশন থেকে সরাসরি Hostinger MySQL-এ সংযোগ সম্ভব নয় (নেটওয়ার্ক বন্ধ, আর পাসওয়ার্ড চ্যাটে নেওয়া নিষেধ) — তাই মাইগ্রেশন অ্যাপের সার্ভারেই চলে।
- `src/lib/migrate.ts` + `src/instrumentation.ts`: সার্ভার চালুর সময় database/migrations/NNN_*.sql ক্রমে চলে; `schema_migrations` টেবিলে নাম+checksum; GET_LOCK দিয়ে একসাথে দুবার চলে না; DROP/TRUNCATE/DELETE FROM/RENAME TABLE থাকলে চলে না; ব্যর্থ হলেও সাইট চালু থাকে।
- `001_initial_schema.sql` = schema.sql-এর IF NOT EXISTS সংস্করণ (আগে ইমপোর্ট থাকলে কিছু বদলায় না)।
- `/api/health` এখন `migrations: {ok,total,appliedNow,error}` দেখায়।
- auto-merge.yml: "database changed হলে থামো" ধাপ বাদ; তার বদলে পুরনো মাইগ্রেশন বদলানো/মোছা এবং নিষিদ্ধ কমান্ড থাকলে বিল্ড ফেল।
- next.config.mjs-এ `serverExternalPackages: ["mysql2"]`।
- লোকাল MariaDB-তে পরীক্ষিত: প্রথম চালুতে টেবিল তৈরি, দ্বিতীয়বার কিছু চলে না, DROP-ওয়ালা ফাইল আটকায়, নতুন নিরাপদ ফাইল চলে, DB env না থাকলেও হোম পেজ চলে।
- সাইট ডিপ্লয়: GitHub-এ main আপ-টু-ডেট, কিন্তু Hostinger এখনো ডিপ্লয় করেনি — ইউজারকে hPanel-এ Auto-deploy/Redeploy ও env দেখতে বলা হয়েছে।

### ২০২৬-১২-১৩ — ধাপ ১.৫: থিম ও ডিজাইন সিস্টেম (Phase 1.5: Theme)
**স্টাইল:** বিশ্বাসযোগ্য, শান্ত, আধুনিক স্বাস্থ্যসেবা। শুধু লাইট থিম, মোবাইল-ফার্স্ট (৩৬০px আগে), প্রচুর ফাঁকা জায়গা, কম লেখা, সব বাংলায়।

**টোকেন** (`src/app/globals.css`-এর `@theme`; Tailwind-এর ডিফল্ট রং বন্ধ `--color-*: initial`, তাই কম্পোনেন্টে hex/`white`/`black` লেখা যাবে না):
| টোকেন | মান | ব্যবহার |
|---|---|---|
| primary | #0F5C66 | প্রধান, বোতাম, লিংক (hover #0B4A52, soft #E3F0EF) |
| green | #1F8A62 | যাচাইকৃত/সফল (লেখার জন্য green-strong #17704F, soft #E4F3EC) |
| emergency | #C8324B | **শুধু জরুরি ও রক্ত** (hover #A9283E, soft #FBE9EC) |
| rating | #E9A21B | রেটিং তারা (soft #FDF3DF) |
| background | #F5FAF9 | পাতার পটভূমি |
| surface | #FFFFFF | কার্ড/প্যানেল, গাঢ় পটভূমিতে লেখা |
| border | #D9E8E6 | বর্ডার |
| text | #12333A | মূল লেখা; ওভারলে `bg-text/50` |
| muted | #56707A | গৌণ লেখা |
- ফন্ট: next/font — Anek Bangla (`font-heading`, h1–h4), Hind Siliguri (`font-body`), বডি ন্যূনতম ১৬px (`text-xs` ব্যবহার নিষেধ; ছোট লেবেল সর্বনিম্ন `text-sm`)।
- রেডিয়াস: `rounded-card` 12px, `rounded-btn` 8px। ছায়া: `shadow-soft`, `shadow-lift`। টাচ টার্গেট ন্যূনতম ৪৪px (`min-h-11`)।
- অ্যানিমেশন: শুধু হালকা (`animate-fade-up`, হোভার); `prefers-reduced-motion` হলে সব বন্ধ। ফোকাস: ৩px primary outline। "মূল অংশে যান" স্কিপ লিংক।
- `src/lib/tokens.ts` = স্টাইল গাইডের তালিকা; globals.css বদলালে এটাও বদলাও।

**কম্পোনেন্ট** (`src/components/`, অ্যাডমিনেও ব্যবহারযোগ্য): Button (`variant`: primary/secondary/outline/ghost/emergency/light, `href` দিলে লিংক, `buttonClass()` হেল্পার), Input, Select (label/hint/error, `groups`), Field, Card, ServiceCard (`comingSoon` হলে ক্লিক হয় না), Badge (verified/soon/neutral/warning/emergency), RatingStars (count না থাকলে "এখনো রিভিউ নেই"), SectionTitle, Modal (নেটিভ `<dialog>`), Table (`Column<T>`, খালি হলে EmptyState), EmptyState, Loading (Spinner, Skeleton), Header, MobileMenu, BottomNav (মোবাইলে), Footer, Logo, ComingSoon। হোম সেকশন: `src/components/home/`।
- সহায়ক: `src/lib/cn.ts`, `src/lib/nav.ts` (মেনু + `EMERGENCY_TEL`), `src/lib/districts.ts` (৮ বিভাগ, ৬৪ জেলা)।

**লেআউট:** পাবলিক পাতা `src/app/(site)/` রুট গ্রুপে — `(site)/layout.tsx`-এ Header, Footer, BottomNav। অ্যাডমিন পরে নিজস্ব লেআউট পাবে (`src/app/admin/`)।
- হেডার: লোগো, ডাক্তার, হাসপাতাল, রক্তদাতা, নার্স, লগইন, লাল "জরুরি অ্যাম্বুলেন্স" (tel:999)। হেডারে backdrop-blur দেওয়া যাবে না — এতে fixed মোবাইল মেনুর ব্যাকড্রপ কেটে যায় (সমাধান করা সমস্যা)।
- মোবাইল বটম নেভ: হোম, ডাক্তার, রক্ত, অ্যাম্বুলেন্স, অ্যাকাউন্ট।

**হোম:** হিরো (ভিডিও/অ্যানিমেটেড ফলব্যাক + গাঢ় ওভারলে) → হিরোর নিচে ঝুলন্ত সার্চ (কী খুঁজছেন + জেলা) → সেবা কার্ড (lucide লাইন আইকন, সব "শীঘ্রই আসছে") → কীভাবে কাজ করে (৩ ধাপ) → হেলথ কার্ড (নমুনা নকশা) → রক্তদান CTA → FAQ → ফুটার।
- ভাঙা লিংক নেই: /doctors, /hospitals, /blood, /nurses, /login, /account, /ambulance — সব "শীঘ্রই আসছে" পাতা (/ambulance-এ ৯৯৯ কল বোতাম)। /style-guide (noindex) — সব রং, ফন্ট, কম্পোনেন্ট।
- পরীক্ষিত: ৩৬০px-এ আড়াআড়ি স্ক্রল নেই, সব অভ্যন্তরীণ লিংক 200, কনসোল এরর নেই, মোডাল Esc-এ বন্ধ, মেনু Esc-এ বন্ধ।

## ইউজারের পছন্দ
- উত্তর সহজ বাংলায়, সংক্ষেপে।
- এক ধাপ শেষ করে অনুমোদনের জন্য থামা।
- ডাটাবেসের কাজ ইউজার হাতে করতে চান না — Claude মাইগ্রেশন দিয়ে করবে।
- Next.js ডাউনগ্রেড বা ফিচার বাদ দেওয়া যাবে না; Hostinger-এর জন্য webpack বিল্ড ও .mjs কনফিগ।

## পরের ধাপ
- ইউজার /style-guide ও হোম পেজ দেখে অনুমোদন দেবেন।
- ইউজারের অনুমোদনের পর ধাপ ২: রেজিস্ট্রেশন/লগইন (ফোন + পাসওয়ার্ড, bcrypt), AUTH_SECRET দিয়ে সাইন করা httpOnly সেশন কুকি, রোল মাইগ্রেশন `002_...sql` (hospital_admin, super_admin)।
