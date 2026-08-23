/**
 * Country Model - نت‌رین سایبراسفیر
 * Advanced political system with ideology evolution
 */

const { v4: uuidv4 } = require('uuid');

// Political ideologies available after reaching member threshold
const IDEOLOGIES = {
  DEMOCRACY: {
    name: 'دموکراسی',
    description: 'حکومت مردم بر مردم - انتخابات آزاد',
    minMembers: 10,
    features: ['elections', 'parliament', 'multi_party'],
    taxRate: 0.15,
    citizenRights: ['vote', 'free_speech', 'assembly']
  },
  MONARCHY: {
    name: 'پادشاهی',
    description: 'حکومت پادشاه - موروثی',
    minMembers: 5,
    features: ['royal_family', 'nobility', 'traditional_laws'],
    taxRate: 0.20,
    citizenRights: ['petition', 'trade']
  },
  COMMUNISM: {
    name: 'کمونیسم',
    description: 'جامعه بی‌طبقه - مالکیت عمومی',
    minMembers: 8,
    features: ['state_ownership', 'planned_economy', 'equality'],
    taxRate: 0.30,
    citizenRights: ['work', 'housing', 'healthcare']
  },
  FASCISM: {
    name: 'فاشیسم',
    description: 'حکومت اقتدارگرا - ملی‌گرایی شدید',
    minMembers: 7,
    features: ['single_party', 'militarism', 'censorship'],
    taxRate: 0.25,
    citizenRights: ['duty', 'military_service']
  },
  THEOCRACY: {
    name: 'تئوکراسی',
    description: 'حکومت مذهبی - قوانین الهی',
    minMembers: 6,
    features: ['religious_law', 'clergy_rule', 'sacred_texts'],
    taxRate: 0.18,
    citizenRights: ['worship', 'religious_education']
  },
  ANARCHY: {
    name: 'آنارشی',
    description: 'بدون حکومت - آزادی مطلق',
    minMembers: 3,
    features: ['no_government', 'voluntary_association', 'direct_action'],
    taxRate: 0,
    citizenRights: ['absolute_freedom']
  }
};

// Government roles based on ideology
const ROLES = {
  DEMOCRACY: ['رئیس‌جمهور', 'نخست‌وزیر', 'نماینده مجلس', 'وزیر', 'شهردار'],
  MONARCHY: ['پادشاه', 'ملکه', 'شاهزاده', 'دوک', 'اشراف‌زاده'],
  COMMUNISM: ['دبیرکل', 'کمیته مرکزی', 'کارگر نمونه', 'کمیسر'],
  FASCISM: ['پیشوا', 'فرمانده حزب', 'وزیر تبلیغات', 'رهبر جوانان'],
  THEOCRACY: ['رهبر مذهبی', 'آیت‌الله', 'روحانی', 'قاضی شرع'],
  ANARCHY: ['همیار', 'هماهنگ‌کننده', 'داوطلب']
};

class Country {
  constructor(name, founderId, groupId = null) {
    this.id = uuidv4();
    this.name = name;
    this.founderId = founderId;
    this.groupId = groupId; // Telegram group ID if created in group
    
    // Political system
    this.ideology = null; // Will be set when threshold reached
    this.governmentType = 'provisional'; // provisional, established
    this.constitution = [];
    this.laws = [];
    
    // Leadership
    this.leaderId = founderId;
    this.leaderRole = 'رئیس موقت';
    this.cabinet = {}; // role -> userId
    this.parliament = [];
    
    // Population
    this.citizens = [founderId];
    this.residents = [];
    this.refugees = [];
    this.minCitizensForIdeology = 5; // Default threshold
    
    // Economy
    this.treasury = 0;
    this.currency = `${name} Coin`;
    this.taxRate = 0.1; // Default 10%
    this.gdp = 0;
    this.unemploymentRate = 0;
    
    // Military
    this.army = {
      soldiers: 0,
      tanks: 0,
      aircraft: 0,
      navy: 0,
      budget: 0,
      generalId: null
    };
    
    // International relations
    this.allies = [];
    this.enemies = [];
    this.wars = [];
    this.treaties = [];
    
    // Social stats
    this.happiness = 50; // 0-100
    this.stability = 75; // 0-100
    this.corruption = 10; // 0-100 (lower is better)
    
    // Game state
    this.createdAt = Date.now();
    this.lastElectionAt = null;
    this.electionInterval = 7 * 24 * 60 * 60 * 1000; // 7 days in ms
  }

  // Check if country can adopt an ideology
  canAdoptIdeology(ideologyKey) {
    const ideology = IDEOLOGIES[ideologyKey];
    if (!ideology) return false;
    if (this.citizens.length < ideology.minMembers) return false;
    return true;
  }

  // Adopt an ideology
  adoptIdeology(ideologyKey) {
    if (!this.canAdoptIdeology(ideologyKey)) return false;
    
    this.ideology = ideologyKey;
    this.governmentType = 'established';
    this.taxRate = IDEOLOGIES[ideologyKey].taxRate;
    
    // Set initial leader role based on ideology
    const roles = ROLES[ideologyKey];
    this.leaderRole = roles[0]; // Highest role
    
    return true;
  }

  // Add citizen
  addCitizen(userId, status = 'citizen') {
    if (!this.citizens.includes(userId)) {
      this.citizens.push(userId);
      
      // Check if we can now adopt an ideology
      if (!this.ideology && this.citizens.length >= this.minCitizensForIdeology) {
        return { message: 'کشور به حد نصاب رسیده است! می‌توانید ایدئولوژی انتخاب کنید.', canChoose: true };
      }
    }
    return { message: 'عضو اضافه شد', canChoose: false };
  }

  // Remove citizen
  removeCitizen(userId) {
    const index = this.citizens.indexOf(userId);
    if (index > -1) {
      this.citizens.splice(index, 1);
      // Also remove from any government positions
      for (const role in this.cabinet) {
        if (this.cabinet[role] === userId) {
          delete this.cabinet[role];
        }
      }
      this.parliament = this.parliament.filter(id => id !== userId);
      
      // If leader removed, need new election
      if (userId === this.leaderId) {
        this.leaderId = null;
        this.leaderRole = 'موقت';
      }
    }
  }

  // Set government role
  setGovernmentRole(role, userId) {
    const allowedRoles = this.ideology ? ROLES[this.ideology] : ['رئیس موقت'];
    if (!allowedRoles.includes(role)) return false;
    
    this.cabinet[role] = userId;
    
    // If setting the highest role, update leader
    if (role === allowedRoles[0]) {
      this.leaderId = userId;
      this.leaderRole = role;
    }
    
    return true;
  }

  // Collect taxes from citizens
  collectTaxes(userBalances) {
    let totalCollected = 0;
    const taxAmounts = {};
    
    this.citizens.forEach(citizenId => {
      const balance = userBalances[citizenId] || 0;
      const tax = Math.floor(balance * this.taxRate);
      if (tax > 0) {
        taxAmounts[citizenId] = tax;
        totalCollected += tax;
      }
    });
    
    this.treasury += totalCollected;
    return { collected: totalCollected, details: taxAmounts };
  }

  // Military methods
  recruitSoldier(userId) {
    this.army.soldiers++;
    return true;
  }

  buyEquipment(type, amount) {
    const costs = {
      tanks: 1000,
      aircraft: 2000,
      navy: 1500
    };
    
    const cost = costs[type] * amount;
    if (this.treasury >= cost) {
      this.treasury -= cost;
      this.army[type] += amount;
      return { success: true, cost };
    }
    return { success: false, cost };
  }

  // Declare war
  declareWar(targetCountryId, reason) {
    const war = {
      id: uuidv4(),
      targetId: targetCountryId,
      startedAt: Date.now(),
      reason: reason,
      casualties: { attackers: 0, defenders: 0 },
      status: 'active'
    };
    
    this.wars.push(war);
    return war;
  }

  // End war
  endWar(warId, winnerId, treaty = null) {
    const warIndex = this.wars.findIndex(w => w.id === warId);
    if (warIndex > -1) {
      this.wars[warIndex].status = 'ended';
      this.wars[warIndex].endedAt = Date.now();
      this.wars[warIndex].winner = winnerId;
      if (treaty) {
        this.treaties.push(treaty);
      }
    }
  }

  // Create law
  createLaw(title, description, penalty = 0) {
    const law = {
      id: uuidv4(),
      title,
      description,
      penalty, // Fine amount
      createdAt: Date.now(),
      createdBy: this.leaderId
    };
    
    this.laws.push(law);
    return law;
  }

  // Get available roles for current ideology
  getAvailableRoles() {
    if (!this.ideology) {
      return ['رئیس موقت'];
    }
    return ROLES[this.ideology];
  }

  // Get ideology info
  getIdeologyInfo() {
    if (!this.ideology) return null;
    return IDEOLOGIES[this.ideology];
  }

  // Get all available ideologies that can be adopted
  getAvailableIdeologies() {
    const available = [];
    for (const key in IDEOLOGIES) {
      if (this.citizens.length >= IDEOLOGIES[key].minMembers) {
        available.push({
          key,
          ...IDEOLOGIES[key]
        });
      }
    }
    return available;
  }

  // Status summary
  getStatus() {
    return {
      id: this.id,
      name: this.name,
      ideology: this.ideology ? IDEOLOGIES[this.ideology].name : 'موقت',
      governmentType: this.governmentType,
      leader: this.leaderId,
      leaderRole: this.leaderRole,
      citizens: this.citizens.length,
      treasury: this.treasury,
      currency: this.currency,
      army: this.army,
      allies: this.allies.length,
      enemies: this.enemies.length,
      wars: this.wars.filter(w => w.status === 'active').length,
      happiness: this.happiness,
      stability: this.stability,
      laws: this.laws.length
    };
  }

  toJSON() {
    return { ...this };
  }

  static fromJSON(data) {
    const country = new Country(data.name, data.founderId, data.groupId);
    Object.assign(country, data);
    return country;
  }
}

module.exports = { Country, IDEOLOGIES, ROLES };
