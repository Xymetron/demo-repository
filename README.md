# 🌐 Netrain Cybersphere | نت‌رین سایبراسفیر

<div dir="rtl">

## 📖 درباره پروژه | About the Project

**Netrain Cybersphere** یک ربات تلگرام پیشرفته برای شبیه‌سازی چندجهانی (Multiverse) با سیستم‌های سیاسی و اجتماعی پیچیده است. این پروژه به کاربران اجازه می‌دهد تا در یک دنیای مجازی تعامل کنند، کشورها را مدیریت کنند، خانواده‌ها بسازند و سازمان‌های مختلف ایجاد نمایند.

**Netrain Cybersphere** is an advanced Telegram bot for multiverse simulation with complex political and social systems. This project allows users to interact in a virtual world, manage countries, build families, and create various organizations.

---

## ✨ ویژگی‌های کلیدی | Key Features

- 🤖 **ربات تلگرام هوشمند** - Smart Telegram Bot
- 🌍 **سیستم مدیریت کشورها** - Country Management System
- 👨‍👩‍👧‍👦 **سیستم خانواده و سلسله مراتب** - Family & Hierarchy System
- 🏛️ **سازمان‌های متنوع** - Diverse Organizations
- 💾 **ذخیره‌سازی خودکار وضعیت** - Auto-save State Management
- 🎮 **شبیه‌سازی زنده جهان‌های موازی** - Live Parallel Worlds Simulation
- ⚔️ **سیستم نبرد و رقابت** - Battle & Competition System
- 🏥 **بیمارستان‌ها، زندان‌ها، پرورشگاه‌ها** - Hospitals, Prisons, Orphanages

---

## 🚀 شروع سریع | Quick Start

### پیش‌نیازها | Prerequisites

- Node.js >= 16.x
- npm یا yarn
- توکن تلگرام (Telegram Bot Token)

```bash
# بررسی نسخه Node.js
node --version

# بررسی نسخه npm
npm --version
```

### نصب | Installation

```bash
# کلون کردن ریپوزیتوری
git clone https://github.com/your-username/netrain-cybersphere.git
cd netrain-cybersphere

# نصب وابستگی‌ها
npm install
```

### تنظیمات محیطی | Environment Setup

یک فایل `.env` در ریشه پروژه ایجاد کنید:

Create a `.env` file in the project root:

```env
BOT_TOKEN=your_telegram_bot_token_here
```

> ⚠️ **توجه:** هرگز فایل `.env` را در گیت کامیت نکنید. این فایل در `.gitignore` قرار دارد.
> 
> **Warning:** Never commit the `.env` file to git. It's already included in `.gitignore`.

### اجرای پروژه | Running the Project

```bash
# حالت توسعه (با auto-reload)
npm run dev

# حالت تولید
npm start
```

---

## 📁 ساختار پروژه | Project Structure

```
netrain-cybersphere/
├── bot/                      # ماژول‌های ربات تلگرام
│   ├── handlers/             # هندلرهای پیام و دستورات
│   │   └── BotHandler.js     # مدیریت اصلی رویدادهای ربات
│   └── keyboards/            # کیبوردهای شیشه‌ای و منوها
│       └── index.js          # تعریف دکمه‌ها و منوها
│
├── core/                     # هسته اصلی سیستم
│   ├── models/               # مدل‌های داده
│   │   ├── User.js           # مدل کاربر
│   │   ├── Family.js         # مدل خانواده
│   │   ├── Country.js        # مدل کشور
│   │   └── Organization.js   # مدل سازمان
│   └── services/             # سرویس‌های اصلی
│       └── GameStateManager.js  # مدیریت وضعیت بازی
│
├── data/                     # داده‌های ذخیره شده
│   └── json/                 # فایل‌های JSON
│       ├── users.json        # اطلاعات کاربران
│       ├── families.json     # اطلاعات خانواده‌ها
│       ├── countries.json    # اطلاعات کشورها
│       ├── organizations.json# اطلاعات سازمان‌ها
│       └── ...               # سایر داده‌ها
│
├── .env                      # متغیرهای محیطی (ایجاد توسط شما)
├── .gitignore                # فایل‌های نادیده گرفته شده توسط گیت
├── index.js                  # نقطه ورود اصلی برنامه
├── package.json              # وابستگی‌ها و اسکریپت‌ها
└── README.md                 # همین فایل
```

---

## 🔧 معماری سیستم | System Architecture

### ۱. مدیریت وضعیت بازی | Game State Management

کلاس `GameStateManager` مسئولیت مدیریت کامل وضعیت بازی را بر عهده دارد:

- بارگذاری داده‌ها از فایل‌های JSON
- ذخیره‌سازی خودکار هر ۵ دقیقه
- مدیریت چرخه حیات موجودیت‌ها
- هماهنگی بین ماژول‌های مختلف

### ۲. مدل‌های داده | Data Models

#### User (کاربر)
- اطلاعات پایه کاربر تلگرام
- موقعیت در سلسله مراتب
- دارایی‌ها و امتیازات

#### Family (خانواده)
- ساختار سلسله مراتبی
- اعضای خانواده
- روابط خانوادگی

#### Country (کشور)
- نام و مشخصات کشور
- جمعیت و قلمرو
- سیاست‌ها و قوانین

#### Organization (سازمان)
- انواع سازمان‌ها (بیمارستان، زندان، پرورشگاه، etc.)
- کارمندان و مدیران
- خدمات و فعالیت‌ها

### ۳. هندلرهای ربات | Bot Handlers

ماژول `BotHandler` تمام تعاملات کاربر با ربات را مدیریت می‌کند:

- دستورات متنی (/start, /help, /profile, etc.)
- پاسخ به دکمه‌های کیبورد
- مدیریت خطاها و استثناها

---

## 📊 پایگاه داده | Database

در حال حاضر از فایل‌های JSON برای ذخیره‌سازی استفاده می‌شود:

| فایل | توضیحات |
|------|---------|
| `users.json` | اطلاعات کاربران |
| `families.json` | ساختار خانواده‌ها |
| `countries.json` | داده‌های کشورها |
| `organizations.json` | لیست سازمان‌ها |
| `battles.json` | تاریخچه نبردها |
| `courts.json` | سیستم قضایی |
| `heroes.json` | قهرمانان |
| `hospitals.json` | بیمارستان‌ها |
| `prisons.json` | زندان‌ها |
| `orphanages.json` | پرورشگاه‌ها |
| `worlds.json` | جهان‌های موازی |
| `groupCountries.json` | کشورهای گروهی |
| `groupMap.json` | نقشه گروهی |

> 💡 **پیشنهاد:** برای پروژه‌های بزرگ‌تر، مهاجرت به پایگاه داده‌هایی مانند MongoDB یا PostgreSQL توصیه می‌شود.

---

## 🛠️ توسعه | Development

### افزودن قابلیت جدید | Adding New Features

1. **مدل جدید:** در پوشه `core/models/` ایجاد کنید
2. **سرویس جدید:** در پوشه `core/services/` اضافه کنید
3. **هندلر جدید:** در `bot/handlers/BotHandler.js` ثبت کنید
4. **کیبورد جدید:** در `bot/keyboards/index.js` تعریف کنید

### دیباگ کردن | Debugging

```bash
# اجرای با لاگ‌های مفصل
DEBUG=* npm run dev

# مشاهده لاگ‌های ربات
tail -f *.log
```

### تست کردن | Testing

```bash
# اجرای تست‌ها (در صورت وجود)
npm test
```

---

## 🔐 امنیت | Security

### بهترین روش‌ها | Best Practices

- ✅ هرگز توکن ربات را در کد سخت‌کد نکنید
- ✅ از `.env` برای متغیرهای حساس استفاده کنید
- ✅ فایل `.env` را در گیت آپلود نکنید
- ✅ دسترسی‌های ربات را محدود کنید
- ✅ ورودی‌های کاربر را اعتبارسنجی کنید

---

## 🤝 مشارکت | Contributing

ما از مشارکت شما استقبال می‌کنیم! برای مشارکت:

1. Fork پروژه
2. Branch جدید بسازید (`git checkout -b feature/AmazingFeature`)
3. تغییرات خود را کامیت کنید (`git commit -m 'Add some AmazingFeature'`)
4. Push به branch (`git push origin feature/AmazingFeature`)
5. Pull Request باز کنید

### راهنمای مشارکت | Contribution Guidelines

- کد تمیز و خوانا بنویسید
- از کامنت‌های مناسب استفاده کنید
- تست‌های لازم را اضافه کنید
- مستندات را به‌روز نگه دارید

---

## 📝 لایسنس | License

این پروژه تحت لایسنس MIT توزیع می‌شود. جزئیات بیشتر را در فایل [LICENSE](LICENSE) ببینید.

This project is distributed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## 📞 تماس | Contact

- **Email:** your-email@example.com
- **Telegram:** @your_telegram_handle
- **Website:** your-website.com

---

## 🙏 قدردانی | Acknowledgments

- از کتابخانه [Telegraf](https://telegraf.js.org/) برای ساخت ربات تلگرام استفاده شده است
- الهام‌گرفته از سیستم‌های شبیه‌سازی چندجهانی
- با تشکر از تمام contributors

---

## 📈 وضعیت پروژه | Project Status

- ✅ **نسخه فعلی:** 2.0.0
- 🟢 **وضعیت:** فعال - Active Development
- 🔄 **آخرین به‌روزرسانی:** 2024

### نقشه راه | Roadmap

- [ ] مهاجرت به پایگاه داده MongoDB
- [ ] افزودن رابط وب (Web Dashboard)
- [ ] سیستم اقتصاد پیشرفته
- [ ] رویدادهای فصلی و مسابقات
- [ ] پشتیبانی از چند زبان
- [ ] API عمومی برای توسعه‌دهندگان

---

<div align="center">

**ساخته شده با ❤️ توسط تیم Netrain**

Made with ❤️ by the Netrain Team

⭐ اگر این پروژه برایتان مفید بود، ستاره دهید!

</div>

</div>
