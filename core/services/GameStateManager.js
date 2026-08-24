/**
 * Xymetron Core - GameStateManager Service
 * Central state management for all game entities
 */

const fs = require('fs');
const path = require('path');

class GameStateManager {
  constructor() {
    this.dataPath = path.join(__dirname, '../../data/json');
    this.users = new Map();
    this.countries = new Map();
    this.organizations = new Map();
    this.families = new Map();
    this.companies = new Map();
    this.schools = new Map();
    this.combatLog = [];
    
    if (!fs.existsSync(this.dataPath)) {
      fs.mkdirSync(this.dataPath, { recursive: true });
    }
  }

  async load() {
    try {
      await this.loadUsers();
      await this.loadCountries();
      await this.loadOrganizations();
      await this.loadFamilies();
      await this.loadCompanies();
      await this.loadSchools();
      
      console.log(`✅ GameState loaded: ${this.users.size} users, ${this.countries.size} countries`);
      return true;
    } catch (error) {
      console.error('❌ Error loading game state:', error.message);
      return false;
    }
  }

  async save() {
    try {
      await this.saveUsers();
      await this.saveCountries();
      await this.saveOrganizations();
      await this.saveFamilies();
      await this.saveCompanies();
      await this.saveSchools();
      console.log('💾 Game state saved');
      return true;
    } catch (error) {
      console.error('❌ Error saving game state:', error.message);
      return false;
    }
  }

  async loadUsers() {
    const filePath = path.join(this.dataPath, 'users.json');
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(content);
      if (Array.isArray(data)) {
        data.forEach(user => {
          this.users.set(user.id, user);
        });
      }
    }
  }

  async saveUsers() {
    const filePath = path.join(this.dataPath, 'users.json');
    const data = Array.from(this.users.values());
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  }

  addUser(user) {
    this.users.set(user.id, user.toJSON ? user.toJSON() : user);
  }

  getUser(id) {
    return this.users.get(id);
  }

  getUserByTelegramId(telegramId) {
    return Array.from(this.users.values()).find(u => u.telegramId === telegramId);
  }

  updateUser(user) {
    if (user.toJSON) {
      this.users.set(user.id, user.toJSON());
    } else {
      this.users.set(user.id, user);
    }
  }

  deleteUser(id) {
    return this.users.delete(id);
  }

  async loadCountries() {
    const filePath = path.join(this.dataPath, 'countries.json');
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(content);
      if (Array.isArray(data)) {
        data.forEach(country => {
          this.countries.set(country.id, country);
        });
      }
    }
  }

  async saveCountries() {
    const filePath = path.join(this.dataPath, 'countries.json');
    const data = Array.from(this.countries.values());
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  }

  addCountry(country) {
    this.countries.set(country.id, country.toJSON ? country.toJSON() : country);
  }

  getCountry(id) {
    return this.countries.get(id);
  }

  updateCountry(country) {
    if (country.toJSON) {
      this.countries.set(country.id, country.toJSON());
    } else {
      this.countries.set(country.id, country);
    }
  }

  deleteCountry(id) {
    return this.countries.delete(id);
  }

  async loadOrganizations() {
    const filePath = path.join(this.dataPath, 'organizations.json');
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(content);
      if (Array.isArray(data)) {
        data.forEach(org => {
          this.organizations.set(org.id, org);
        });
      }
    } else {
      this.createDefaultOrgs();
    }
  }

  createDefaultOrgs() {
    const defaultOrgs = [
      { id: 'org_un', name: 'سازمان ملل متحد', type: 'international', members: [], leader: null },
      { id: 'org_iaea', name: 'آژانس انرژی اتمی', type: 'international', members: [], leader: null },
      { id: 'org_interpol', name: 'اینترپل', type: 'international', members: [], leader: null },
      { id: 'org_imf', name: 'صندوق بین‌المللی پول', type: 'economic', members: [], leader: null },
      { id: 'org_who', name: 'سازمان بهداشت جهانی', type: 'health', members: [], leader: null },
      { id: 'org_unicef', name: 'سازمان حمایت از کودکان', type: 'humanitarian', members: [], leader: null }
    ];
    defaultOrgs.forEach(org => {
      this.organizations.set(org.id, org);
    });
    this.saveOrganizations();
  }

  async saveOrganizations() {
    const filePath = path.join(this.dataPath, 'organizations.json');
    const data = Array.from(this.organizations.values());
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  }

  addOrganization(org) {
    this.organizations.set(org.id, org);
  }

  getOrganization(id) {
    return this.organizations.get(id);
  }

  async loadFamilies() {
    const filePath = path.join(this.dataPath, 'families.json');
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(content);
      if (Array.isArray(data)) {
        data.forEach(family => {
          this.families.set(family.id, family);
        });
      }
    }
  }

  async saveFamilies() {
    const filePath = path.join(this.dataPath, 'families.json');
    const data = Array.from(this.families.values());
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  }

  addFamily(family) {
    this.families.set(family.id, family);
  }

  getFamily(id) {
    return this.families.get(id);
  }

  async loadCompanies() {
    const filePath = path.join(this.dataPath, 'companies.json');
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(content);
      if (Array.isArray(data)) {
        data.forEach(company => {
          this.companies.set(company.id, company);
        });
      }
    }
  }

  async saveCompanies() {
    const filePath = path.join(this.dataPath, 'companies.json');
    const data = Array.from(this.companies.values());
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  }

  addCompany(company) {
    this.companies.set(company.id, company.toJSON ? company.toJSON() : company);
  }

  getCompany(id) {
    return this.companies.get(id);
  }

  async loadSchools() {
    const filePath = path.join(this.dataPath, 'schools.json');
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(content);
      if (Array.isArray(data)) {
        data.forEach(school => {
          this.schools.set(school.id, school);
        });
      }
    }
  }

  async saveSchools() {
    const filePath = path.join(this.dataPath, 'schools.json');
    const data = Array.from(this.schools.values());
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  }

  addSchool(school) {
    this.schools.set(school.id, school.toJSON ? school.toJSON() : school);
  }

  getSchool(id) {
    return this.schools.get(id);
  }

  logCombat(event) {
    this.combatLog.push({ ...event, loggedAt: Date.now() });
    if (this.combatLog.length > 1000) {
      this.combatLog.shift();
    }
  }

  getCombatHistory(userId, limit = 50) {
    return this.combatLog
      .filter(event => 
        event.attackerId === userId || 
        event.defenderId === userId ||
        event.assassinId === userId ||
        event.targetId === userId
      )
      .slice(-limit);
  }

  getStats() {
    return {
      users: this.users.size,
      countries: this.countries.size,
      organizations: this.organizations.size,
      families: this.families.size,
      companies: this.companies.size,
      schools: this.schools.size,
      combatEvents: this.combatLog.length
    };
  }
}

module.exports = new GameStateManager();
