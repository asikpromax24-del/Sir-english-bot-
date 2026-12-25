# SIR ENGLISH AI — Cloudflare Setup Guide (বাংলা)

Render সাসপেন্ড হওয়ার কারণে পুরো **SIR ENGLISH AI** ব্যাকএন্ডটি **Cloudflare Workers + D1 (SQLite) + KV + Pages**-এর জন্য প্রস্তুত করা হয়েছে।

## কী কী তৈরি হয়েছে এই প্যাকেজে
1. `src/index.js` — Cloudflare Worker ব্যাকএন্ড (সিকিউরিটি, D1 ডাটাবেস, KV রেট লিমিট, Coach Maya, Groq Whisper STT, Academy, Voice Pro, Capstone, Telegram Webhook)।
2. `src/data/academy_curriculum.json` — আপনার আসল Python কোড থেকে এক্সপোর্ট করা **36টি মডিউল, 288টি লেসন এবং 720টি কুইজ প্রশ্ন** (একটি শব্দও বাদ যায়নি)।
3. `migrations/0001_init.sql` — Cloudflare D1 ভার্সনড SQLite স্কিমা (`users`, `academy_progress`, `pro_voice_sessions`, `capstone_projects`, `capstone_attempts`, `schema_migrations`)।
4. `wrangler.jsonc` — ডিপ্লয়মেন্ট কনফিগারেশন।
5. `public/` — Cloudflare Pages-এ ডিপ্লয় করার জন্য রেডি ফ্রন্টএন্ড ফাইল (`index.html`, `app.js`, `style.css`, `capstone.js`, `voice_pro.js`)।

## যে কাজগুলো আপনার Cloudflare অ্যাকাউন্ট থেকে করতে হবে (৫ মিনিট)
```bash
# ১) D1 ডাটাবেস তৈরি করুন
npx wrangler d1 create sir-english-db

# ২) KV Namespace তৈরি করুন (Rate limit-এর জন্য)
npx wrangler kv namespace create BOT_KV

# ৩) প্রাপ্ত database_id এবং KV id বসিয়ে দিন wrangler.jsonc ফাইলে

# ৪) D1 মাইগ্রেশন চালান
npx wrangler d1 migrations apply sir-english-db --remote

# ৫) Secret গুলো নিরাপদে সেট করুন (কোডে কখনো লিখবেন না!)
npx wrangler secret put BOT_TOKEN
npx wrangler secret put GROQ_API_KEY
npx wrangler secret put SESSION_SECRET
npx wrangler secret put WEBHOOK_SECRET
npx wrangler secret put ADMIN_TOKEN

# ৬) Worker ডিপ্লয় করুন
npx wrangler deploy
```

## গুরুত্বপূর্ণ নোট
- **TTS (`edge-tts`):** Cloudflare Workers Python `edge-tts` চালাতে পারে না। তাই `/api/tts` এখন পরিষ্কার `fallback: "browser_speech_synthesis"` দেয়—অথবা আপনি চাইলে পরে `TTS_API_URL` ও `TTS_API_KEY` দিয়ে যেকোনো OpenAI-compatible TTS যুক্ত করতে পারবেন।
- **Frontend (`public/app.js`):** Worker ডিপ্লয়ের পর পাওয়া URL (`https://sir-english-ai-api.<your-subdomain>.workers.dev`) `public/app.js`-এর প্রথম লাইনের `API` ভেরিয়েবলে বসিয়ে **Cloudflare Pages**-এ আপলোড করুন।
- **Telegram Webhook:** Worker URL পাওয়ার পর `setWebhook` কলে একই `secret_token` (`WEBHOOK_SECRET`) পাঠান।
