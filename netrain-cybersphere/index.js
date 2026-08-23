/**
 * Netrain Cybersphere - Main Entry Point
 * نت‌رین سایبراسفیر - ربات تلگرام
 */

require('dotenv').config();
const { Telegraf } = require('telegraf');
const GameStateManager = require('./core/services/GameStateManager');
const BotHandler = require('./bot/handlers/BotHandler');

// Initialize bot
const BOT_TOKEN = process.env.BOT_TOKEN;
if (!BOT_TOKEN) {
  console.error('❌ BOT_TOKEN not found in .env file');
  process.exit(1);
}

console.log('🚀 شروع به کار ربات نت‌رین سایبراسفیر...');

const bot = new Telegraf(BOT_TOKEN);

// Initialize game state manager
const gameState = new GameStateManager();

// Start auto-save
gameState.startAutoSave(5 * 60 * 1000); // Save every 5 minutes

// Initialize bot handlers
const botHandler = new BotHandler(bot, gameState);

// Error handling
bot.catch((err, ctx) => {
  console.error(`❌ Error in context ${ctx.updateType}:`, err);
});

process.on('SIGINT', () => {
  console.log('\n💾 ذخیره نهایی وضعیت قبل از خروج...');
  gameState.saveState();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n💾 ذخیره نهایی وضعیت قبل از خروج...');
  gameState.saveState();
  process.exit(0);
});

// Launch bot
bot.launch({
  dropPendingUpdates: false
}).then(() => {
  console.log('✅ ربات با موفقیت راه‌اندازی شد!');
  console.log('📡 در حال گوش دادن به پیام‌ها...');
  console.log('');
  console.log('دستورات اصلی:');
  console.log('  /start - شروع بازی');
  console.log('  /profile - مشاهده پروفایل');
  console.log('  /status - آمار کلی بازی');
  console.log('  /create_country [نام] - ایجاد کشور');
  console.log('  /join_country [نام] - پیوستن به کشور');
  console.log('  /hospital - خدمات بیمارستانی');
  console.log('  /organizations - سازمان‌های بین‌المللی');
  console.log('  /help - راهنما');
  console.log('');
  console.log('ویژگی‌های کلیدی:');
  console.log('  ✅ سیستم کاربران کامل (تولد، مرگ، تولد مجدد)');
  console.log('  ✅ سیستم کشورها با ایدئولوژی‌های مختلف');
  console.log('  ✅ سازمان‌های بین‌المللی با ریاست مبتنی بر کمک مالی');
  console.log('  ✅ بیمارستان‌های دولتی و خصوصی');
  console.log('  ✅ مسیرهای قدرت (جادو، تکنولوژی، هنرهای رزمی)');
  console.log('  ✅ حالت بازی تک‌نفره و گروهی');
  console.log('  ✅ ذخیره خودکار هر ۵ دقیقه');
  console.log('');
  console.log('📊 آمار اولیه:');
  const stats = gameState.getStatistics();
  console.log(`   کاربران: ${stats.totalUsers}`);
  console.log(`   کشورها: ${stats.totalCountries}`);
  console.log(`   سازمان‌ها: ${stats.totalOrganizations}`);
}).catch(err => {
  console.error('❌ خطا در راه‌اندازی ربات:', err.message);
  process.exit(1);
});

// Enable graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

module.exports = { bot, gameState };
