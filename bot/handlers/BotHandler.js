/**
 * Bot Handler - نت‌رین سایبراسفیر
 * Main bot command and callback handlers
 */

const { Markup } = require('telegraf');
const {
  mainMenuKeyboard,
  profileKeyboard,
  hospitalKeyboard,
  jobKeyboard,
  countryLeaderKeyboard,
  countryCitizenKeyboard,
  ideologyKeyboard,
  organizationKeyboard,
  organizationsListKeyboard,
  familyKeyboard,
  courtKeyboard,
  battleKeyboard,
  powerPathKeyboard,
  factionKeyboard,
  playModeKeyboard,
  rebirthKeyboard,
  adminKeyboard
} = require('../keyboards');

class BotHandler {
  constructor(bot, gameState) {
    this.bot = bot;
    this.gameState = gameState;
    this.setupHandlers();
  }

  setupHandlers() {
    // Start command
    this.bot.command('start', async (ctx) => {
      const telegramId = ctx.from.id;
      const username = ctx.from.username;
      const firstName = ctx.from.first_name;

      let user = this.gameState.getUserByTelegramId(telegramId);
      
      if (!user) {
        user = this.gameState.createUser(telegramId, username, firstName);
        
        await ctx.reply(
          `🎉 به نت‌رین سایبراسفیر خوش آمدید! ${firstName}\n\n` +
          `شما متولد شدید و آماده شروع زندگی هستید.\n\n` +
          `لطفاً حالت بازی خود را انتخاب کنید:`,
          { reply_markup: playModeKeyboard.reply_markup }
        );
      } else {
        if (!user.isAlive) {
          await ctx.reply(
            `☠️ شما فوت شده‌اید!\n\n` +
            `برای تولد مجدد یکی از گزینه‌ها را انتخاب کنید:`,
            { reply_markup: rebirthKeyboard.reply_markup }
          );
        } else {
          await ctx.reply(
            `👋 خوش برگشتی ${user.firstName || user.username}!\n\n` +
            `وضعیت فعلی:\n` +
            `❤️ سلامت: ${user.health}%\n` +
            `💰 موجودی: ${user.balance}\n` +
            `🏛️ کشور: ${user.countryId ? 'دارد' : 'ندارد'}\n` +
            `💼 شغل: ${user.job || 'بیکار'}\n\n` +
            `از منوی زیر انتخاب کنید:`,
            { reply_markup: mainMenuKeyboard.reply_markup }
          );
        }
      }
    });

    // Profile command
    this.bot.command('profile', async (ctx) => {
      const user = this.gameState.getUserByTelegramId(ctx.from.id);
      if (!user) {
        return ctx.reply('❌ ابتدا /start را بزنید');
      }

      const status = user.getStatus();
      const country = user.countryId ? this.gameState.getCountryById(user.countryId) : null;

      let text = `👤 پروفایل ${status.name}\n\n`;
      text += `🎂 سن: ${status.age} سال\n`;
      text += `❤️ سلامت: ${status.health}%\n`;
      text += `💰 موجودی: ${status.balance}\n`;
      text += `💼 شغل: ${status.job || 'بیکار'}\n`;
      text += `📊 درآمد: ${status.income}/ماه\n`;
      text += `🏛️ کشور: ${country ? country.name : 'بدون کشور'}\n`;
      text += `🎭 نقش سیاسی: ${status.politicalRole}\n`;
      text += `💕 وضعیت تاهل: ${status.married ? 'متاهل' : 'مجرد'}\n`;
      text += `👶 فرزندان: ${status.children}\n`;
      text += `⚡ مسیر قدرت: ${status.powerPath || 'ندارد'}\n`;
      text += `🎯 سطح قدرت: ${status.powerLevel}\n`;
      text += `📈 اعتبار: ${status.reputation}/100\n`;
      text += `🔒 زندان: ${status.isInPrison ? 'بله' : 'خیر'}\n`;
      text += `🎮 حالت بازی: ${status.playMode === 'solo' ? 'تک‌نفره' : 'گروهی'}\n`;

      await ctx.reply(text, { reply_markup: profileKeyboard.reply_markup });
    });

    // Status command
    this.bot.command('status', async (ctx) => {
      const stats = this.gameState.getStatistics();
      let text = `📊 آمار کلی بازی:\n\n`;
      text += `👥 کل کاربران: ${stats.totalUsers}\n`;
      text += `✅ زنده: ${stats.aliveUsers}\n`;
      text += `🏛️ کشورها: ${stats.totalCountries}\n`;
      text += `👨‍👩‍👧‍👦 خانواده‌ها: ${stats.totalFamilies}\n`;
      text += `🏢 پرورشگاه‌ها: ${stats.totalOrphanages}\n`;
      text += `🌍 سازمان‌ها: ${stats.totalOrganizations}\n`;
      text += `👥 بازیکنان گروهی: ${stats.usersInGroups}\n`;
      text += `👤 بازیکنان تک‌نفره: ${stats.soloPlayers}`;

      await ctx.reply(text);
    });

    // Help command
    this.bot.command('help', async (ctx) => {
      const helpText = `❓ راهنمای نت‌رین سایبراسفیر:\n\n` +
        `/start - شروع بازی\n` +
        `/profile - مشاهده پروفایل\n` +
        `/status - آمار کلی بازی\n` +
        `/create_country [نام] - ایجاد کشور\n` +
        `/join_country [نام] - پیوستن به کشور\n` +
        `/hospital - خدمات بیمارستانی\n` +
        `/organizations - سازمان‌های بین‌المللی\n\n` +
        `📝 توضیحات کامل در کانال پروژه`;

      await ctx.reply(helpText);
    });

    // Create country command
    this.bot.command('create_country', async (ctx) => {
      const user = this.gameState.getUserByTelegramId(ctx.from.id);
      if (!user) {
        return ctx.reply('❌ ابتدا /start را بزنید');
      }

      if (!user.isAlive) {
        return ctx.reply('❌ شما فوت شده‌اید. ابتدا تولد مجدد کنید.');
      }

      const args = ctx.message.text.split(' ').slice(1).join(' ');
      if (!args) {
        return ctx.reply('❌ لطفاً نام کشور را وارد کنید:\n/create_country نام_کشور');
      }

      if (user.countryId) {
        return ctx.reply('❌ شما هم‌اکنون شهروند یک کشور هستید.');
      }

      const groupId = ctx.chat?.id?.toString();
      const country = this.gameState.createCountry(args, user.id, groupId);

      let response = `🏛️ کشور ${country.name} تأسیس شد!\n\n`;
      response += `👑 بنیان‌گذار: ${user.firstName || user.username}\n`;
      response += `💰 خزانه اولیه: ${country.treasury}\n`;
      response += `👥 شهروندان اولیه: ${country.citizens.length}\n`;
      response += `💱 واحد پول: ${country.currency}\n\n`;
      
      if (groupId) {
        response += `📌 این کشور با این گروه تلگرام مرتبط شد.\n`;
        response += `اعضای گروه می‌توانند به کشور بپیوندند.\n`;
      } else {
        response += `📝 برای مدیریت کشور از منوی کشور استفاده کنید.\n`;
      }

      await ctx.reply(response, { 
        reply_markup: countryLeaderKeyboard.reply_markup 
      });
    });

    // Join country command
    this.bot.command('join_country', async (ctx) => {
      const user = this.gameState.getUserByTelegramId(ctx.from.id);
      if (!user) {
        return ctx.reply('❌ ابتدا /start را بزنید');
      }

      if (!user.isAlive) {
        return ctx.reply('❌ شما فوت شده‌اید.');
      }

      if (user.countryId) {
        return ctx.reply('❌ شما هم‌اکنون شهروند یک کشور هستید.');
      }

      const args = ctx.message.text.split(' ').slice(1).join(' ');
      if (!args) {
        return ctx.reply('❌ لطفاً نام کشور را وارد کنید:\n/join_country نام_کشور');
      }

      const country = this.gameState.getAllCountries().find(c => c.name === args);
      if (!country) {
        return ctx.reply('❌ کشوری با این نام یافت نشد.');
      }

      user.joinCountry(country.id);
      country.addCitizen(user.id);

      await ctx.reply(`✅ شما به کشور ${country.name} پیوستید!\n\n` +
        `🎭 نقش شما: شهروند\n` +
        `👑 رهبر: ${country.leaderRole}`);
    });

    // Hospital command
    this.bot.command('hospital', async (ctx) => {
      const user = this.gameState.getUserByTelegramId(ctx.from.id);
      if (!user) {
        return ctx.reply('❌ ابتدا /start را بزنید');
      }

      if (!user.isAlive) {
        return ctx.reply('❌ شما فوت شده‌اید.');
      }

      await ctx.reply(
        `🏥 خدمات بیمارستانی\n\n` +
        `سلامت فعلی: ${user.health}%\n\n` +
        `انتخاب کنید:`,
        { reply_markup: hospitalKeyboard.reply_markup }
      );
    });

    // Organizations command
    this.bot.command('organizations', async (ctx) => {
      const user = this.gameState.getUserByTelegramId(ctx.from.id);
      if (!user) {
        return ctx.reply('❌ ابتدا /start را بزنید');
      }

      const orgs = this.gameState.getAllOrganizations();
      let text = `🌍 سازمان‌های بین‌المللی:\n\n`;

      orgs.forEach((org, index) => {
        const status = org.getStatus();
        text += `${index + 1}. ${status.name}\n`;
        text += `   👥 اعضا: ${status.members}\n`;
        text += `   💰 بودجه: ${status.budget}\n`;
        text += `   🏆 رئیس: ${status.president ? 'دارد' : 'ندارد'}\n\n`;
      });

      await ctx.reply(text, {
        reply_markup: organizationsListKeyboard(orgs).reply_markup
      });
    });

    // Callback query handler
    this.bot.on('callback_query', async (ctx) => {
      const data = ctx.callbackQuery.data;
      const user = this.gameState.getUserByTelegramId(ctx.from.id);

      if (!user) {
        return ctx.answerCbQuery('❌ ابتدا /start را بزنید');
      }

      if (data === 'mode_solo') {
        user.playMode = 'solo';
        user.currentGroupId = null;
        await ctx.editMessageText('✅ حالت تک‌نفره انتخاب شد.\n\nحالا می‌توانید کشور خود را ایجاد کنید یا به یک کشور بپیوندید.');
        return;
      }

      if (data === 'mode_group') {
        user.playMode = 'group';
        if (ctx.callbackQuery.message.chat.type !== 'private') {
          user.currentGroupId = ctx.callbackQuery.message.chat.id;
          
          const groupCountry = this.gameState.getCountryByGroupId(user.currentGroupId);
          if (!groupCountry) {
            await ctx.editMessageText(
              '✅ حالت گروهی انتخاب شد.\n\n' +
              'این گروه هنوز کشور ندارد.\n' +
              'یکی از اعضا می‌تواند با دستور /create_country نام_کشور\n' +
              'کشور گروه را ایجاد کند.'
            );
          } else {
            await ctx.editMessageText(
              `✅ حالت گروهی انتخاب شد.\n\n` +
              `کشور این گروه: ${groupCountry.name}\n` +
              `برای پیوستن از /join_country ${groupCountry.name} استفاده کنید.`
            );
          }
        } else {
          await ctx.editMessageText(
            '✅ حالت گروهی انتخاب شد.\n\n' +
            'لطفاً ربات را به یک گروه اضافه کنید و در آنجا این گزینه را انتخاب کنید.'
          );
        }
        return;
      }

      if (data === 'rebirth_same') {
        const countryId = user.countryId;
        user.reborn(user.currentGroupId);
        if (countryId) {
          user.joinCountry(countryId);
        }
        await ctx.editMessageText('🔄 شما در همان کشور قبلی متولد شدید!\n\nزندگی جدیدی آغاز کنید.');
        return;
      }

      if (data === 'rebirth_new') {
        user.reborn(user.currentGroupId);
        user.leaveCountry();
        await ctx.editMessageText('🌍 شما در یک کشور جدید متولد شدید!\n\nمی‌توانید کشور جدیدی ایجاد کنید یا به کشوری بپیوندید.');
        return;
      }

      if (data === 'hospital_public') {
        if (user.health >= 100) {
          return ctx.answerCbQuery('✅ سلامت شما کامل است');
        }
        const healAmount = 30;
        user.heal(healAmount);
        await ctx.editMessageText(`🏥 بیمارستان دولتی\n\nدرمان رایگان انجام شد.\n+${healAmount}% سلامت\n\nسلامت فعلی: ${user.health}%`);
        return;
      }

      if (data === 'hospital_private') {
        if (user.health >= 100) {
          return ctx.answerCbQuery('✅ سلامت شما کامل است');
        }
        const cost = 50;
        if (user.balance < cost) {
          return ctx.answerCbQuery('❌ موجودی کافی نیست');
        }
        user.removeBalance(cost);
        user.heal(80);
        await ctx.editMessageText(`💎 بیمارستان خصوصی\n\nهزینه: ${cost}\nدرمان فوری انجام شد.\n+80% سلامت\n\nسلامت فعلی: ${user.health}%`);
        return;
      }

      if (data.startsWith('path_')) {
        const path = data.replace('path_', '');
        if (path === 'none') {
          await ctx.editMessageText('❌ انتخاب مسیر قدرت لغو شد.');
          return;
        }
        if (user.setPowerPath(path)) {
          await ctx.editMessageText(`✅ مسیر قدرت ${path} انتخاب شد!\n\nحالا باید Faction خود را انتخاب کنید.`);
          return;
        }
        return;
      }

      if (data.startsWith('faction_')) {
        const faction = data.replace('faction_', '');
        user.setFaction(faction);
        const factionNames = { hero: '🦸 قهرمان', villain: '🦹 شرور', neutral: '😐 خنثی' };
        await ctx.editMessageText(`✅ شما به ${factionNames[faction]} پیوستید!\n\nمسیر قدرت شما آغاز شد.`);
        return;
      }

      if (data.startsWith('ideology_')) {
        if (!user.countryId) {
          return ctx.answerCbQuery('❌ شما عضو کشوری نیستید');
        }
        const country = this.gameState.getCountryById(user.countryId);
        if (!country || country.leaderId !== user.id) {
          return ctx.answerCbQuery('❌ فقط رهبر کشور می‌تواند ایدئولوژی انتخاب کند');
        }

        const ideologyKey = data.replace('ideology_', '');
        if (country.adoptIdeology(ideologyKey)) {
          await ctx.editMessageText(`✅ ایدئولوژی ${country.getIdeologyInfo().name} انتخاب شد!\n\nکشور شما رسماً تأسیس شد.`);
        } else {
          await ctx.answerCbQuery('❌ شرایط انتخاب این ایدئولوژی فراهم نیست');
        }
        return;
      }

      if (data.startsWith('org_select_')) {
        const orgId = data.replace('org_select_', '');
        const org = this.gameState.getOrganizationById(orgId);
        if (!org) {
          return ctx.answerCbQuery('❌ سازمان یافت نشد');
        }

        if (!user.countryId) {
          return ctx.answerCbQuery('❌ برای عضویت در سازمان باید عضو کشور باشید');
        }

        const isPresident = org.presidentCountryId === user.countryId;
        const isMember = org.memberCountries.includes(user.countryId);

        if (!isMember) {
          org.addMember(user.countryId);
        }

        await ctx.editMessageText(
          `📋 اطلاعات سازمان ${org.name}\n\n` +
          `📝 ${org.description}\n` +
          `👥 اعضا: ${org.memberCountries.length}\n` +
          `💰 بودجه: ${org.budget}\n` +
          `🏆 کشور رئیس: ${org.presidentCountryId ? 'دارد' : 'ندارد'}\n\n` +
          `شما می‌توانید کمک مالی کنید تا کشور شما ریاست را بدست آورد.`,
          { reply_markup: organizationKeyboard(org.id, isPresident).reply_markup }
        );
        return;
      }

      ctx.answerCbQuery('در حال توسعه...');
    });

    // Message handler for menu buttons
    this.bot.on('text', async (ctx) => {
      const user = this.gameState.getUserByTelegramId(ctx.from.id);
      if (!user) return;

      const text = ctx.message.text;

      switch (text) {
        case '👤 پروفایل':
          await ctx.reply('لطفاً از دستور /profile استفاده کنید');
          break;

        case '🏥 بیمارستان':
          await ctx.reply('لطفاً از دستور /hospital استفاده کنید');
          break;

        case '🏛️ کشور':
          if (!user.countryId) {
            await ctx.reply('❌ شما عضو هیچ کشوری نیستید.\n\nاز دستور /create_country یا /join_country استفاده کنید.');
          } else {
            const country = this.gameState.getCountryById(user.countryId);
            const isLeader = country && country.leaderId === user.id;
            
            let countryText = `🏛️ اطلاعات کشور ${country.name}\n\n`;
            countryText += `🎭 ایدئولوژی: ${country.getIdeologyInfo()?.name || 'موقت'}\n`;
            countryText += `👑 رهبر: ${country.leaderRole}\n`;
            countryText += `👥 شهروندان: ${country.citizens.length}\n`;
            countryText += `💰 خزانه: ${country.treasury}\n`;
            countryText += `💱 واحد پول: ${country.currency}\n`;
            countryText += `📊 رضایت: ${country.happiness}%\n`;
            countryText += `📈 ثبات: ${country.stability}%\n`;
            countryText += `🎖️ ارتش: ${country.army.soldiers} سرباز\n`;

            await ctx.reply(countryText, {
              reply_markup: isLeader ? countryLeaderKeyboard.reply_markup : countryCitizenKeyboard.reply_markup
            });
          }
          break;

        case '🌍 سازمان‌ها':
          await ctx.reply('لطفاً از دستور /organizations استفاده کنید');
          break;

        case '👨‍👩‍👧‍👦 خانواده':
          await ctx.reply('بخش خانواده در حال توسعه...\n\nامکانات آینده:\n- ازدواج\n- بچه‌دار شدن\n- مدیریت خانواده', {
            reply_markup: familyKeyboard.reply_markup
          });
          break;

        case '⚖️ دادگاه':
          await ctx.reply('بخش دادگاه در حال توسعه...', {
            reply_markup: courtKeyboard.reply_markup
          });
          break;

        case '⚔️ نبرد':
          await ctx.reply('بخش نبرد در حال توسعه...', {
            reply_markup: battleKeyboard.reply_markup
          });
          break;

        case '🦸 قهرمانان':
          if (!user.powerPath) {
            await ctx.reply('🦸 مسیر قدرت خود را انتخاب کنید:\n\nقدرت از طریق آموزش در مدارس جادوگری، دانشگاه‌ها، یا کشف توانایی‌های ذاتی بدست می‌آید.', {
              reply_markup: powerPathKeyboard.reply_markup
            });
          } else {
            await ctx.reply(`مسیر قدرت شما: ${user.powerPath}\nسطح: ${user.powerLevel}\nفракция: ${user.faction || 'انتخاب نشده'}`);
          }
          break;

        case '🔄 تولد مجدد':
          if (user.isAlive) {
            await ctx.reply('❌ شما هنوز زنده هستید!');
          } else {
            await ctx.reply('انتخاب کنید:', { reply_markup: rebirthKeyboard.reply_markup });
          }
          break;

        case '❓ راهنما':
          await ctx.reply('/help را بزنید');
          break;

        default:
          break;
      }
    });
  }
}

module.exports = BotHandler;
