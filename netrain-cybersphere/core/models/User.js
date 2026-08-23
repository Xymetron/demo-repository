/**
 * User Model - Represents a player in the game
 */

const { v4: uuidv4 } = require('uuid');

class User {
  constructor(telegramId, username) {
    this.id = uuidv4();
    this.telegramId = telegramId;
    this.username = username;
    this.countryId = null;
    this.familyId = null;
    this.isAlive = true;
    this.health = 100;
    this.age = 0; // 0 = newborn
    this.wealth = 0;
    this.job = null;
    this.role = 'citizen'; // citizen, official, criminal, president, king, etc.
    this.status = 'healthy'; // healthy, injured, hospitalized, imprisoned
    this.power = 0; // For heroes/villains
    this.powerType = null; // magic, science, martial, etc.
    this.inventory = [];
    this.history = [];
    this.createdAt = Date.now();
    this.lastLogin = Date.now();
  }

  // Add action to history
  addAction(action) {
    this.history.push({
      action,
      timestamp: Date.now()
    });
    // Keep only last 100 actions
    if (this.history.length > 100) {
      this.history.shift();
    }
  }

  // Check if user can afford something
  canAfford(amount) {
    return this.wealth >= amount;
  }

  // Add wealth
  addWealth(amount) {
    this.wealth += amount;
    this.addAction(`earned_${amount}`);
  }

  // Remove wealth
  removeWealth(amount) {
    if (this.canAfford(amount)) {
      this.wealth -= amount;
      this.addAction(`spent_${amount}`);
      return true;
    }
    return false;
  }

  // Take damage
  takeDamage(amount) {
    this.health -= amount;
    if (this.health <= 0) {
      this.health = 0;
      this.die();
      return 'dead';
    }
    if (this.health < 30) {
      this.status = 'injured';
      return 'injured';
    }
    return 'damaged';
  }

  // Heal
  heal(amount) {
    this.health = Math.min(100, this.health + amount);
    if (this.health === 100) {
      this.status = 'healthy';
    }
  }

  // Die
  die() {
    this.isAlive = false;
    this.status = 'dead';
    this.addAction('died');
  }

  // Rebirth
  rebirth() {
    this.isAlive = true;
    this.health = 100;
    this.age = 0;
    this.status = 'healthy';
    this.wealth = 0;
    this.job = null;
    this.power = 0;
    this.addAction('reborn');
  }

  // Age up (called periodically)
  ageUp(years = 1) {
    this.age += years;
    this.addAction(`aged_${years}`);
  }

  // Get full status
  getStatus() {
    return {
      id: this.id,
      username: this.username,
      health: this.health,
      wealth: this.wealth,
      age: this.age,
      job: this.job,
      role: this.role,
      status: this.status,
      countryId: this.countryId,
      familyId: this.familyId,
      isAlive: this.isAlive,
      power: this.power,
      powerType: this.powerType,
      inventoryCount: this.inventory.length,
      createdAt: this.createdAt,
      lastLogin: this.lastLogin
    };
  }

  // Serialize for storage
  toJSON() {
    return {
      ...this.getStatus(),
      history: this.history
    };
  }
}

module.exports = User;
