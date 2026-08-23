/**
 * Country Model - Represents a nation in the game
 */

const { v4: uuidv4 } = require('uuid');

class Country {
  constructor(name, creatorId, telegramGroupId = null) {
    this.id = uuidv4();
    this.name = name;
    this.creatorId = creatorId;
    this.telegramGroupId = telegramGroupId;
    this.currency = `${name} Coin`;
    this.treasury = 0;
    this.citizens = [];
    this.government = {
      type: 'democracy', // democracy, monarchy, dictatorship
      president: null,
      king: null,
      primeMinister: null,
      ministers: [],
      parliament: []
    };
    this.laws = [];
    this.allies = [];
    this.enemies = [];
    this.wars = [];
    this.treaties = [];
    this.hospitals = {
      public: [],
      private: []
    };
    this.prisons = [];
    this.courts = [];
    this.createdAt = Date.now();
  }

  addCitizen(userId) {
    if (!this.citizens.includes(userId)) {
      this.citizens.push(userId);
      return true;
    }
    return false;
  }

  removeCitizen(userId) {
    const index = this.citizens.indexOf(userId);
    if (index > -1) {
      this.citizens.splice(index, 1);
      return true;
    }
    return false;
  }

  getCitizenCount() {
    return this.citizens.length;
  }

  // Add funds to treasury
  addToTreasury(amount) {
    this.treasury += amount;
  }

  // Remove funds from treasury
  removeFromTreasury(amount) {
    if (this.treasury >= amount) {
      this.treasury -= amount;
      return true;
    }
    return false;
  }

  // Set government type
  setGovernmentType(type) {
    const validTypes = ['democracy', 'monarchy', 'dictatorship'];
    if (validTypes.includes(type)) {
      this.government.type = type;
      return true;
    }
    return false;
  }

  // Add law
  addLaw(law) {
    this.laws.push({
      ...law,
      createdAt: Date.now()
    });
  }

  // Add ally
  addAlly(countryId) {
    if (!this.allies.includes(countryId)) {
      this.allies.push(countryId);
      return true;
    }
    return false;
  }

  // Add enemy
  addEnemy(countryId) {
    if (!this.enemies.includes(countryId)) {
      this.enemies.push(countryId);
      return true;
    }
    return false;
  }

  // Declare war
  declareWar(enemyCountryId, reason) {
    this.addEnemy(enemyCountryId);
    this.wars.push({
      enemyId: enemyCountryId,
      reason,
      startedAt: Date.now(),
      endedAt: null,
      status: 'ongoing'
    });
  }

  // Make peace
  makePeace(enemyCountryId) {
    const enemyIndex = this.enemies.indexOf(enemyCountryId);
    if (enemyIndex > -1) {
      this.enemies.splice(enemyIndex, 1);
    }
    
    const war = this.wars.find(w => w.enemyId === enemyCountryId && w.status === 'ongoing');
    if (war) {
      war.status = 'ended';
      war.endedAt = Date.now();
    }
  }

  // Create treaty
  createTreaty(otherCountryId, type, terms) {
    const treaty = {
      id: uuidv4(),
      withCountry: otherCountryId,
      type, // alliance, trade, non-aggression, etc.
      terms,
      createdAt: Date.now(),
      active: true
    };
    this.treaties.push(treaty);
    return treaty;
  }

  // Get full info
  getInfo() {
    return {
      id: this.id,
      name: this.name,
      currency: this.currency,
      treasury: this.treasury,
      citizenCount: this.getCitizenCount(),
      governmentType: this.government.type,
      leader: this.government.president || this.government.king,
      alliesCount: this.allies.length,
      enemiesCount: this.enemies.length,
      warsCount: this.wars.filter(w => w.status === 'ongoing').length,
      lawsCount: this.laws.length,
      createdAt: this.createdAt
    };
  }

  // Serialize for storage
  toJSON() {
    return {
      ...this.getInfo(),
      citizens: this.citizens,
      government: this.government,
      laws: this.laws,
      allies: this.allies,
      enemies: this.enemies,
      wars: this.wars,
      treaties: this.treaties
    };
  }
}

module.exports = Country;
