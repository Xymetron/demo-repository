/**
 * Xymetron Bot - Main Handler
 */

const { Telegraf, Markup } = require('telegraf');
const gameState = require('../../core/services/GameStateManager');
const User = require('../../core/models/User');
const Country = require('../../core/models/Country');
const keyboards = require('../keyboards');

class BotHandler {
  constructor(token) {
    this.bot = new Telegraf(token);
    this.setupBot();
  }

  setupBot() {
    this.bot.start(async (ctx) => {
      const telegramId = ctx.from.id.toString();
      let user = gameState.getUserByTelegramId(telegramId);

      if (!user) {
        user = new User({
          telegramId,
          username: ctx.from.username,
          firstName: ctx.from.first_name,
          lastName: ctx.from.last_name
        });
        
        gameState.addUser(user);
        await gameState.save();

        await ctx.reply(
          `🎮 به نت‌رین سایبراسفیر خوش آمدید!\n\n` +
          `سلام ${user.firstName}! شما وارد دنیای شبیه‌سازی شدید.\n` +
          `شناسه شما: \`${user.id}\`\n\n` +
          `برای شروع بازی باید کشور خود را انتخاب کنید.`,
          { parse_mode: 'Markdown', ...keyboards.createCountry() }
        );
      } else {
        await ctx.reply(
          `👋 خوش آمدی دوباره، ${user.firstName}!\n\n` +
          `وضعیت شما:\n` +
          `❤️ سلامت: ${user.health.hp}/${user.health.maxHp}\n` +
          `💰 پول: $${user.wallet.balance}\n` +
          `📍 کشور: ${user.countryId || 'بدون کشور'}\n\n` +
          `چه کاری می‌خواهید انجام دهید؟`,
          { ...keyboards.mainMenu() }
        );
      }
    });

    this.bot.action(/.+/g, async (ctx) => {
      const data = ctx.match[0];
      const userId = ctx.from.id.toString();
      const user = gameState.getUserByTelegramId(userId);

      if (!user && !data.startsWith('country_')) {
        await ctx.answerCbQuery('❌ ابتدا باید ثبت‌نام کنید!', { show_alert: true });
        return;
      }

      if (data.startsWith('country_')) {
        await this.handleCountrySelection(ctx, data, user);
        return;
      }

      switch (data) {
        case 'back_main':
          await ctx.editMessageText('منوی اصلی:', { ...keyboards.mainMenu() });
          break;
        case 'profile_stats':
          await this.showProfileStats(ctx, user);
          break;
        case 'profile_wallet':
          await ctx.answerCbQuery(`💰 موجودی: $${user.wallet.balance}`, { show_alert: true });
          break;
        case 'profile_health':
          await ctx.answerCbQuery(`❤️ سلامت: ${user.health.hp}/${user.health.maxHp}`, { show_alert: true });
          break;
        case 'military_declare_war':
          await this.handleDeclareWar(ctx, user);
          break;
        case 'diplo_treaties':
          await this.showTreaties(ctx, user);
          break;
        case 'hero_magic':
        case 'hero_tech':
        case 'hero_martial':
        case 'hero_innate':
          await this.handleHeroPath(ctx, user, data.split('_')[1]);
          break;
        default:
          if (data.startsWith('war_confirm_')) {
            await this.handleWarConfirmation(ctx, user, data);
          } else {
            await ctx.answerCbQuery('⚠️ این قابلیت در حال توسعه است', { show_alert: true });
          }
      }
    });

    this.bot.on('text', async (ctx) => {
      const text = ctx.message.text;
      const userId = ctx.from.id.toString();
      const user = gameState.getUserByTelegramId(userId);

      switch (text) {
        case '👤 پروفایل':
          await this.showProfile(ctx, user);
          break;
        case '🏠 کشور من':
          await this.showCountry(ctx, user);
          break;
        case '💼 اقتصاد':
          await ctx.reply('💼 منوی اقتصاد:', { ...keyboards.economyMenu() });
          break;
        case '⚔️ نظامی':
          await ctx.reply('⚔️ منوی نظامی:', { ...keyboards.militaryMenu() });
          break;
        case '🏛️ دولت':
          await ctx.reply('🏛️ منوی دولت:', { ...keyboards.governmentMenu() });
          break;
        case '🌍 دیپلماسی':
          await ctx.reply('🌍 منوی دیپلماسی:', { ...keyboards.diplomacyMenu() });
          break;
        case '🦸 قهرمانان':
          await this.showHeroMenu(ctx, user);
          break;
        case '⚕️ سلامت':
          await ctx.reply('⚕️ وضعیت سلامت شما:', { ...keyboards.hospitalMenu() });
          break;
        case '👨‍👩‍👧 خانواده':
          await ctx.reply('👨‍👩‍👧 منوی خانواده:', { ...keyboards.familyMenu() });
          break;
        case '🎓 آموزش':
          await this.showEducationMenu(ctx, user);
          break;
        case '⚖️ عدالت':
          await ctx.reply('⚖️ منوی عدالت:', { ...keyboards.policeMenu() });
          break;
        case '🗺️ نقشه جهان':
          await this.showWorldMap(ctx, user);
          break;
        default:
          await ctx.reply('لطفاً از دکمه‌های منو استفاده کنید.');
      }
    });

    this.bot.catch((err) => {
      console.error('Bot error:', err);
    });
  }

  async handleCountrySelection(ctx, data, existingUser) {
    const countryMap = {
      'country_iran': { name: 'ایران', code: 'IR', capital: 'تهران' },
      'country_usa': { name: 'آمریکا', code: 'US', capital: 'واشینگتن' },
      'country_russia': { name: 'روسیه', code: 'RU', capital: 'مسکو' },
      'country_china': { name: 'چین', code: 'CN', capital: 'پکن' },
      'country_uk': { name: 'انگلیس', code: 'GB', capital: 'لندن' },
      'country_france': { name: 'فرانسه', code: 'FR', capital: 'پاریس' },
      'country_germany': { name: 'آلمان', code: 'DE', capital: 'برلین' },
      'country_japan': { name: 'ژاپن', code: 'JP', capital: 'توکیو' },
      'country_saudi': { name: 'عربستان', code: 'SA', capital: 'ریاض' },
      'country_turkey': { name: 'ترکیه', code: 'TR', capital: 'آنکارا' },
      'country_india': { name: 'هند', code: 'IN', capital: 'دهلی' },
      'country_brazil': { name: 'برزیل', code: 'BR', capital: 'برازیلیا' }
    };

    const selected = countryMap[data];
    
    if (selected) {
      let country = gameState.countries.get(data.replace('country_', ''));
      
      if (!country) {
        country = new Country({
          id: data.replace('country_', ''),
          name: selected.name,
          code: selected.code,
          capital: selected.capital
        });
        gameState.addCountry(country);
      }

      if (existingUser) {
        existingUser.countryId = country.id;
        gameState.updateUser(existingUser);
      }

      await ctx.answerCbQuery();
      await ctx.editMessageText(
        `✅ کشور شما با موفقیت انتخاب شد!\n\n` +
        `🇱🇷 ${selected.name}\n` +
        `🏛️ پایتخت: ${selected.capital}\n` +
        `💰 واحد پول: دلار\n\n` +
        `اکنون می‌توانید بازی را شروع کنید!`,
        { ...keyboards.mainMenu() }
      );
      
      await gameState.save();
    }
  }

  async showProfile(ctx, user) {
    const statusEmoji = { 'alive': '✅', 'critical': '⚠️', 'dead': '💀' };
    const profileText = `👤 **پروفایل کاربری**\n\n` +
      `🆔 شناسه: \`${user.id}\`\n` +
      `👤 نام: ${user.firstName} ${user.lastName || ''}\n` +
      `📍 کشور: ${user.countryId || 'ندارد'}\n` +
      `❤️ سلامت: ${user.health.hp}/${user.health.maxHp}\n` +
      `💰 موجودی: $${user.wallet.balance}\n` +
      `💼 شغل: ${user.job.hasJob ? user.job.position : 'بیکار'}\n` +
      `🎓 تحصیلات: ${user.education.level}\n` +
      `🦸 قهرمان: ${user.heroData.isHero ? 'بله' : user.heroData.isVillain ? 'شرور' : 'خیر'}\n` +
      `وضعیت: ${statusEmoji[user.status]} ${user.status}\n`;

    await ctx.reply(profileText, { parse_mode: 'Markdown', ...keyboards.profileMenu() });
  }

  async showProfileStats(ctx, user) {
    const stats = `📊 **آمار کامل**\n\n` +
      `سن: ${user.age} سال\n` +
      `سابقه جنایی: ${user.criminalRecord.length} مورد\n` +
      `تعداد تراکنش‌ها: ${user.wallet.transactions.length}\n` +
      `خانواده: ${user.familyId ? 'دارد' : 'ندارد'}\n` +
      `فرزندان: ${user.childIds.length}\n`;
    await ctx.answerCbQuery(stats, { show_alert: true });
  }

  async showCountry(ctx, user) {
    if (!user.countryId) {
      await ctx.reply('❌ شما هنوز کشوری ندارید.', { ...keyboards.createCountry() });
      return;
    }
    const country = gameState.getCountry(user.countryId);
    if (!country) {
      await ctx.reply('❌ کشور یافت نشد.');
      return;
    }
    const countryText = `🏠 **کشور شما**\n\n` +
      `🇱🇷 ${country.name}\n` +
      `🏛️ پایتخت: ${country.capital}\n` +
      `👥 جمعیت: ${country.population}\n` +
      `💰 خزانه: $${country.economy.treasury}\n` +
      `🎖️ ارتش: ${country.military.active} نفر\n` +
      `⚔️ در حال جنگ: ${country.military.isAtWar ? 'بله' : 'خیر'}\n`;
    await ctx.reply(countryText, { parse_mode: 'Markdown', ...keyboards.governmentMenu() });
  }

  async showHeroMenu(ctx, user) {
    if (user.heroData.isHero || user.heroData.isVillain) {
      await ctx.reply(
        `🦸 وضعیت قهرمانی شما:\n\n` +
        `مسیر: ${user.heroData.path || 'ندارد'}\n` +
        `قدرت: ${user.heroData.powerLevel}\n` +
        `توانایی‌ها: ${user.heroData.powers.join(', ') || 'ندارد'}\n` +
        `شهرت: ${user.heroData.reputation}`
      );
    } else {
      await ctx.reply('🦸 مسیر قدرت را انتخاب کنید:', { ...keyboards.heroPathMenu() });
    }
  }

  async handleHeroPath(ctx, user, path) {
    await ctx.answerCbQuery();
    await ctx.editMessageText(
      `🦸 مسیر ${path} را انتخاب کردید!\n\nجانب خود را انتخاب کنید:`,
      { ...keyboards.factionMenu(path) }
    );
  }

  async handleDeclareWar(ctx, user) {
    const countries = Array.from(gameState.countries.values());
    if (countries.length < 2) {
      await ctx.answerCbQuery('❌ کشورهای کافی وجود ندارد!', { show_alert: true });
      return;
    }
    const enemyCountries = countries.filter(c => c.id !== user.countryId);
    const keyboard = enemyCountries.map(c => [Markup.button.callback(`⚔️ ${c.name}`, `war_confirm_${c.id}`)]);
    keyboard.push([Markup.button.callback('❌ انصراف', 'back_main')]);
    await ctx.editMessageText('⚔️ کدام کشور را هدف قرار می‌دهید?', { reply_markup: { inline_keyboard: keyboard } });
  }

  async handleWarConfirmation(ctx, user, data) {
    const targetCountryId = data.replace('war_confirm_', '');
    const targetCountry = gameState.getCountry(targetCountryId);
    const attackerCountry = gameState.getCountry(user.countryId);

    if (!targetCountry || !attackerCountry) {
      await ctx.answerCbQuery('❌ کشور یافت نشد!', { show_alert: true });
      return;
    }

    attackerCountry.declareWar(targetCountryId);
    targetCountry.declareWar(attackerCountry.id);
    gameState.updateCountry(attackerCountry);
    gameState.updateCountry(targetCountry);
    await gameState.save();

    await ctx.editMessageText(
      `⚔️ **جنگ اعلام شد!**\n\n` +
      `${attackerCountry.name} به ${targetCountry.name} اعلام جنگ کرد!\n\n` +
      `پیامدها:\n- تلفات نظامی و غیرنظامی\n- آسیب اقتصادی\n- واکنش جهانی`,
      { parse_mode: 'Markdown', ...keyboards.attackTypeMenu(targetCountryId) }
    );
  }

  async showTreaties(ctx, user) {
    if (!user.countryId) {
      await ctx.answerCbQuery('❌ شما کشوری ندارید!', { show_alert: true });
      return;
    }
    const country = gameState.getCountry(user.countryId);
    const treaties = country?.diplomacy?.treaties || [];
    if (treaties.length === 0) {
      await ctx.answerCbQuery('📜 هیچ معاهده‌ای وجود ندارد.', { show_alert: true });
    } else {
      const treatyList = treaties.map(t => `• ${t.type} با کشور ${t.withCountry}`).join('\n');
      await ctx.answerCbQuery(`📜 معاهدات:\n\n${treatyList}`, { show_alert: true });
    }
  }

  async showEducationMenu(ctx, user) {
    const schools = [
      { id: 'magic_school', name: 'مدرسه جادوگری', fee: 500, emoji: '🔮' },
      { id: 'tech_uni', name: 'دانشگاه تکنولوژی', fee: 1000, emoji: '🤖' },
      { id: 'martial_academy', name: 'آکادمی رزمی', fee: 300, emoji: '🥋' },
      { id: 'talent_center', name: 'مرکز استعداد', fee: 200, emoji: '⚡' }
    ];
    await ctx.reply('🎓 انتخاب مدرسه:', { ...keyboards.schoolMenu(schools) });
  }

  async showWorldMap(ctx, user) {
    const countries = Array.from(gameState.countries.values());
    if (countries.length === 0) {
      await ctx.reply('🗺️ هنوز کشوری ایجاد نشده است.');
      return;
    }
    let mapText = '🗺️ **نقشه جهان**\n\n';
    countries.forEach(country => {
      const warStatus = country.military.isAtWar ? '⚔️' : '🕊️';
      mapText += `${warStatus} **${country.name}** - جمعیت: ${country.population}\n`;
    });
    await ctx.reply(mapText, { parse_mode: 'Markdown' });
  }

  start() {
    this.bot.launch();
    console.log('🤖 Bot started successfully!');
    process.once('SIGINT', () => this.bot.stop('SIGINT'));
    process.once('SIGTERM', () => this.bot.stop('SIGTERM'));
  }
}

module.exports = BotHandler;
