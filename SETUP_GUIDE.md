# 🚀 راهنمای راه‌اندازی Netrain Cybersphere

## پیش‌نیازها

- Node.js نسخه 16 یا بالاتر
- npm یا yarn
- یک ربات تلگرام (دریافت توکن از [@BotFather](https://t.me/BotFather))

## مراحل نصب

### 1. کلون کردن پروژه

```bash
git clone https://github.com/Xymetron/demo-repository.git
cd demo-repository
```

### 2. نصب وابستگی‌ها

```bash
npm install
```

### 3. تنظیم متغیرهای محیطی

یک فایل `.env` در ریشه پروژه ایجاد کنید:

```bash
cp .env.example .env
```

سپس فایل `.env` را ویرایش کرده و توکن ربات خود را وارد کنید:

```env
BOT_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
```

### 4. دریافت توکن ربات از تلگرام

1. در تلگرام به [@BotFather](https://t.me/BotFather) پیام دهید
2. دستور `/newbot` را ارسال کنید
3. نام نمایشی ربات را وارد کنید
4. نام کاربری ربات را وارد کنید (باید با `bot` تمام شود)
5. توکن دریافت شده را در فایل `.env` قرار دهید

### 5. راه‌اندازی ربات

#### حالت عادی:
```bash
npm start
```

#### حالت توسعه (با auto-reload):
```bash
npm run dev
```

## 📋 دستورات ربات

| دستور | توضیحات |
|-------|---------|
| `/start` | شروع بازی و ثبت‌نام اولیه |
| `/profile` | مشاهده پروفایل کاربری |
| `/status` | آمار کلی بازی |
| `/create_country [نام]` | ایجاد کشور جدید |
| `/join_country [نام]` | پیوستن به کشور موجود |
| `/hospital` | خدمات بیمارستانی |
| `/organizations` | مشاهده سازمان‌های بین‌المللی |
| `/help` | نمایش راهنما |

## 🏗️ ساختار پروژه

```
/workspace
├── core/                   # هسته مرکزی بازی
│   ├── models/            # مدل‌های داده
│   │   ├── User.js        # مدل کاربر
│   │   ├── Country.js     # مدل کشور
│   │   ├── Organization.js # مدل سازمان‌های بین‌المللی
│   │   ├── Family.js      # مدل خانواده
│   │   ├── Company.js     # مدل شرکت‌ها
│   │   └── School.js      # مدل مدارس
│   └── services/          # سرویس‌ها
│       └── GameStateManager.js # مدیریت وضعیت بازی
├── bot/                    # ماژول‌های ربات تلگرام
│   ├── handlers/          # مدیریت دستورات
│   │   └── BotHandler.js
│   └── keyboards/         # کیبوردها
│       └── index.js
├── data/                   # داده‌های ذخیره شده
│   └── json/              # فایل‌های JSON
├── .env.example           # نمونه فایل محیطی
├── index.js               # نقطه ورود
├── package.json           # وابستگی‌ها
└── README.md              # مستندات اصلی
```

## 🔧 پیکربندی پیشرفته

### تغییر مسیر ذخیره داده‌ها

در فایل `index.js` می‌توانید مسیر ذخیره داده‌ها را تغییر دهید:

```javascript
const gameState = new GameStateManager('./custom/data/path');
```

### تغییر فاصله ذخیره خودکار

```javascript
gameState.startAutoSave(10 * 60 * 1000); // ذخیره هر 10 دقیقه
```

### استفاده از Webhook به جای Long Polling

برای استقرار در سرور تولید، از webhook استفاده کنید:

```javascript
const { Telegraf } = require('telegraf');
const express = require('express');
const app = express();

const bot = new Telegraf(process.env.BOT_TOKEN);

// Set webhook
bot.telegram.setWebhook('https://your-domain.com/webhook');

// Express route for webhook
app.post('/webhook', (req, res) => {
  bot.handleUpdate(req.body, res);
});

app.listen(process.env.PORT || 3000);
```

## 🎮 ویژگی‌های بازی

### سیستم کاربران
- تولد، مرگ و تولد مجدد
- سلامت، سن و جنسیت
- موجودی مالی و شغل
- وضعیت سیاسی و شهروندی
- خانواده و ازدواج
- مسیرهای قدرت (جادو، تکنولوژی، هنرهای رزمی)

### سیستم کشورها
- 6 ایدئولوژی مختلف (دموکراسی، پادشاهی، کمونیسم، فاشیسم، تئوکراسی، آنارشی)
- سیستم مالیاتی و خزانه
- ارتش و جنگ
- قوانین و حکومت

### سازمان‌های بین‌المللی
- سازمان ملل متحد
- آژانس انرژی اتمی
- اینترپل
- صندوق بین‌المللی پول
- سازمان بهداشت جهانی
- سازمان حمایت از کودکان

### سیستم اقتصادی
- شرکت‌های خصوصی، دولتی، تعاونی و چندملیتی
- استخدام و اخراج کارمندان
- تولید و فروش محصولات
- پرداخت مالیات

### سیستم آموزشی
- مدارس جادوگری
- دانشگاه‌های تکنولوژی
- آکادمی‌های هنرهای رزمی
- مراکز کشف استعداد ذاتی

## 🐛 رفع مشکل

### ربات شروع نمی‌شود
- بررسی کنید توکن ربات در فایل `.env` صحیح است
- اتصال اینترنت را بررسی کنید
- لاگ‌های خطا را مطالعه کنید

### داده‌ها ذخیره نمی‌شوند
- مطمئن شوید پوشه `data/json` وجود دارد
- دسترسی نوشتن به پوشه را بررسی کنید

### خطای وابستگی‌ها
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📞 پشتیبانی

برای گزارش باگ یا درخواست ویژگی جدید، از [Issues](https://github.com/Xymetron/demo-repository/issues) استفاده کنید.

## 📝 مجوز

این پروژه تحت مجوز MIT منتشر شده است.
