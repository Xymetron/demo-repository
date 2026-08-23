/**
 * Netrain Cybersphere - Core Game Engine
 * Main entry point for the game logic
 */

const { Telegraf } = require('telegraf');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

// Initialize Telegram Bot
const bot = new Telegraf(process.env.BOT_TOKEN);

// In-memory storage (will be replaced with blockchain in production)
const gameState = {
  users: new Map(),
  countries: new Map(),
  organizations: new Map(),
  families: new Map(),
  orphanages: new Map(),
  hospitals: new Map(),
  courts: new Map(),
  prisons: new Map()
};

/**
 * User Class - Represents a player in the game
 */
class User {
  constructor(telegramId, username) {
    this.id = uuidv4();
    this.telegramId = telegramId;
    this.username = username;
    this.countryId = null;
    this.familyId = null;
    this.isAlive = true;
    this.health = 100;
    this.age = 0; // 0 = newborn, will grow over time
    this.wealth = 0;
    this.job = null;
    this.role = 'citizen'; // citizen, official, criminal, etc.
    this.status = 'healthy'; // healthy, injured, hospitalized
    this.createdAt = Date.now();
  }
}

/**
 * Country Class - Represents a nation in the game
 */
class Country {
  constructor(name, groupId) {
    this.id = uuidv4();
    this.name = name;
    this.telegramGroupId = groupId;
    this.currency = `${name} Coin`;
    this.treasury = 0;
    this.citizens = [];
    this.government = {
      type: 'democracy', // democracy, monarchy, etc.
      president: null,
      ministers: []
    };
    this.laws = [];
    this.allies = [];
    this.enemies = [];
    this.createdAt = Date.now();
  }

  addCitizen(userId) {
    if (!this.citizens.includes(userId)) {
      this.citizens.push(userId);
    }
  }
}

/**
 * International Organization Class
 */
class InternationalOrganization {
  constructor(name) {
    this.id = uuidv4();
    this.name = name;
    this.members = [];
    this.president = null; // Country with highest donations
    this.donations = new Map(); // countryId -> amount
    this.agenda = [];
  }

  addMember(countryId) {
    if (!this.members.includes(countryId)) {
      this.members.push(countryId);
    }
  }

  donate(countryId, amount) {
    const current = this.donations.get(countryId) || 0;
    this.donations.set(countryId, current + amount);
    
    // Update president based on highest donation
    let maxDonation = 0;
    let newPresident = null;
    this.donations.forEach((amt, cId) => {
      if (amt > maxDonation) {
        maxDonation = amt;
        newPresident = cId;
      }
    });
    
    if (newPresident !== this.president) {
      this.president = newPresident;
      return true; // President changed
    }
    return false;
  }
}

/**
 * Family Class
 */
class Family {
  constructor() {
    this.id = uuidv4();
    this.parents = [];
    this.children = [];
    this.wealth = 0;
  }

  addChild(childId) {
    this.children.push(childId);
  }
}

/**
 * Hospital Class
 */
class Hospital {
  constructor(countryId, isPrivate = false) {
    this.id = uuidv4();
    this.countryId = countryId;
    this.isPrivate = isPrivate;
    this.patients = [];
    this.treatmentCost = isPrivate ? 1000 : 0;
  }

  admitPatient(userId) {
    this.patients.push({
      userId,
      admittedAt: Date.now(),
      treated: false
    });
  }

  treatPatient(userId) {
    const patient = this.patients.find(p => p.userId === userId);
    if (patient) {
      patient.treated = true;
      return true;
    }
    return false;
  }
}

/**
 * Court System
 */
class Court {
  constructor(countryId) {
    this.id = uuidv4();
    this.countryId = countryId;
    this.judge = null;
    this.cases = [];
  }

  openCase(defendantId, charges) {
    const caseId = uuidv4();
    this.cases.push({
      id: caseId,
      defendantId,
      charges,
      verdict: null,
      sentence: null,
      bailAmount: 0
    });
    return caseId;
  }
}

/**
 * Prison System
 */
class Prison {
  constructor(countryId) {
    this.id = uuidv4();
    this.countryId = countryId;
    this.inmates = [];
    this.capacity = 100;
  }

  addInmate(userId, sentenceLength, bailAmount = 0) {
    this.inmates.push({
      userId,
      sentenceLength,
      remainingTime: sentenceLength,
      bailAmount,
      admittedAt: Date.now()
    });
  }

  payBail(userId) {
    const inmate = this.inmates.find(i => i.userId === userId);
    if (inmate && inmate.bailAmount > 0) {
      this.inmates = this.inmates.filter(i => i.userId !== userId);
      return { success: true, amount: inmate.bailAmount };
    }
    return { success: false };
  }
}

// Bot Commands
bot.start((ctx) => {
  const telegramId = ctx.from.id;
  const username = ctx.from.username || ctx.from.first_name;
  
  // Check if user exists
  let user = gameState.users.get(telegramId);
  
  if (!user) {
    // New user - must be born into the game
    ctx.reply(
      `👋 Welcome to Netrain Cybersphere!\n\n` +
      `You are about to enter a multiverse simulation.\n` +
      `Since you're new, you'll start as a newborn.\n\n` +
      `Would you like to:\n` +
      `1️⃣ Join an existing family\n` +
      `2️⃣ Go to an orphanage\n` +
      `3️⃣ Create a new country (if you're the first)`
    );
  } else {
    ctx.reply(`Welcome back, ${user.username}! Your status: ${user.status}`);
  }
});

bot.command('status', (ctx) => {
  const telegramId = ctx.from.id;
  const user = gameState.users.get(telegramId);
  
  if (!user) {
    ctx.reply('You need to start the game first. Use /start');
    return;
  }
  
  ctx.reply(
    `📊 Your Status:\n` +
    `━━━━━━━━━━━━━━━━\n` +
    `👤 Name: ${user.username}\n` +
    `❤️ Health: ${user.health}\n` +
    `💰 Wealth: ${user.wealth}\n` +
    `🏛️ Country: ${user.countryId || 'None'}\n` +
    `👨‍👩‍👧‍👦 Family: ${user.familyId || 'None'}\n` +
    `💼 Job: ${user.job || 'Unemployed'}\n` +
    `☠️ Alive: ${user.isAlive ? 'Yes' : 'No'}\n` +
    `━━━━━━━━━━━━━━━━`
  );
});

bot.command('create_country', (ctx) => {
  const countryName = ctx.message.text.split(' ').slice(1).join(' ');
  
  if (!countryName) {
    ctx.reply('Please provide a country name: /create_country [Country Name]');
    return;
  }
  
  const country = new Country(countryName, ctx.chat.id);
  gameState.countries.set(country.id, country);
  
  // Make the creator the first citizen and president
  const user = gameState.users.get(ctx.from.id);
  if (user) {
    user.countryId = country.id;
    user.role = 'president';
    country.addCitizen(user.id);
    country.government.president = user.id;
  }
  
  ctx.reply(`🎉 Country "${countryName}" has been created!\nYou are now the president.`);
});

bot.command('hospital', (ctx) => {
  const telegramId = ctx.from.id;
  const user = gameState.users.get(telegramId);
  
  if (!user || !user.countryId) {
    ctx.reply('You need to join a country first.');
    return;
  }
  
  ctx.reply(
    `🏥 Hospital Services:\n` +
    `━━━━━━━━━━━━━━━━\n` +
    `1️⃣ Public Hospital - Free treatment (waiting time applies)\n` +
    `2️⃣ Private Hospital - Instant treatment (1000 coins)\n\n` +
    `Reply with 1 or 2 to choose.`
  );
});

bot.command('organizations', (ctx) => {
  const orgs = Array.from(gameState.organizations.values());
  
  if (orgs.length === 0) {
    ctx.reply('No international organizations exist yet.');
    return;
  }
  
  let message = '🌍 International Organizations:\n━━━━━━━━━━━━━━━━\n';
  orgs.forEach(org => {
    message += `\n🏛️ ${org.name}\n`;
    message += `   President: ${org.president || 'None'}\n`;
    message += `   Members: ${org.members.length}\n`;
  });
  
  ctx.reply(message);
});

bot.command('help', (ctx) => {
  ctx.reply(
    `📚 Available Commands:\n` +
    `━━━━━━━━━━━━━━━━\n` +
    `/start - Start the game\n` +
    `/status - Check your status\n` +
    `/create_country [name] - Create a new country\n` +
    `/hospital - Access hospital services\n` +
    `/organizations - View international organizations\n` +
    `/family - Manage family\n` +
    `/work - Find a job\n` +
    `/court - Access court system\n`
  );
});

// Error handling
bot.catch((err, ctx) => {
  console.error('Bot error:', err);
  ctx.reply('An error occurred. Please try again later.');
});

// Start the bot
console.log('🚀 Netrain Cybersphere Bot is starting...');
bot.launch().then(() => {
  console.log('✅ Bot launched successfully!');
}).catch(err => {
  console.error('❌ Failed to launch bot:', err);
});

// Enable graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

module.exports = { gameState, User, Country, InternationalOrganization, Family, Hospital, Court, Prison };
