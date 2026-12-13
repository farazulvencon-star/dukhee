# Dukhee (দূঃখি)
- **প্রতিটি সেশনে সবার আগে PROJECT.md পুরোটা পড়ো।** কাজ শেষে PROJECT.md-এ অগ্রগতি, সিদ্ধান্ত, ইউজারের পছন্দ, সমাধান করা সমস্যা ও পরের ধাপ আপডেট করো, এবং কোডের সাথে একসাথে কমিট করো।
- Next.js (App Router, TypeScript, Tailwind, src/), mysql2 দিয়ে সরাসরি SQL। ORM নয়।
- ডাটাবেস: শুধু Hostinger MySQL। সব কুয়েরি parameterized (?) হবে। Supabase/Firebase/অন্য কোনো DB বা অথ সার্ভিস নয়।
- স্কিমা: database/schema.sql। পরিবর্তন হলে database/migrations/ এ নতুন .sql ফাইল দাও; টেবিল বা ডাটা মুছবে না। ইউজারকে phpMyAdmin-এ চালাতে বলো।
- ভাষা বাংলা, লাইট থিম: #0F5C66 #1F8A62 #C8324B #E9A21B, পটভূমি #F5FAF9; ফন্ট Anek Bangla, Hind Siliguri।
- পাসওয়ার্ড bcrypt হ্যাশ। .env কখনো কমিট করবে না।
- একবারে একটি ধাপ, তারপর ইউজারের অনুমোদনের অপেক্ষা।
- কমিটের আগে `npm run build` চালাও; পাস করলে নিজেই commit ও push করো।
