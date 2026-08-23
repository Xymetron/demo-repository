/**
 * Game State Manager - Central storage and management
 */

const fs = require('fs').promises;
const path = require('path');

class GameStateManager {
  constructor(dataPath = './data/json') {
    this.dataPath = dataPath;
    this.state = {
      users: new Map(),
      countries: new Map(),
      organizations: new Map(),
      families: new Map(),
      orphanages: new Map(),
      hospitals: new Map(),
      courts: new Map(),
      prisons: new Map(),
      battles: new Map(),
      heroes: new Map(),
      worlds: new Map() // For multiverse
    };
    this.pendingActions = new Map(); // For callback query handling
  }

  // Save state to JSON files
  async saveState() {
    try {
      const saves = [];
      
      for (const [key, value] of Object.entries(this.state)) {
        if (value instanceof Map) {
          const data = Array.from(value.entries()).map(([id, obj]) => ({
            id,
            data: obj.toJSON ? obj.toJSON() : obj
          }));
          saves.push(
            fs.writeFile(
              path.join(this.dataPath, `${key}.json`),
              JSON.stringify(data, null, 2)
            )
          );
        }
      }
      
      await Promise.all(saves);
      console.log('✅ Game state saved');
    } catch (error) {
      console.error('❌ Error saving state:', error);
    }
  }

  // Load state from JSON files
  async loadState() {
    try {
      const files = ['users', 'countries', 'organizations', 'families', 'orphanages', 'hospitals', 'courts', 'prisons', 'battles', 'heroes', 'worlds'];
      
      for (const file of files) {
        try {
          const filePath = path.join(this.dataPath, `${file}.json`);
          const data = await fs.readFile(filePath, 'utf-8');
          const items = JSON.parse(data);
          
          this.state[file] = new Map();
          items.forEach(({ id, data }) => {
            this.state[file].set(id, data);
          });
          
          console.log(`✅ Loaded ${items.length} ${file}`);
        } catch (err) {
          // File doesn't exist yet, that's okay
          console.log(`📄 No saved ${file} found`);
        }
      }
    } catch (error) {
      console.error('❌ Error loading state:', error);
    }
  }

  // User operations
  addUser(user) {
    this.state.users.set(user.telegramId, user);
  }

  getUser(telegramId) {
    return this.state.users.get(telegramId);
  }

  getUserById(userId) {
    for (const user of this.state.users.values()) {
      if (user.id === userId) return user;
    }
    return null;
  }

  updateUser(telegramId, updates) {
    const user = this.getUser(telegramId);
    if (user) {
      Object.assign(user, updates);
      return true;
    }
    return false;
  }

  removeUser(telegramId) {
    return this.state.users.delete(telegramId);
  }

  getAllUsers() {
    return Array.from(this.state.users.values());
  }

  // Country operations
  addCountry(country) {
    this.state.countries.set(country.id, country);
  }

  getCountry(countryId) {
    return this.state.countries.get(countryId);
  }

  updateCountry(countryId, updates) {
    const country = this.getCountry(countryId);
    if (country) {
      Object.assign(country, updates);
      return true;
    }
    return false;
  }

  removeCountry(countryId) {
    return this.state.countries.delete(countryId);
  }

  getAllCountries() {
    return Array.from(this.state.countries.values());
  }

  // Organization operations
  addOrganization(org) {
    this.state.organizations.set(org.id, org);
  }

  getOrganization(orgId) {
    return this.state.organizations.get(orgId);
  }

  updateOrganization(orgId, updates) {
    const org = this.getOrganization(orgId);
    if (org) {
      Object.assign(org, updates);
      return true;
    }
    return false;
  }

  removeOrganization(orgId) {
    return this.state.organizations.delete(orgId);
  }

  getAllOrganizations() {
    return Array.from(this.state.organizations.values());
  }

  // Family operations
  addFamily(family) {
    this.state.families.set(family.id, family);
  }

  getFamily(familyId) {
    return this.state.families.get(familyId);
  }

  updateFamily(familyId, updates) {
    const family = this.getFamily(familyId);
    if (family) {
      Object.assign(family, updates);
      return true;
    }
    return false;
  }

  removeFamily(familyId) {
    return this.state.families.delete(familyId);
  }

  getAllFamilies() {
    return Array.from(this.state.families.values());
  }

  // Pending actions (for callback handling)
  setPendingAction(userId, action) {
    this.pendingActions.set(userId, {
      action,
      timestamp: Date.now()
    });
    
    // Auto-expire after 5 minutes
    setTimeout(() => {
      this.pendingActions.delete(userId);
    }, 5 * 60 * 1000);
  }

  getPendingAction(userId) {
    const pending = this.pendingActions.get(userId);
    if (pending && Date.now() - pending.timestamp < 5 * 60 * 1000) {
      return pending.action;
    }
    this.pendingActions.delete(userId);
    return null;
  }

  clearPendingAction(userId) {
    return this.pendingActions.delete(userId);
  }

  // Get full game state summary
  getSummary() {
    return {
      usersCount: this.state.users.size,
      countriesCount: this.state.countries.size,
      organizationsCount: this.state.organizations.size,
      familiesCount: this.state.families.size,
      orphanagesCount: this.state.orphanages.size,
      hospitalsCount: this.state.hospitals.size,
      courtsCount: this.state.courts.size,
      prisonsCount: this.state.prisons.size,
      battlesCount: this.state.battles.size,
      heroesCount: this.state.heroes.size,
      worldsCount: this.state.worlds.size,
      timestamp: Date.now()
    };
  }

  // Export entire state
  exportState() {
    const exported = {};
    for (const [key, value] of Object.entries(this.state)) {
      if (value instanceof Map) {
        exported[key] = Array.from(value.entries()).map(([id, obj]) => ({
          id,
          data: obj.toJSON ? obj.toJSON() : obj
        }));
      } else {
        exported[key] = value;
      }
    }
    return exported;
  }
}

// Singleton instance
let gameStateManager = null;

function getGameStateManager() {
  if (!gameStateManager) {
    gameStateManager = new GameStateManager();
  }
  return gameStateManager;
}

module.exports = { GameStateManager, getGameStateManager };
