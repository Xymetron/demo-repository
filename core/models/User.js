/**
 * Xymetron Core - User Model
 * Handles user identity, lifecycle, and state
 */

class User {
  constructor(data = {}) {
    this.id = data.id || this.generateId();
    this.telegramId = data.telegramId || null;
    this.username = data.username || null;
    this.firstName = data.firstName || null;
    this.lastName = data.lastName || null;
    
    // Identity
    this.worldId = data.worldId || 'default';
    this.gender = data.gender || null; // 'male', 'female'
    this.birthDate = data.birthDate || Date.now();
    this.age = data.age || 0;
    
    // Lifecycle State
    this.status = data.status || 'alive'; // alive, critical, missing, dead
    this.health = data.health || {
      hp: 100,
      maxHp: 100,
      injuries: [],
      diseases: [],
      isHospitalized: false,
      hospitalType: null // 'public', 'private'
    };
    
    // Family
    this.familyId = data.familyId || null;
    this.parentIds = data.parentIds || [];
    this.childIds = data.childIds || [];
    this.spouseId = data.spouseId || null;
    this.isOrphan = data.isOrphan || false;
    
    // Location & Citizenship
    this.countryId = data.countryId || null;
    this.city = data.city || null;
    this.isCitizen = data.isCitizen || false;
    
    // Economy
    this.wallet = data.wallet || {
      balance: 100, // Starting money
      currency: 'USD',
      transactions: []
    };
    this.job = data.job || {
      hasJob: false,
      companyId: null,
      position: null,
      salary: 0,
      lastPayday: null
    };
    this.companyId = data.companyId || null; // If owns a company
    
    // Education
    this.education = data.education || {
      level: 'none', // none, elementary, highschool, university
      schoolId: null,
      isEnrolled: false,
      graduationDate: null
    };
    
    // Legal & Justice
    this.criminalRecord = data.criminalRecord || [];
    this.isInPrison = data.isInPrison || false;
    this.prisonSentence = data.prisonSentence || {
      isActive: false,
      crimeId: null,
      startDate: null,
      endDate: null,
      canBuyFreedom: false,
      freedomCost: 0
    };
    
    // Hero/Villain System
    this.heroData = data.heroData || {
      isHero: false,
      isVillain: false,
      powerLevel: 0,
      powers: [],
      faction: null,
      reputation: 0,
      path: null // 'magic', 'technology', 'martial_arts', 'innate'
    };
    
    // Military
    this.militaryData = data.militaryData || {
      isSoldier: false,
      rank: null,
      unitId: null,
      missions: []
    };
    
    // Metadata
    this.createdAt = data.createdAt || Date.now();
    this.updatedAt = data.updatedAt || Date.now();
    this.lastActive = data.lastActive || Date.now();
  }
  
  generateId() {
    // XYM-[VERSION]-[WORLD]-[GENDER]-[RANDOM]-[CHECKSUM]
    const version = '1';
    const world = this.worldId || 'DF'; // Default
    const gender = this.gender ? (this.gender === 'male' ? 'M' : 'F') : 'U';
    const randomCore = Math.random().toString(36).substring(2, 10).toUpperCase();
    const checksum = this.calculateChecksum(version, world, gender, randomCore);
    
    return `XYM${version}-${world}-${gender}-${randomCore}-${checksum}`;
  }
  
  calculateChecksum(...parts) {
    const str = parts.join('-');
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(36).toUpperCase().padStart(2, '0');
  }
  
  // Lifecycle Methods
  ageYears(years) {
    this.age += years;
    this.birthDate = Date.now() - (this.age * 365 * 24 * 60 * 60 * 1000);
  }
  
  takeDamage(amount, type = 'physical') {
    const injury = {
      id: `inj_${Date.now()}`,
      type,
      amount,
      timestamp: Date.now(),
      treated: false
    };
    
    this.health.hp = Math.max(0, this.health.hp - amount);
    this.health.injuries.push(injury);
    
    if (this.health.hp <= 0) {
      this.status = 'critical';
      return { success: true, critical: true };
    }
    
    return { success: true, critical: false };
  }
  
  heal(amount) {
    this.health.hp = Math.min(this.health.maxHp, this.health.hp + amount);
    
    // Remove oldest untreated injury
    if (this.health.injuries.length > 0) {
      const injury = this.health.injuries.find(i => !i.treated);
      if (injury) injury.treated = true;
    }
    
    if (this.health.hp > 0 && this.status === 'critical') {
      this.status = 'alive';
    }
  }
  
  die(cause = 'unknown') {
    this.status = 'dead';
    this.health.hp = 0;
    this.deathData = {
      cause,
      timestamp: Date.now()
    };
  }
  
  // Economy Methods
  addMoney(amount, source = 'unknown') {
    this.wallet.balance += amount;
    this.wallet.transactions.push({
      id: `txn_${Date.now()}`,
      type: 'credit',
      amount,
      source,
      timestamp: Date.now(),
      balanceAfter: this.wallet.balance
    });
  }
  
  removeMoney(amount, reason = 'unknown') {
    if (this.wallet.balance < amount) {
      return { success: false, error: 'insufficient_funds' };
    }
    
    this.wallet.balance -= amount;
    this.wallet.transactions.push({
      id: `txn_${Date.now()}`,
      type: 'debit',
      amount,
      reason,
      timestamp: Date.now(),
      balanceAfter: this.wallet.balance
    });
    
    return { success: true };
  }
  
  // Job Methods
  setJob(companyId, position, salary) {
    this.job = {
      hasJob: true,
      companyId,
      position,
      salary,
      lastPayday: null
    };
  }
  
  quitJob() {
    this.job = {
      hasJob: false,
      companyId: null,
      position: null,
      salary: 0,
      lastPayday: null
    };
  }
  
  // Hero Methods
  activateHero(path, powers = []) {
    this.heroData.isHero = true;
    this.heroData.path = path;
    this.heroData.powers = powers;
    this.heroData.powerLevel = 1;
  }
  
  activateVillain(path, powers = []) {
    this.heroData.isVillain = true;
    this.heroData.path = path;
    this.heroData.powers = powers;
    this.heroData.powerLevel = 1;
  }
  
  // Serialization
  toJSON() {
    return {
      id: this.id,
      telegramId: this.telegramId,
      username: this.username,
      firstName: this.firstName,
      lastName: this.lastName,
      worldId: this.worldId,
      gender: this.gender,
      birthDate: this.birthDate,
      age: this.age,
      status: this.status,
      health: this.health,
      familyId: this.familyId,
      parentIds: this.parentIds,
      childIds: this.childIds,
      spouseId: this.spouseId,
      isOrphan: this.isOrphan,
      countryId: this.countryId,
      city: this.city,
      isCitizen: this.isCitizen,
      wallet: this.wallet,
      job: this.job,
      companyId: this.companyId,
      education: this.education,
      criminalRecord: this.criminalRecord,
      isInPrison: this.isInPrison,
      prisonSentence: this.prisonSentence,
      heroData: this.heroData,
      militaryData: this.militaryData,
      createdAt: this.createdAt,
      updatedAt: Date.now(),
      lastActive: this.lastActive
    };
  }
  
  static fromJSON(data) {
    return new User(data);
  }
}

module.exports = User;
