# Netrain Cybersphere - Complete Telegram Bot

## 🌐 Overview

**Netrain Cybersphere** is a multiverse simulation game built on blockchain technology, accessible through Telegram bot and other interfaces. It recreates real-world political, economic, and social structures in a gamified environment.

## ✨ Features

### Core Systems
- **User System**: Birth, life, death, and rebirth mechanics
- **Country System**: Create nations with governments, currencies, and laws
- **Family System**: Marriage, children, and orphanages
- **Economic System**: Jobs, banks, taxes, and wealth management
- **Healthcare System**: Public and private hospitals
- **Judicial System**: Courts, prisons, and bail system
- **International Organizations**: UN, IAEA, Interpol with donation-based leadership
- **Battle System**: PvP combat, assassination, and wars
- **Hero/Villain System**: Magic and science power paths

### Technical Architecture
- **Modular Design**: Separated models, services, handlers, and keyboards
- **Persistent Storage**: JSON-based state saving/loading
- **API Ready**: Central API for multiple interface support
- **Blockchain Ready**: Designed for future blockchain integration

## 🚀 Quick Start

### Prerequisites
- Node.js v16+
- npm or yarn
- Telegram Bot Token

### Installation

```bash
cd netrain-cybersphere
npm install
```

### Configuration

Create a `.env` file:

```env
BOT_TOKEN=your_telegram_bot_token_here
API_PORT=3000
NODE_ENV=development
```

### Run the Bot

```bash
npm start
```

## 📱 Bot Commands

| Command | Description |
|---------|-------------|
| `/start` | Start the game |
| `/menu` | Show main menu |
| `/help` | Show help message |

## 🎮 Menu Options

### Main Menu
- 👤 Profile - View your status
- 🏥 Hospital - Healthcare services
- 💼 Job - Employment options
- 🏦 Bank - Financial services
- 👨‍👩‍👧‍👦 Family - Manage family
- 🏛️ Country - Nation management
- ⚖️ Court - Legal system
- 🌍 Organizations - International bodies
- ⚔️ Battle - Combat system
- 🦸 Heroes - Power acquisition
- 🔄 Rebirth - Start anew
- ❓ Help - Game guide

## 📁 Project Structure

```
netrain-cybersphere/
├── index.js                 # Main entry point
├── api.js                   # REST API server
├── package.json             # Dependencies
├── .env                     # Environment variables
├── bot/
│   ├── handlers/
│   │   └── BotHandler.js    # Main bot logic
│   └── keyboards/
│       └── index.js         # All keyboard layouts
├── core/
│   ├── models/
│   │   ├── User.js          # User model
│   │   ├── Country.js       # Country model
│   │   ├── Organization.js  # Int'l organization model
│   │   └── Family.js        # Family model
│   └── services/
│       └── GameStateManager.js  # State management
├── data/
│   └── json/                # Saved game state
└── README.md                # This file
```

## 🎯 Game Mechanics

### Birth & Rebirth
- New users start as newborns
- Must join a family or go to orphanage
- Rebirth costs 1000 coins (after death)

### Countries
- Create with custom name and currency
- Government types: Democracy, Monarchy, Dictatorship
- Treasury managed through taxes and fees
- Can form alliances and declare wars

### Healthcare
- **Public Hospital**: Free treatment, 5-minute wait
- **Private Hospital**: Instant treatment, 1000 coins

### Power System
- **Magic Path**: Supernatural abilities through magic schools
- **Science Path**: Advanced technology through universities
- Power level increases with training

### International Organizations
- President = highest donor
- Democratic voting on agenda items
- Members: Countries with representation

## 🔮 Future Roadmap

- [ ] Blockchain integration for immutable records
- [ ] Web interface
- [ ] Mobile app
- [ ] 3D world interface
- [ ] Enhanced battle system
- [ ] Complete family/adoption system
- [ ] Full judicial process
- [ ] Economic market system
- [ ] Multiverse connections via superheroes

## 📝 License

MIT License

## 🤝 Contributing

Contributions welcome! Please read our contributing guidelines first.

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

**Netrain Cybersphere** - A living simulation of society, economy, and power across multiple worlds.
