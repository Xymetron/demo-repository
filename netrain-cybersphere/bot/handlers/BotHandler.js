/**
 * Main Bot Handler - Handles all Telegram bot interactions
 */

const { Telegraf, Markup } = require('telegraf');
const User = require('../../core/models/User');
const Country = require('../../core/models/Country');
const InternationalOrganization = require('../../core/models/Organization');
const Family = require('../../core/models/Family');
const { getGameStateManager } = require('../../core/services/GameStateManager');
const keyboards = require('../keyboards');

class BotHandler {
  constructor(token) {
    this.bot = new Telegraf(token);
    this.db = getGameStateManager();
    this.setupBot();
  }

  setupBot() {
    // Start command
    this.bot.start(async (ctx) => {
      await this.handleStart(ctx);
    });

    // Help command
    this.bot.command('help', async (ctx) => {
      await this.handleHelp(ctx);
    });

    // Menu command
    this.bot.command('menu', async (ctx) => {
      await this.showMainMenu(ctx);
    });

    // Handle text messages (menu buttons)
    this.bot.hears('👤 پروفایل', async (ctx) => {
      await this.handleProfile(ctx);
    });

    this.bot.hears('🏥 بیمارستان', async (ctx) => {
      await this.handleHospital(ctx);
    });

    this.bot.hears('💼 شغل', async (ctx) => {
      await this.handleJob(ctx);
    });

    this.bot.hears('🏦 بانک', async (ctx) => {
      await this.handleBank(ctx);
    });

    this.bot.hears('👨‍👩‍👧‍👦 خانواده', async (ctx) => {
      await this.handleFamily(ctx);
    });

    this.bot.hears('🏛️ کشور', async (ctx) => {
      await this.handleCountry(ctx);
    });

    this.bot.hears('⚖️ دادگاه', async (ctx) => {
      await this.handleCourt(ctx);
    });

    this.bot.hears('🌍 سازمان‌ها', async (ctx) => {
      await this.handleOrganizations(ctx);
    });

    this.bot.hears('⚔️ نبرد', async (ctx) => {
      await this.handleBattle(ctx);
    });

    this.bot.hears('🦸 قهرمانان', async (ctx) => {
      await this.handleHeroes(ctx);
    });

    this.bot.hears('🔄 تولد مجدد', async (ctx) => {
      await this.handleRebirth(ctx);
    });

    this.bot.hears('❓ راهنما', async (ctx) => {
      await this.handleHelp(ctx);
    });

    // Callback query handler
    this.bot.on('callback_query', async (ctx) => {
      await this.handleCallback(ctx);
    });

    // Error handling
    this.bot.catch((err, ctx) => {
      console.error('Bot error:', err);
      if (ctx && ctx.reply) {
        ctx.reply('❌ خطایی رخ داد. لطفاً دوباره تلاش کنید.');
      }
    });
  }

  async handleStart(ctx) {
    const telegramId = ctx.from.id;
    const username = ctx.from.username || ctx.from.first_name;

    let user = this.db.getUser(telegramId);

    if (!user) {
      // New user - must be born into the game
      user = new User(telegramId, username);
      this.db.addUser(user);

      await ctx.reply(
        `👋 به نت‌رین سایبراسفیر خوش آمدید!\n\n` +
        `شما وارد یک شبیه‌سازی چندجهانی شده‌اید.\n` +
        `از آنجا که جدید هستید، به عنوان یک نوزاد شروع می‌کنید.\n\n` +
        `لطفاً یکی را انتخاب کنید:\n` +
        `1️⃣ پیوستن به خانواده موجود\n` +
        `2️⃣ رفتن به پرورشگاه\n` +
        `3️⃣ ایجاد کشور جدید (اگر اولین نفر هستید)`,
        keyboards.mainMenuKeyboard
      );

      // Set pending action for birth choice
      this.db.setPendingAction(telegramId, { type: 'birth_choice' });
    } else {
      user.lastLogin = Date.now();
      await ctx.reply(
        `👋 خوش آمدی، ${user.username}!\n\n` +
        `وضعیت: ${user.status}\n` +
        `سلامتی: ${user.health}\n` +
        `ثروت: ${user.wealth} سکه`,
        keyboards.mainMenuKeyboard
      );
    }
  }

  async handleHelp(ctx) {
    await ctx.reply(
      `📚 راهنمای دستورات:\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `/start - شروع بازی\n` +
      `/menu - نمایش منوی اصلی\n` +
      `/status - بررسی وضعیت\n` +
      `/help - نمایش این راهنما\n\n` +
      `همچنین می‌توانید از دکمه‌های منو استفاده کنید.`,
      keyboards.mainMenuKeyboard
    );
  }

  async showMainMenu(ctx) {
    await ctx.reply(
      `🎮 منوی اصلی نت‌رین سایبراسفیر\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `یک گزینه را انتخاب کنید:`,
      keyboards.mainMenuKeyboard
    );
  }

  async handleProfile(ctx) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user) {
      await ctx.reply('❌ ابتدا باید بازی را شروع کنید. از /start استفاده کنید.');
      return;
    }

    const country = user.countryId ? this.db.getCountry(user.countryId) : null;
    const family = user.familyId ? this.db.getFamily(user.familyId) : null;

    await ctx.reply(
      `📊 وضعیت کامل شما:\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `👤 نام: ${user.username}\n` +
      `❤️ سلامتی: ${user.health}/100\n` +
      `💰 ثروت: ${user.wealth} سکه\n` +
      `🎂 سن: ${user.age} سال\n` +
      `💼 شغل: ${user.job || 'بیکار'}\n` +
      `🎭 نقش: ${user.role}\n` +
      `☠️ وضعیت حیات: ${user.isAlive ? '✅ زنده' : '❌ مرده'}\n` +
      `✨ قدرت: ${user.power}\n` +
      `🔮 نوع قدرت: ${user.powerType || 'ندارد'}\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `🏛️ کشور: ${country ? country.name : 'ندارد'}\n` +
      `👨‍👩‍👧‍👦 خانواده: ${family ? `دارد (${family.getMemberCount()} عضو)` : 'ندارد'}\n` +
      `━━━━━━━━━━━━━━━━`,
      keyboards.profileMenu
    );
  }

  async handleHospital(ctx) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user || !user.countryId) {
      await ctx.reply('❌ ابتدا باید به یک کشور بپیوندید.');
      return;
    }

    await ctx.reply(
      `🏥 خدمات بیمارستانی\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `انتخاب کنید:\n\n` +
      `🏥 بیمارستان دولتی\n` +
      `   • درمان رایگان\n` +
      `   • زمان انتظار: 5 دقیقه\n\n` +
      `💎 بیمارستان خصوصی\n` +
      `   • درمان فوری\n` +
      `   • هزینه: 1000 سکه`,
      keyboards.hospitalMenu
    );
  }

  async handleJob(ctx) {
    await ctx.reply(
      `💼 بازار کار\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `انتخاب کنید:`,
      keyboards.jobMenu
    );
  }

  async handleBank(ctx) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user) {
      await ctx.reply('❌ ابتدا باید بازی را شروع کنید.');
      return;
    }

    await ctx.reply(
      `🏦 خدمات بانکی\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `موجودی شما: ${user.wealth} سکه\n\n` +
      `انتخاب کنید:`,
      keyboards.bankMenu
    );
  }

  async handleFamily(ctx) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user) {
      await ctx.reply('❌ ابتدا باید بازی را شروع کنید.');
      return;
    }

    const family = user.familyId ? this.db.getFamily(user.familyId) : null;

    let message = `👨‍👩‍👧‍👦 مدیریت خانواده\n━━━━━━━━━━━━━━━━\n`;
    
    if (family) {
      message += `وضعیت فعلی:\n`;
      message += `• تعداد والدین: ${family.parents.length}\n`;
      message += `• تعداد فرزندان: ${family.children.length}\n`;
      message += `• ثروت خانواده: ${family.wealth} سکه\n\n`;
    } else {
      message += `شما هنوز خانواده‌ای ندارید.\n\n`;
    }

    message += `انتخاب کنید:`;

    await ctx.reply(message, keyboards.familyMenu);
  }

  async handleCountry(ctx) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user) {
      await ctx.reply('❌ ابتدا باید بازی را شروع کنید.');
      return;
    }

    if (!user.countryId) {
      await ctx.reply(
        `🏛️ شما متعلق به هیچ کشوری نیستید.\n\n` +
        `می‌توانید:\n` +
        `• یک کشور جدید ایجاد کنید\n` +
        `• یا منتظر بمانید تا کسی شما را دعوت کند`,
        keyboards.countryCreationKeyboard
      );
      return;
    }

    const country = this.db.getCountry(user.countryId);

    if (!country) {
      await ctx.reply('❌ اطلاعات کشور یافت نشد.');
      return;
    }

    await ctx.reply(
      `🏛️ اطلاعات کشور\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `📛 نام: ${country.name}\n` +
      `💱 واحد پول: ${country.currency}\n` +
      `💰 خزانه: ${country.treasury} سکه\n` +
      `👥 جمعیت: ${country.getCitizenCount()} نفر\n` +
      `🏛️ نظام حکومتی: ${country.government.type}\n` +
      `🤝 متحدان: ${country.allies.length}\n` +
      `⚔️ دشمنان: ${country.enemies.length}\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `انتخاب کنید:`,
      keyboards.countryMenu
    );
  }

  async handleCourt(ctx) {
    await ctx.reply(
      `⚖️ سیستم قضایی\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `انتخاب کنید:`,
      keyboards.courtMenu
    );
  }

  async handleOrganizations(ctx) {
    const orgs = this.db.getAllOrganizations();

    if (orgs.length === 0) {
      await ctx.reply(
        `🌍 هنوز هیچ سازمان بین‌المللی وجود ندارد.\n\n` +
        `سازمان‌های قابل ایجاد:\n` +
        `• سازمان ملل متحد\n` +
        `• آژانس بین‌المللی انرژی اتمی\n` +
        `• اینترپل\n\n` +
        `برای ایجاد نیاز به حمایت کشورها دارید.`
      );
      return;
    }

    let message = `🌍 سازمان‌های بین‌المللی\n━━━━━━━━━━━━━━━━\n\n`;
    
    orgs.forEach(org => {
      message += `🏛️ ${org.name}\n`;
      message += `   اعضای: ${org.members.length}\n`;
      message += `   رئیس: ${org.president ? 'دارد' : 'ندارد'}\n`;
      message += `   کمک‌ها: ${org.getTotalDonations()} سکه\n\n`;
    });

    await ctx.reply(message, keyboards.organizationsMenu);
  }

  async handleBattle(ctx) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user || !user.isAlive) {
      await ctx.reply('❌ شما نمی‌توانید بجنگید (مرده‌اید یا بازی را شروع نکرده‌اید).');
      return;
    }

    await ctx.reply(
      `⚔️ سیستم نبرد\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `⚠️ هشدار: نبرد ممکن است منجر به آسیب یا مرگ شود!\n\n` +
      `قدرت شما: ${user.power}\n` +
      `سلامتی: ${user.health}\n\n` +
      `انتخاب کنید:`,
      keyboards.battleMenu
    );
  }

  async handleHeroes(ctx) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user) {
      await ctx.reply('❌ ابتدا باید بازی را شروع کنید.');
      return;
    }

    await ctx.reply(
      `🦸 سیستم قهرمانان و شرورها\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `قدرت فعلی شما: ${user.power}\n` +
      `نوع قدرت: ${user.powerType || 'تعریف نشده'}\n\n` +
      `برای کسب قدرت، یکی از مسیرها را انتخاب کنید:\n\n` +
      `🎓 مدرسه جادوگری - قدرت‌های ماورایی\n` +
      `🔬 دانشگاه علوم - فناوری پیشرفته\n\n` +
      `انتخاب کنید:`,
      keyboards.heroMenu
    );
  }

  async handleRebirth(ctx) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user) {
      await ctx.reply('❌ ابتدا باید بازی را شروع کنید.');
      return;
    }

    if (user.isAlive) {
      await ctx.reply(
        `❌ شما هنوز زنده هستید!\n\n` +
        `تولد مجدد فقط پس از مرگ امکان‌پذیر است.\n` +
        `هزینه: 1000 سکه`
      );
      return;
    }

    await ctx.reply(
      `🔄 تولد مجدد\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `آیا مطمئن هستید که می‌خواهید دوباره متولد شوید؟\n\n` +
      `• تمام ثروت شما از بین می‌رود\n` +
      `• سن شما به 0 بازمی‌گردد\n` +
      `• سلامتی کامل می‌شود\n` +
      `• هزینه: 1000 سکه`,
      keyboards.rebirthMenu
    );
  }

  async handleCallback(ctx) {
    const data = ctx.callbackQuery.data;
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    // Edit message to remove keyboard (prevent spam)
    try {
      await ctx.editMessageReplyMarkup({ inline_keyboard: [] });
    } catch (e) {
      // Message might be too old to edit
    }

    switch (data) {
      case 'back_main':
        await this.showMainMenu(ctx);
        break;

      case 'status_full':
        await this.handleProfile(ctx);
        break;

      case 'hospital_public':
        await this.handleHospitalPublic(ctx);
        break;

      case 'hospital_private':
        await this.handleHospitalPrivate(ctx);
        break;

      case 'job_search':
        await ctx.reply('🔍 در حال جستجوی شغل... (به زودی)');
        break;

      case 'job_list':
        await ctx.reply('💼 لیست مشاغل:\n• کارگر (100 سکه/روز)\n• معلم (300 سکه/روز)\n• پزشک (800 سکه/روز)\n• مهندس (600 سکه/روز)\n• تاجر (متغیر)\n\n(به زودی قابل انتخاب)');
        break;

      case 'bank_balance':
        if (user) {
          await ctx.reply(`💰 موجودی شما: ${user.wealth} سکه`);
        }
        break;

      case 'family_members':
        await this.handleFamily(ctx);
        break;

      case 'family_marriage':
        await ctx.reply('💍 سیستم ازدواج:\nبرای ازدواج نیاز به پیدا کردن همسر مناسب دارید.\n(به زودی)');
        break;

      case 'family_child':
        await ctx.reply('👶 سیستم بچه‌دار شدن:\nوالدین می‌توانند درخواست فرزند دهند.\nکودکان تصادفی به خانواده‌ها اختصاص می‌یابند.\n(به زودی)');
        break;

      case 'family_orphanage':
        await this.handleOrphanage(ctx);
        break;

      case 'country_info':
        await this.handleCountry(ctx);
        break;

      case 'country_government':
        await ctx.reply('👑 سیستم حکومتی:\n• انتخابات ریاست جمهوری\n• انتصاب وزیران\n• تعیین بودجه\n(به زودی)');
        break;

      case 'country_create':
        await this.handleCreateCountry(ctx);
        break;

      case 'country_list':
        await this.handleListCountries(ctx);
        break;

      case 'court_complaint':
        await ctx.reply('⚖️ برای ثبت شکایت، نام متهم و دلیل شکایت را بنویسید.\n(به زودی)');
        break;

      case 'court_bail':
        await ctx.reply('💰 پرداخت وثیقه:\nمبلغ وثیقه را وارد کنید.\n(به زودی)');
        break;

      case 'org_un':
        await this.handleOrgDetail(ctx, 'سازمان ملل متحد');
        break;

      case 'org_iaea':
        await this.handleOrgDetail(ctx, 'آژانس بین‌المللی انرژی اتمی');
        break;

      case 'org_interpol':
        await this.handleOrgDetail(ctx, 'اینترپل');
        break;

      case 'org_donate':
        await ctx.reply('💰 کمک مالی به سازمان‌ها:\nنام سازمان و مبلغ را وارد کنید.\n(به زودی)');
        break;

      case 'battle_player':
        await ctx.reply('⚔️ حمله به بازیکن:\nنام بازیکن هدف را وارد کنید.\n⚠️ هشدار: این عمل ممکن است عواقب قانونی داشته باشد!\n(به زودی)');
        break;

      case 'battle_assassinate':
        await ctx.reply('🗡️ ترور:\n⚠️ هشدار: این عمل بسیار خطرناک است!\nدر صورت شکست، ممکن است کشته شوید.\n(به زودی)');
        break;

      case 'hero_magic':
        await this.handleChoosePowerPath(ctx, 'magic');
        break;

      case 'hero_science':
        await this.handleChoosePowerPath(ctx, 'science');
        break;

      case 'rebirth_confirm':
        await this.handleRebirthConfirm(ctx);
        break;

      case 'confirm_yes':
        await this.handleConfirmation(ctx, true);
        break;

      case 'confirm_no':
        await this.handleConfirmation(ctx, false);
        break;

      default:
        await ctx.answerCbQuery('این گزینه هنوز فعال نیست');
    }
  }

  async handleHospitalPublic(ctx) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user) return;

    if (user.health >= 100) {
      await ctx.reply('✅ شما سالم هستید و نیازی به درمان ندارید.');
      return;
    }

    await ctx.reply(
      `🏥 بیمارستان دولتی\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `درخواست درمان شما ثبت شد.\n` +
      `زمان انتظار تخمینی: 5 دقیقه\n\n` +
      `وضعیت فعلی: ⏳ در صف انتظار`
    );

    // Simulate treatment after delay
    setTimeout(() => {
      const updatedUser = this.db.getUser(telegramId);
      if (updatedUser) {
        updatedUser.health = 100;
        updatedUser.status = 'healthy';
        ctx.telegram.sendMessage(telegramId, '✅ درمان شما انجام شد. سلامتی کامل بازگردانده شد.');
      }
    }, 5000);
  }

  async handleHospitalPrivate(ctx) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user) return;

    if (user.health >= 100) {
      await ctx.reply('✅ شما سالم هستید و نیازی به درمان ندارید.');
      return;
    }

    if (!user.canAfford(1000)) {
      await ctx.reply('❌ موجودی کافی نیست. هزینه درمان: 1000 سکه');
      return;
    }

    user.removeWealth(1000);
    user.health = 100;
    user.status = 'healthy';

    await ctx.reply(
      `💎 بیمارستان خصوصی\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `✅ درمان فوری انجام شد!\n` +
      `هزینه: 1000 سکه\n` +
      `سلامتی: ${user.health}/100`
    );
  }

  async handleCreateCountry(ctx) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user) return;

    // Check if user already has a country
    if (user.countryId) {
      await ctx.reply('❌ شما قبلاً متعلق به یک کشور هستید.');
      return;
    }

    await ctx.reply(
      `🏛️ ایجاد کشور جدید\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `لطفاً نام کشور خود را بنویسید:\n\n` +
      `(مثال: ایران، آمریکا، فرانسه...)`
    );

    this.db.setPendingAction(telegramId, { type: 'create_country' });
  }

  async handleListCountries(ctx) {
    const countries = this.db.getAllCountries();

    if (countries.length === 0) {
      await ctx.reply('🏛️ هنوز هیچ کشوری ایجاد نشده است.\nاولین کشور را شما ایجاد کنید!');
      return;
    }

    let message = `🏛️ لیست کشورها\n━━━━━━━━━━━━━━━━\n\n`;
    
    countries.forEach((country, index) => {
      message += `${index + 1}. ${country.name}\n`;
      message += `   جمعیت: ${country.getCitizenCount()}\n`;
      message += `   خزانه: ${country.treasury}\n\n`;
    });

    await ctx.reply(message);
  }

  async handleOrphanage(ctx) {
    await ctx.reply(
      `🏠 پرورشگاه\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `کودکان بی‌سرپرست از منابع زیر تأمین می‌شوند:\n\n` +
      `1️⃣ بیت‌المال دولت\n` +
      `2️⃣ خیرین\n` +
      `3️⃣ کمک‌های مردمی\n` +
      `4️⃣ مالیات ویژه\n` +
      `5️⃣ شرکت‌های خصوصی\n` +
      `6️⃣ کشورهای دیگر\n` +
      `7️⃣ سازمان ملل\n\n` +
      `(سیستم پرورشگاه به زودی فعال می‌شود)`
    );
  }

  async handleOrgDetail(ctx, orgName) {
    await ctx.reply(
      `🏛️ ${orgName}\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `وضعیت: در حال تشکیل\n\n` +
      `برای عضویت، کشور شما باید نماینده ارسال کند.\n` +
      `برای کسب مقام ریاست، بیشترین کمک مالی را ارائه دهید.\n\n` +
      `(به زودی)`
    );
  }

  async handleChoosePowerPath(ctx, path) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user) return;

    if (user.powerType) {
      await ctx.reply(`❌ شما قبلاً مسیر ${user.powerType} را انتخاب کرده‌اید.`);
      return;
    }

    const pathNames = {
      magic: 'جادوگری',
      science: 'علوم'
    };

    user.powerType = path;
    user.power = 10; // Starting power

    await ctx.reply(
      `✨ تبریک! شما مسیر ${pathNames[path]} را انتخاب کردید.\n\n` +
      `قدرت اولیه: ${user.power}\n` +
      `با تمرین و آموزش، قدرت شما افزایش می‌یابد.\n\n` +
      `برای کسب قدرت بیشتر، به مراکز آموزشی مراجعه کنید.`
    );
  }

  async handleRebirthConfirm(ctx) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);

    if (!user || user.isAlive) return;

    if (!user.canAfford(1000)) {
      await ctx.reply('❌ موجودی کافی نیست. هزینه تولد مجدد: 1000 سکه');
      return;
    }

    user.removeWealth(1000);
    user.rebirth();

    await ctx.reply(
      `🔄 تولد مجدد انجام شد!\n\n` +
      `✅ شما دوباره متولد شدید!\n` +
      `• سن: 0\n` +
      `• سلامتی: 100\n` +
      `• ثروت: ${user.wealth}\n\n` +
      `حالا باید دوباره رشد کنید و زندگی جدیدی بسازید.`
    );
  }

  async handleConfirmation(ctx, confirmed) {
    const telegramId = ctx.from.id;
    const pending = this.db.getPendingAction(telegramId);

    if (!pending) {
      await ctx.reply('❌ درخواست منقضی شده است.');
      return;
    }

    this.db.clearPendingAction(telegramId);

    if (!confirmed) {
      await ctx.reply('❌ عمل لغو شد.');
      return;
    }

    // Handle based on pending action type
    switch (pending.type) {
      default:
        await ctx.reply('✅ تأیید شد.');
    }
  }

  // Handle text input for country creation
  async handleCountryName(ctx, countryName) {
    const telegramId = ctx.from.id;
    const user = this.db.getUser(telegramId);
    const pending = this.db.getPendingAction(telegramId);

    if (!pending || pending.type !== 'create_country') {
      return false;
    }

    if (!countryName || countryName.trim().length < 2) {
      await ctx.reply('❌ نام کشور باید حداقل 2 حرف باشد. لطفاً دوباره بنویسید:');
      return true;
    }

    const country = new Country(countryName.trim(), user.id);
    this.db.addCountry(country);

    // Update user
    user.countryId = country.id;
    user.role = 'president';
    country.addCitizen(user.id);
    country.government.president = user.id;

    this.db.clearPendingAction(telegramId);

    await ctx.reply(
      `🎉 تبریک! کشور "${countryName.trim()}" ایجاد شد!\n\n` +
      `👑 شما اولین رئیس‌جمهور این کشور هستید.\n` +
      `💰 خزانه اولیه: ${country.treasury} سکه\n` +
      `👥 جمعیت: ${country.getCitizenCount()} نفر\n\n` +
      `حالا می‌توانید شهروندان جدید جذب کنید و کشور را توسعه دهید.`,
      keyboards.countryMenu
    );

    return true;
  }

  // Launch bot
  launch() {
    console.log('🚀 Netrain Cybersphere Bot is starting...');
    this.bot.launch().then(() => {
      console.log('✅ Bot launched successfully!');
    }).catch(err => {
      console.error('❌ Failed to launch bot:', err);
    });

    // Enable graceful stop
    process.once('SIGINT', () => this.bot.stop('SIGINT'));
    process.once('SIGTERM', () => this.bot.stop('SIGTERM'));
  }

  // Handle updates manually (for custom server integration)
  handleUpdate(update) {
    return this.bot.handleUpdate(update);
  }
}

module.exports = BotHandler;
