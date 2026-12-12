# Dukhee (দূঃখি)
- Next.js (App Router, TypeScript, Tailwind, src/), mysql2 দিয়ে সরাসরি SQL। ORM নয়।
- ডাটাবেস: Hostinger MySQL। সব কুয়েরি parameterized (?) হবে।
- স্কিমা: database/schema.sql। পরিবর্তন হলে database/migrations/ এ নতুন .sql ফাইল দাও; টেবিল বা ডাটা মুছবে না।
- ভাষা বাংলা, লাইট থিম: #0F5C66 #1F8A62 #C8324B #E9A21B; ফন্ট Anek Bangla, Hind Siliguri।
- পাসওয়ার্ড bcrypt হ্যাশ। .env কখনো কমিট করবে না।
- commit/push নিজে করবে না; .claude/auto-push.mjs করবে।
