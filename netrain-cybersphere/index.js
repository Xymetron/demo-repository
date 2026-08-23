/**
 * Netrain Cybersphere - Main Entry Point
 * Complete Telegram Bot with Full Features
 */

require('dotenv').config();
const { getGameStateManager } = require('./core/services/GameStateManager');
const BotHandler = require('./bot/handlers/BotHandler');

// Initialize game state manager
const db = getGameStateManager();

// Load saved state
db.loadState().then(() => {
  console.log('✅ Game state loaded');
  
  // Create bot handler
  const botToken = process.env.BOT_TOKEN;
  
  if (!botToken) {
    console.error('❌ BOT_TOKEN not found in .env file');
    process.exit(1);
  }
  
  const bot = new BotHandler(botToken);
  
  // Handle text input for country creation and other pending actions
  bot.bot.on('text', async (ctx) => {
    const telegramId = ctx.from.id;
    const text = ctx.message.text;
    
    // Check if user has a pending action
    const pending = db.getPendingAction(telegramId);
    
    if (pending) {
      if (pending.type === 'create_country') {
        await bot.handleCountryName(ctx, text);
      } else if (pending.type === 'birth_choice') {
        // Handle birth choice
        db.clearPendingAction(telegramId);
        await ctx.reply('✅ انتخاب شما ثبت شد. به دنیای نت‌رین سایبراسفیر خوش آمدید!', bot.mainMenuKeyboard);
      }
    }
  });
  
  // Launch the bot
  bot.launch();
  
  // Auto-save state every 5 minutes
  setInterval(() => {
    db.saveState();
  }, 5 * 60 * 1000);
  
  // Save on exit
  process.on('exit', () => {
    db.saveState();
  });
  
}).catch(err => {
  console.error('❌ Error loading game state:', err);
  process.exit(1);
});
