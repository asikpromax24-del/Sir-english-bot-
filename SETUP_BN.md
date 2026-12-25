# SIR ENGLISH AI — সম্পূর্ণ সেটআপ গাইড (কোনো D1 ডাটাবেস লাগবে না!)

এই প্যাকেজটি **১০০% KV-ভিত্তিক**—তাই আলাদা করে কোনো D1 বা SQL ডাটাবেস তৈরি করতে হবে না। শুধু **একটি KV Namespace** দিলেই সবকিছু চলবে।

## যা যা আছে এই সম্পূর্ণ ভার্সনে (`v4-complete`)
- **36টি মডিউল, 288টি লেসন, 720টি কুইজ প্রশ্ন** (Communication, Networking, Industry Intelligence)।
- **Coach Maya + Groq Whisper Voice STT + ফ্রি ব্রাউজার ভয়েস (`speechSynthesis`)** ও Android মাইক্রোফোন রিট্রাই।
- **🎓 Pro Hub (6টি ট্যাব):**
  1. **Plan & Adaptive** (৫/১০/১৫/২০ মিনিট লক্ষ্য ও দুর্বল কুইজ তালিকা)
  2. **Placement (CEFR)** (A1–C1 স্বয়ংক্রিয় লেভেল টেস্ট)
  3. **Mistake Notebook** (ভুল সংরক্ষণ ও Improved মার্ক)
  4. **Smart Vocab (SRS)** (`Again / Good / Easy` রিভিশন শিডিউল)
  5. **Portfolio** (লেখা, পিচ, প্রেজেন্টেশন, ক্যাপস্টোন সেভ/ডিলিট)
  6. **Roadmap** (সম্পূর্ণ Master Plan স্ট্যাটাস)
- **সিকিউরিটি:** `SESSION_SECRET` (৩০ দিনের মেয়াদ), `WEBHOOK_SECRET`, `ADMIN_TOKEN`, `CORS_ORIGINS`, KV রেট লিমিটিং।

## যখন সেটআপ করবেন — মাত্র ৪টি ধাপ
1. **Cloudflare-এ ১টি KV তৈরি করুন** (অথবা আপনার আগের `BOT_KV` আইডি ব্যবহার করুন)।
2. **`wrangler.jsonc`-এ** `"id"`-এর জায়গায় সেই KV আইডি বসিয়ে Worker ডিপ্লয় করুন।
3. **Worker Settings → Variables and Secrets**-এ যোগ করুন:
   - `BOT_TOKEN`
   - `GROQ_API_KEY`
   - `SESSION_SECRET` (লম্বা এলোমেলো পাসওয়ার্ড)
   - `WEBHOOK_SECRET` (আরেকটা এলোমেলো পাসওয়ার্ড)
   - `ADMIN_TOKEN` (অ্যাডমিন পাসওয়ার্ড)
4. **`public/` ফোল্ডারটি Cloudflare Pages-এ ডিপ্লয় করুন** এবং `public/app.js`-এর প্রথম লাইনে আপনার Worker URL বসিয়ে দিন।

চেক করার লিংক: `https://<your-worker-url>/api/health` → `"ok": true` দেখালেই সব চালু!
