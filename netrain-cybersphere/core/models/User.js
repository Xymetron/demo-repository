/**
 * User Model - نت‌رین سایبراسفیر
 * Represents a citizen in the Cybersphere multiverse
 */

const { v4: uuidv4 } = require('uuid');

class User {
  constructor(telegramId, username = null, firstName = null) {
    this.id = uuidv4();
    this.telegramId = telegramId.toString();
    this.username = username;
    this.firstName = firstName;
    
    // Life stats
    this.age = 0; // Newborn
    this.health = 100;
    this.isAlive = true;
    this.gender = Math.random() > 0.5 ? 'male' : 'female';
    
    // Economic status
    this.balance = 0;
    this.job = null;
    this.company = null;
    this.income = 0;
    
    // Political status
    this.countryId = null;
    this.citizenshipStatus = 'none'; // none, citizen, resident, refugee
    this.politicalRole = 'citizen'; // citizen, president, minister, judge, etc.
    this.votingPower = 1;
    
    // Family status
    this.familyId = null;
    this.parentIds = [];
    this.childIds = [];
    this.spouseId = null;
    this.married = false;
    
    // Social status
    this.reputation = 50; // 0-100
    this.criminalRecord = [];
    this.isInPrison = false;
    this.prisonReleaseDate = null;
    
    // Hero/Villain path
    this.powerPath = null; // magic, technology, martial, innate
    this.powerLevel = 0;
    this.faction = null; // hero, villain, neutral
    this.abilities = [];
    
    // Game state
    this.createdAt = Date.now();
    this.lastActiveAt = Date.now();
    this.playMode = 'solo'; // solo, group
    this.currentGroupId = null;
  }

  // Life methods
  damage(amount) {
    if (!this.isAlive) return false;
    this.health = Math.max(0, this.health - amount);
    if (this.health === 0) {
      this.die();
      return true;
    }
    return false;
  }

  heal(amount) {
    if (!this.isAlive) return false;
    this.health = Math.min(100, this.health + amount);
    return true;
  }

  die() {
    this.isAlive = false;
    this.health = 0;
    // Release from job
    if (this.job) {
      this.job = null;
      this.income = 0;
    }
    // Release spouse
    if (this.spouseId) {
      this.spouseId = null;
      this.married = false;
    }
  }

  reborn(newGroupId = null) {
    this.isAlive = true;
    this.health = 100;
    this.age = 0;
    this.balance = 0;
    this.job = null;
    this.income = 0;
    this.politicalRole = 'citizen';
    this.criminalRecord = [];
    this.isInPrison = false;
    this.prisonReleaseDate = null;
    this.powerLevel = 0;
    this.abilities = [];
    this.currentGroupId = newGroupId;
    this.createdAt = Date.now();
  }

  ageUp(years = 1) {
    if (!this.isAlive) return;
    this.age += years;
    if (this.age >= 80) {
      // Higher chance of natural death after 80
      if (Math.random() < 0.1 * years) {
        this.die();
      }
    }
  }

  // Economic methods
  addBalance(amount) {
    this.balance += amount;
    return true;
  }

  removeBalance(amount) {
    if (this.balance >= amount) {
      this.balance -= amount;
      return true;
    }
    return false;
  }

  setJob(jobTitle, income) {
    this.job = jobTitle;
    this.income = income;
  }

  // Political methods
  joinCountry(countryId, status = 'citizen') {
    this.countryId = countryId;
    this.citizenshipStatus = status;
  }

  leaveCountry() {
    this.countryId = null;
    this.citizenshipStatus = 'none';
    this.politicalRole = 'citizen';
  }

  setPoliticalRole(role) {
    this.politicalRole = role;
  }

  // Family methods
  marry(spouseId) {
    if (this.married || this.age < 18) return false;
    this.spouseId = spouseId;
    this.married = true;
    return true;
  }

  divorce() {
    this.spouseId = null;
    this.married = false;
  }

  addChild(childId) {
    if (!this.childIds.includes(childId)) {
      this.childIds.push(childId);
    }
  }

  setParents(parentIds) {
    this.parentIds = parentIds;
  }

  // Power methods
  setPowerPath(path) {
    if (!this.powerPath) {
      this.powerPath = path;
      return true;
    }
    return false;
  }

  addAbility(ability) {
    if (!this.abilities.includes(ability)) {
      this.abilities.push(ability);
      this.powerLevel++;
    }
  }

  setFaction(faction) {
    this.faction = faction;
  }

  // Utility methods
  getStatus() {
    return {
      id: this.id,
      name: this.firstName || this.username || 'Unknown',
      age: this.age,
      health: this.health,
      isAlive: this.isAlive,
      balance: this.balance,
      job: this.job,
      country: this.countryId,
      politicalRole: this.politicalRole,
      family: this.familyId ? 'Has family' : 'Single',
      married: this.married,
      children: this.childIds.length,
      powerPath: this.powerPath || 'None',
      powerLevel: this.powerLevel,
      reputation: this.reputation,
      isInPrison: this.isInPrison,
      playMode: this.playMode
    };
  }

  toJSON() {
    return { ...this };
  }

  static fromJSON(data) {
    const user = new User(data.telegramId, data.username, data.firstName);
    Object.assign(user, data);
    return user;
  }
}

module.exports = User;
