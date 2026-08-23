# Netrain Cybersphere - Multiverse Simulation

## 🌐 Project Overview

**Netrain Cybersphere** is a blockchain-based multiverse simulation that recreates real-world political, economic, and social structures. The Telegram bot is just one interface to this expansive ecosystem.

## 🏗️ Architecture

### Core Layers

1. **Social-Political Simulation** - 1:1 replication of real-world structures
2. **Decentralized Infrastructure** - Blockchain + Central API + Multiple Interfaces
3. **Superhero Narrative** - Heroes, villains, power acquisition, multi-scale conflicts

### Technical Stack

- **Runtime**: Node.js
- **Bot Framework**: Telegraf (Telegram Bot API)
- **Storage**: In-memory (development) → Blockchain (production)
- **API**: RESTful central API for all interfaces

## 📋 Features Implemented

### ✅ Current Implementation

- **User System**
  - Birth/rebirth mechanics
  - Health, wealth, age tracking
  - Family relationships
  - Life/death cycles

- **Country System**
  - Create nations with unique currencies
  - Government structures (democracy, monarchy, etc.)
  - Treasury management
  - Citizen registration

- **International Organizations**
  - UN-like organizations
  - Donation-based presidency
  - Democratic voting system
  - Member countries

- **Healthcare System**
  - Public hospitals (free, waiting time)
  - Private hospitals (paid, instant)
  - Patient management

- **Judicial System**
  - Court cases
  - Prison system
  - Bail payment mechanism

- **Family System**
  - Marriage and children
  - Orphanages
  - Adoption mechanisms

### 🚧 Coming Soon

- Blockchain integration
- Job system
- Economic trading
- Superhero/villain mechanics
- Magic/technology power paths
- Multi-world (multiverse) support
- 3D interface
- Web/mobile apps

## 🚀 Quick Start

### Prerequisites

- Node.js v16+
- npm
- Telegram Bot Token

### Installation

```bash
# Clone the repository
cd netrain-cybersphere

# Install dependencies
npm install

# Create .env file with your bot token
echo "BOT_TOKEN=your_telegram_bot_token_here" > .env

# Start the bot
node index.js
```

### Bot Commands

| Command | Description |
|---------|-------------|
| `/start` | Start the game |
| `/status` | Check your status |
| `/create_country [name]` | Create a new country |
| `/hospital` | Access hospital services |
| `/organizations` | View international organizations |
| `/help` | Show available commands |

## 📖 Game Mechanics

### Birth & Rebirth

New users enter as newborns and must:
1. Join an existing family, OR
2. Go to an orphanage, OR
3. Create a new country (if first user)

### Healthcare

- **Public Hospital**: Free treatment with waiting time
- **Private Hospital**: Instant treatment for 1000 coins

### Judicial System

- Courts handle criminal cases
- Prisons hold convicted individuals
- Bail system allows early release for payment
- Revenue goes to government treasury

### International Relations

- Countries can form alliances
- International organizations exist (UN, IAEA, Interpol, etc.)
- Top donor becomes organization president
- President has managerial role but no veto power

## 🔮 Future Roadmap

### Phase 1: Core Systems (Current)
- [x] Basic user lifecycle
- [x] Country creation
- [x] Hospital system
- [ ] Complete family system
- [ ] Job market

### Phase 2: Economy & Politics
- [ ] Taxation system
- [ ] Company creation
- [ ] Trade between countries
- [ ] Elections
- [ ] Laws & legislation

### Phase 3: Conflict & Combat
- [ ] PvP mechanics
- [ ] Military system
- [ ] Crime & law enforcement
- [ ] Terrorism & counter-terrorism

### Phase 4: Superheroes & Multiverse
- [ ] Power acquisition (magic/tech)
- [ ] Hero/villain creation
- [ ] Multi-world support
- [ ] Cross-world travel

### Phase 5: Decentralization
- [ ] Blockchain integration
- [ ] Smart contracts
- [ ] NFT assets
- [ ] DAO governance

### Phase 6: Multiple Interfaces
- [ ] Web application
- [ ] Mobile app
- [ ] 3D world
- [ ] Custom interface API

## 🏛️ System Classes

### User
Represents a player with health, wealth, family, country affiliation, and life status.

### Country
Nation-state with currency, treasury, government, citizens, and foreign relations.

### InternationalOrganization
Global organization with member countries, donation-based presidency, and agenda.

### Family
Family unit with parents, children, and shared wealth.

### Hospital
Medical facility (public or private) with patient management.

### Court
Judicial body handling criminal cases.

### Prison
Correctional facility with inmates and bail system.

## 📝 Development Guidelines

### Adding New Features

1. Create class in appropriate module
2. Add to gameState
3. Implement bot commands
4. Update documentation
5. Test thoroughly

### Code Style

- Use ES6+ features
- Follow async/await patterns
- Add JSDoc comments
- Handle errors gracefully
- Keep functions small and focused

## 🤝 Contributing

This is an open project. To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

ISC

## 🌟 Vision

Netrain Cybersphere aims to create a living, breathing digital universe where:
- Every action is recorded on blockchain
- Users shape politics, economy, and society
- Stories emerge from player interactions
- Multiple interfaces provide access to the same core world
- The multiverse expands infinitely through community contributions

---

**Built with ❤️ by the Netrain Community**
