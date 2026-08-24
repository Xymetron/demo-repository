/**
 * Xymetron Telegram Bot
 * 
 * This is a client interface for the Xymetron Core API.
 * All business logic should be handled by the API.
 */

const { Telegraf, Markup } = require('telegraf');
const dotenv = require('dotenv');

dotenv.config();

const BOT_TOKEN = process.env.BOT_TOKEN;

if (!BOT_TOKEN) {
  console.error('❌ BOT_TOKEN not found in environment variables!');
  console.error('Please create a .env file with your bot token.');
  process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);

// Start command
bot.start(async (ctx) => {
  const userId = ctx.from.id;
  const firstName = ctx.from.first_name || 'کاربر';
  
  await ctx.reply(
    `👋 سلام ${firstName} عزیز!\n\n` +
    `🌍 به **زایمترون** خوش آمدید!\n\n` +
    `این یک شبیه‌سازی پیشرفته از دنیای واقعی است که در آن می‌توانید:\n\n` +
    `• 🏛️ کشور خود را بسازید\n` +
    `• 💼 شغل داشته باشید یا شرکت تأسیس کنید\n` +
    `• 👨‍👩‍👧‍👦 خانواده تشکیل دهید\n` +
    `• ⚖️ در سیستم قضایی مشارکت کنید\n` +
    `• 🏥 سلامت خود را مدیریت کنید\n` +
    `• 🦸 قهرمان یا شرور شوید\n\n` +
    `برای شروع، یکی از گزینه‌های زیر را انتخاب کنید:`,
    {
      parse_mode: 'Markdown',
      reply_markup: Markup.inlineKeyboard([
        [Markup.button.callback('🎮 شروع بازی', 'start_game')],
        [Markup.button.callback('📜 راهنما', 'help')],
        [Markup.button.callback('⚙️ تنظیمات', 'settings')]
      ]).resize()
    }
  );
});

// Help command
bot.help((ctx) => {
  ctx.reply(
    `📚 **راهنمای زایمترون**\n\n` +
    `**دستورات اصلی:**\n` +
    `/start - شروع ربات\n` +
    `/profile - نمایش پروفایل شما\n` +
    `/country - مدیریت کشور\n` +
    `/family - مدیریت خانواده\n` +
    `/economy - وضعیت اقتصادی\n` +
    `/health - وضعیت سلامت\n` +
    `/justice - سیستم قضایی\n\n` +
    `**ویژگی‌ها:**\n` +
    `• ساختار سیاسی مشابه دنیای واقعی\n` +
    `• سیستم اقتصادی پویا\n` +
    `• چرخه کامل زندگی (تولد تا مرگ)\n` +
    `• امکان کسب قدرت (جادو/تکنولوژی)\n` +
    `• روابط بین‌المللی`,
    {
      parse_mode: 'Markdown',
      reply_markup: Markup.inlineKeyboard([
        [Markup.button.callback('🔙 بازگشت', 'back_main')]
      ])
    }
  );
});

// Profile command
bot.command('profile', async (ctx) => {
  const userId = ctx.from.id;
  
  // TODO: Fetch user data from API
  await ctx.reply(
    `👤 **پروفایل کاربری**\n\n` +
    `شناسه: \`${userId}\`\n` +
    `نام: ${ctx.from.first_name || 'کاربر'}\n` +
    `وضعیت: 🟢 فعال\n\n` +
    `⚠️ پروفایل کامل در حال توسعه است...`,
    {
      parse_mode: 'Markdown'
    }
  );
});

// Callback query handler
bot.on('callback_query', async (ctx) => {
  const action = ctx.callbackQuery.data;
  
  switch (action) {
    case 'start_game':
      await ctx.editMessageText(
        '🎮 **شروع بازی**\n\n' +
        'برای شروع، باید در یک کشور ثبت‌نام کنید.\n\n' +
        'آیا می‌خواهید کشور جدیدی بسازید یا به کشوری موجود بپیوندید؟',
        {
          parse_mode: 'Markdown',
          reply_markup: Markup.inlineKeyboard([
            [Markup.button.callback('🏛️ ساخت کشور جدید', 'create_country')],
            [Markup.button.callback('🌍 پیوستن به کشور موجود', 'join_country')],
            [Markup.button.callback('🔙 بازگشت', 'back_main')]
          ])
        }
      );
      break;
      
    case 'create_country':
      await ctx.editMessageText(
        '🏛️ **ساخت کشور جدید**\n\n' +
        'لطفاً نام کشور خود را وارد کنید:',
        {
          parse_mode: 'Markdown',
          reply_markup: Markup.inlineKeyboard([
            [Markup.button.callback('🔙 بازگشت', 'back_start')]
          ])
        }
      );
      break;
      
    case 'join_country':
      await ctx.editMessageText(
        '🌍 **کشورهای موجود**\n\n' +
        'در حال حاضر کشوری برای پیوستن وجود ندارد.\n' +
        'اولین نفر باشید و کشور خود را بسازید!',
        {
          parse_mode: 'Markdown',
          reply_markup: Markup.inlineKeyboard([
            [Markup.button.callback('🏛️ ساخت کشور', 'create_country')],
            [Markup.button.callback('🔙 بازگشت', 'back_start')]
          ])
        }
      );
      break;
      
    case 'help':
      await ctx.editMessageText(
        '📚 **راهنما**\n\n' +
        'برای مشاهده راهنما از دستور /help استفاده کنید.',
        {
          parse_mode: 'Markdown',
          reply_markup: Markup.inlineKeyboard([
            [Markup.button.callback('🔙 بازگشت', 'back_main')]
          ])
        }
      );
      break;
      
    case 'settings':
      await ctx.editMessageText(
        '⚙️ **تنظیمات**\n\n' +
        'تنظیمات در حال توسعه است...',
        {
          parse_mode: 'Markdown',
          reply_markup: Markup.inlineKeyboard([
            [Markup.button.callback('🔙 بازگشت', 'back_main')]
          ])
        }
      );
      break;
      
    case 'back_main':
      await ctx.editMessageText(
        '🌍 به **زایمترون** خوش آمدید!\n\n' +
        'برای شروع، یکی از گزینه‌های زیر را انتخاب کنید:',
        {
          parse_mode: 'Markdown',
          reply_markup: Markup.inlineKeyboard([
            [Markup.button.callback('🎮 شروع بازی', 'start_game')],
            [Markup.button.callback('📜 راهنما', 'help')],
            [Markup.button.callback('⚙️ تنظیمات', 'settings')]
          ])
        }
      );
      break;
      
    case 'back_start':
      await ctx.editMessageText(
        '🎮 **شروع بازی**\n\n' +
        'برای شروع، باید در یک کشور ثبت‌نام کنید.\n\n' +
        'آیا می‌خواهید کشور جدیدی بسازید یا به کشوری موجود بپیوندید؟',
        {
          parse_mode: 'Markdown',
          reply_markup: Markup.inlineKeyboard([
            [Markup.button.callback('🏛️ ساخت کشور جدید', 'create_country')],
            [Markup.button.callback('🌍 پیوستن به کشور موجود', 'join_country')],
            [Markup.button.callback('🔙 بازگشت', 'back_main')]
          ])
        }
      );
      break;
      
    default:
      await ctx.answerCbQuery('عملیات نامعتبر');
  }
});

// Error handling
bot.catch((err, ctx) => {
  console.error(`Error: ${err.message}`);
  ctx.reply('❌ خطایی رخ داد. لطفاً دوباره تلاش کنید.');
});

// Start bot
bot.launch().then(() => {
  console.log('✅ Xymetron Telegram Bot started successfully!');
  console.log(`🤖 Bot username: @${bot.botInfo.username}`);
  console.log('Press Ctrl+C to stop...');
}).catch(err => {
  console.error('❌ Failed to start bot:', err.message);
  process.exit(1);
});

// Graceful shutdown
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

module.exports = bot;
