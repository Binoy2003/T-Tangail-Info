<div align="center">

# 🏛️ T-Tangail Info

**টাঙ্গাইল জেলার ডিজিটাল তথ্য বাতায়ন**<br>
The digital information portal of Tangail District, Bangladesh

[![Website](https://img.shields.io/badge/Website-Live-047857)](https://binoy2003.github.io/T-Tangail-Info/)
![Version](https://img.shields.io/badge/Version-1.1.0-d97706)
![Language](https://img.shields.io/badge/Language-বাংলা%20%7C%20English-0f766e)

[ওয়েবসাইট দেখুন](https://binoy2003.github.io/T-Tangail-Info/) · [বাংলা](#পরিচিতি) · [English](#english)

<img src="images/mohera_palace.jpg" alt="মহেরা জমিদার বাড়ি, টাঙ্গাইল" width="640">

</div>

## পরিচিতি

T-Tangail Info একটি দ্বিভাষিক ওয়েবসাইট। টাঙ্গাইলের ১২টি উপজেলা, দর্শনীয় স্থান, জিআই পণ্য, শিক্ষা প্রতিষ্ঠান, জেলা প্রশাসন ও জরুরি সেবার তথ্য এখানে এক জায়গায় পাওয়া যায়। সঙ্গে আছে একটি প্রশ্নোত্তর বট এবং একটি টেলিগ্রাম বট।

## কী কী আছে

| বিভাগ | বিবরণ |
|---|---|
| 🗺️ উপজেলা | ১২টি উপজেলার আয়তন, ইউনিয়ন, আকর্ষণ ও যোগাযোগ |
| 🕌 দর্শনীয় স্থান | জমিদার বাড়ি, ঐতিহাসিক মসজিদ, বিল ও বনের পরিচিতি, সময়সূচি ও যাতায়াত |
| 🏅 জিআই পণ্য | টাঙ্গাইল শাড়ি, পোড়াবাড়ির চমচম, মধুপুরের আনারস ও জামুর্কির সন্দেশ |
| 🍬 মিষ্টির দোকান | বিখ্যাত দোকানের পরিচিতি ও গুগল ম্যাপ |
| 🏛️ জেলা প্রশাসন | ডিসি অফিসের ১৮টি শাখা, কক্ষ নম্বর ও সেবা |
| 🚨 জরুরি সেবা | হাসপাতাল, অ্যাম্বুলেন্স, পুলিশ, ফায়ার সার্ভিস ও বিদ্যুৎ; এক ট্যাপে কল |
| 🎓 শিক্ষা ও ব্যক্তিত্ব | ৮টি শিক্ষা প্রতিষ্ঠান ও ৬ জন বরেণ্য ব্যক্তি |
| 📊 জনশুমারি ২০২২ | জনসংখ্যা, শিক্ষার হার ও অন্যান্য পরিসংখ্যান |
| 💼 জব ও নোটিশ | নিয়োগ তথ্য ও অফিসিয়াল ওয়েবসাইটের লিংক |
| 📰 সামাজিক যোগাযোগ মাধ্যম | টাঙ্গাইলের ফেসবুক পেজ, গ্রুপ, পত্রিকা ও নিউজ পোর্টালের লিংক |
| 🤖 প্রশ্নোত্তর বট | সাইটের নিজস্ব তথ্যভান্ডার থেকে তাৎক্ষণিক উত্তর |

এছাড়া আছে বাংলা ও ইংরেজি ভাষা বদল, লাইভ সার্চ, ডার্ক মোড এবং মোবাইল উপযোগী ডিজাইন।

## কীভাবে চালাবেন

**সরাসরি:** `index.html` ফাইলটি ব্রাউজারে খুলুন। ডিজাইন ও আইকন লোড হতে ইন্টারনেট লাগবে।

**লোকাল সার্ভারে:** Windows-এ `run_website.bat` ফাইলে ডাবল ক্লিক করুন, অথবা Node.js থাকলে নিচের কমান্ড দিন (Python থাকলে `python serve.py`)।

```bash
node serve.js
```

তারপর ব্রাউজারে খুলুন: `http://localhost:5050`

### AI চ্যাট

চ্যাটের উত্তর দেয় Claude, Vercel AI Gateway-এর মাধ্যমে। Vercel-এ হোস্ট করলে আলাদা API key লাগে না, প্রজেক্টের AI Gateway ক্রেডিট থেকে খরচ হয়। টাঙ্গাইলের তথ্য আসে `data.js` থেকে, সাম্প্রতিক তথ্য ওয়েব সার্চ থেকে। AI না পাওয়া গেলে সাইটের সংরক্ষিত উত্তর দেখানো হয়।

ঐচ্ছিক Environment Variables: `CHAT_MODEL` (ডিফল্ট `anthropic/claude-haiku-5.5`) এবং `AI_GATEWAY_API_KEY`।

### Vercel-এ হোস্ট করা

লাইভ লিংক: https://t-tangail-info.vercel.app

নিজের অ্যাকাউন্টে আলাদা করে হোস্ট করতে চাইলে [Vercel-এ রিপোটি ইমপোর্ট করুন](https://vercel.com/new/import?s=https://github.com/Binoy2003/T-Tangail-Info)। **Root Directory** যেন `./` থাকে সেটা দেখে **Deploy** চাপুন। এরপর `main`-এ প্রতিটি পুশে সাইট নিজে থেকে আপডেট হবে।

### টেলিগ্রাম বট

[@BotFather](https://t.me/BotFather) থেকে টোকেন নিয়ে প্রজেক্ট ফোল্ডারে `.env` নামে একটি ফাইল বানান:

```env
BOT_TOKEN=your_token_here
```

তারপর চালান:

```bash
pip install "python-telegram-bot>=20,<23"
python TangailBot/bot.py
```

টেলিগ্রাম বটে এখন মূল মেনু চালু আছে। বিস্তারিত তথ্য ধাপে ধাপে যোগ করা হবে। টোকেন কখনো GitHub-এ আপলোড করবেন না।

## প্রজেক্টের গঠন

```text
index.html        ওয়েবসাইটের মূল পেজ
app.js            সার্চ, ভাষা, পপআপ ও সেকশন
bot.js            AI বন্ধ থাকলে সাইটের তথ্য থেকে উত্তর
data.js           টাঙ্গাইলের সব তথ্য (বাংলা ও ইংরেজি)
style.css         ডিজাইন
tailwind.css      তৈরি করা CSS। ক্লাস বদলালে চালান: npm install, তারপর npm run build:css
images/           ছবি
chat.js           চ্যাট উইন্ডো
api/chat.mjs      AI চ্যাটের সার্ভার কোড (Vercel Function)
api/jobs.mjs      বিডিজবস ও টেলিটক থেকে চলমান চাকরির তালিকা (Vercel Function)
serve.js          লোকাল সার্ভার (Node.js)
serve.py          লোকাল সার্ভার (Python)
vercel.json       Vercel হোস্টিং সেটিংস
run_website.bat   Windows-এ এক ক্লিকে চালু
TangailBot/       টেলিগ্রাম বট
```

**প্রযুক্তি:** HTML, JavaScript, Tailwind CSS, Lucide Icons, Python

**ছবির উৎস:** বিখ্যাত ব্যক্তিদের ছবি Wikimedia Commons থেকে, লাইসেন্স ও লিংক বিস্তারিত প্যানেলে দেওয়া আছে। রণদা প্রসাদ সাহা ও ইব্রাহীম খাঁর ছবি সংগৃহীত। জেলা প্রশাসকের কার্যালয়ের ছবি [tangail.gov.bd](https://tangail.gov.bd) থেকে।

---

## English

T-Tangail Info is a bilingual (Bangla and English) website about Tangail District, Bangladesh. It brings together:

- Profiles of all 12 upazilas, tourist attractions and travel information
- The district's four GI products and its famous sweet shops
- A directory of the Deputy Commissioner's Office and emergency contacts
- Education, notable people, Census 2022 figures and a job list that updates itself
- Links to Tangail Facebook pages, groups, newspapers and news portals
- Live search, dark mode and a question-and-answer bot that replies from the site's own data

To run it, open `index.html` in a browser, or run `node serve.js` and visit `http://localhost:5050`. The Telegram bot in `TangailBot/` needs a `BOT_TOKEN` in a `.env` file; its main menu works today and detailed content is still being added.

---

## তথ্য সম্পর্কে সতর্কতা

এটি সরকারি ওয়েবসাইট নয়। ফোন নম্বর, নিয়োগ ও প্রশাসনিক তথ্য ব্যবহারের আগে অফিসিয়াল উৎস থেকে যাচাই করুন। জরুরি প্রয়োজনে **৯৯৯**-এ কল করুন।

*This is not a government website. Please verify important information with official sources.*

## তথ্যের উৎস

- **থানা ও জেলা পুলিশ:** [জেলা পুলিশ, টাঙ্গাইল](https://tangail.police.gov.bd/content/14.html)
- **ফায়ার সার্ভিস:** [ফায়ার সার্ভিস ও সিভিল ডিফেন্স অধিদপ্তর](https://fireservice.gov.bd/)
- **কুমুদিনী হাসপাতাল:** [kumudinihospital.org.bd](https://kumudinihospital.org.bd/index.php?Page=ContactKH)
- **জনসংখ্যা:** জনশুমারি ও গৃহগণনা ২০২২, বাংলাদেশ পরিসংখ্যান ব্যুরো

যোগাযোগ নম্বরগুলো সর্বশেষ দেখা হয়েছে ডিসেম্বর ২০২৬-এ।

## যোগাযোগ

তৈরি করেছেন [**Binoy Sarker**](https://binoy2003.github.io/master_folio/)। ভুল তথ্য সংশোধন বা নতুন তথ্য যোগ করতে [একটি Issue খুলুন](https://github.com/Binoy2003/T-Tangail-Info/issues)।

© ২০২৬ T-Tangail Info. সর্বস্বত্ব সংরক্ষিত।
