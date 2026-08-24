/**
 * Xymetron - NetRain Cybersphere
 * Main entry point for the Telegram Bot
 */

require('dotenv').config();
const gameState = require('./core/services/GameStateManager');
const BotHandler = require('./bot/handlers/BotHandler');

// Validate environment
if (!process.env.BOT_TOKEN) {
  console.error('❌ BOT_TOKEN not found in environment variables!');
  console.error('Please create a .env file with your bot token.');
  console.error('Example: BOT_TOKEN=1234567890:AABbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqR');
  process.exit(1);
}

// Initialize and start
async function main() {
  console.log('🚀 Starting Xymetron - NetRain Cybersphere...');
  
  // Load game state
  await gameState.load();
  
  // Start auto-save every 5 minutes
  setInterval(async () => {
    await gameState.save();
  }, 5 * 60 * 1000);
  
  // Create and start bot
  const bot = new BotHandler(process.env.BOT_TOKEN);
  bot.start();
  
  console.log('✅ Bot is running!');
  console.log(`📊 Game Stats: ${JSON.stringify(gameState.getStats())}`);
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
