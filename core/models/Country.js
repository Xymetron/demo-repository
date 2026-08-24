/**
 * Xymetron Core - Country Model
 * Handles country management, government, economy, and diplomacy
 */

class Country {
  constructor(data = {}) {
    this.id = data.id || `country_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.name = data.name || 'Unnamed Country';
    this.code = data.code || 'UC';
    this.capital = data.capital || 'Unknown City';
    this.population = data.population || 0;
    this.citizenIds = data.citizenIds || [];
    
    // Government
    this.governmentType = data.governmentType || 'republic'; // republic, monarchy, dictatorship, etc.
    this.leader = data.leader || {
      userId: null,
      title: 'President',
      electedAt: null,
      termEnds: null
    };
    this.ministers = data.ministers || {
      defense: null,
      economy: null,
      health: null,
      justice: null,
      foreign: null,
      education: null
    };
    
    // Economy
    this.economy = {
      currency: data.currency || 'USD',
      currencySymbol: data.currencySymbol || '$',
      gdp: data.gdp || 0,
      treasury: data.treasury || 0,
      taxRate: data.taxRate || 0.15, // 15% default
      inflation: data.inflation || 0.02,
      unemployment: data.unemployment || 0.05,
      companies: data.companies || [],
      banks: data.banks || []
    };
    
    // Military
    this.military = {
      active: data.militaryActive || 0,
      reserve: data.militaryReserve || 0,
      units: data.units || [],
      bases: data.bases || [],
      weapons: data.weapons || [],
      budget: data.militaryBudget || 0,
      isAtWar: false,
      enemies: data.enemies || [],
      allies: data.allies || []
    };
    
    // Diplomacy
    this.diplomacy = {
      treaties: data.treaties || [],
      alliances: data.alliances || [],
      sanctions: data.sanctions || [],
      visaFreeCountries: data.visaFree || [],
      embassies: data.embassies || {},
      internationalOrgs: data.internationalOrgs || []
    };
    
    // Justice System
    this.justice = {
      courts: data.courts || [],
      prisons: data.prisons || [],
      policeForce: data.policeForce || 0,
      crimeRate: data.crimeRate || 0.05,
      laws: data.laws || []
    };
    
    // Health System
    this.health = {
      hospitals: data.hospitals || [],
      publicHospitals: data.publicHospitals || [],
      privateHospitals: data.privateHospitals || [],
      healthcareBudget: data.healthcareBudget || 0,
      averageLifeExpectancy: data.lifeExpectancy || 75
    };
    
    // Education
    this.education = {
      schools: data.schools || [],
      universities: data.universities || [],
      literacyRate: data.literacyRate || 0.85,
      educationBudget: data.educationBudget || 0
    };
    
    // Territory
    this.territory = {
      regions: data.regions || [],
      cities: data.cities || [],
      borders: data.borders || [],
      contestedAreas: data.contestedAreas || []
    };
    
    // Metadata
    this.createdAt = data.createdAt || Date.now();
    this.updatedAt = data.updatedAt || Date.now();
    this.isActive = data.isActive !== undefined ? data.isActive : true;
  }
  
  // Citizen Management
  addCitizen(userId) {
    if (!this.citizenIds.includes(userId)) {
      this.citizenIds.push(userId);
      this.population++;
      return true;
    }
    return false;
  }
  
  removeCitizen(userId) {
    const index = this.citizenIds.indexOf(userId);
    if (index > -1) {
      this.citizenIds.splice(index, 1);
      this.population--;
      return true;
    }
    return false;
  }
  
  // Government
  setLeader(userId, title = 'President', termYears = 4) {
    this.leader = {
      userId,
      title,
      electedAt: Date.now(),
      termEnds: Date.now() + (termYears * 365 * 24 * 60 * 60 * 1000)
    };
  }
  
  setMinister(position, userId) {
    if (this.ministers.hasOwnProperty(position)) {
      this.ministers[position] = userId;
      return true;
    }
    return false;
  }
  
  // Economy
  addToTreasury(amount) {
    this.economy.treasury += amount;
  }
  
  removeFromTreasury(amount) {
    if (this.economy.treasury >= amount) {
      this.economy.treasury -= amount;
      return true;
    }
    return false;
  }
  
  collectTaxes(amount) {
    this.addToTreasury(amount);
  }
  
  // Military
  declareWar(targetCountryId) {
    if (!this.military.enemies.includes(targetCountryId)) {
      this.military.enemies.push(targetCountryId);
      this.military.isAtWar = true;
      return true;
    }
    return false;
  }
  
  makePeace(targetCountryId) {
    const index = this.military.enemies.indexOf(targetCountryId);
    if (index > -1) {
      this.military.enemies.splice(index, 1);
      if (this.military.enemies.length === 0) {
        this.military.isAtWar = false;
      }
      return true;
    }
    return false;
  }
  
  formAlliance(targetCountryId) {
    if (!this.military.allies.includes(targetCountryId)) {
      this.military.allies.push(targetCountryId);
      return true;
    }
    return false;
  }
  
  // Diplomacy
  signTreaty(otherCountryId, treatyData) {
    const treaty = {
      id: `treaty_${Date.now()}`,
      withCountry: otherCountryId,
      type: treatyData.type, // 'peace', 'trade', 'defense', 'visa_free'
      terms: treatyData.terms,
      signedAt: Date.now(),
      expiresAt: treatyData.expiresAt || null,
      isActive: true
    };
    
    this.diplomacy.treaties.push(treaty);
    return treaty;
  }
  
  grantVisaFreeAccess(countryId) {
    if (!this.diplomacy.visaFreeCountries.includes(countryId)) {
      this.diplomacy.visaFreeCountries.push(countryId);
      return true;
    }
    return false;
  }
  
  imposeSanctions(targetCountryId, sanctionData) {
    const sanction = {
      id: `sanction_${Date.now()}`,
      target: targetCountryId,
      type: sanctionData.type, // 'economic', 'military', 'travel'
      severity: sanctionData.severity || 'medium',
      startedAt: Date.now(),
      endsAt: sanctionData.endsAt || null,
      isActive: true
    };
    
    this.diplomacy.sanctions.push(sanction);
    return sanction;
  }
  
  joinInternationalOrg(orgId) {
    if (!this.diplomacy.internationalOrgs.includes(orgId)) {
      this.diplomacy.internationalOrgs.push(orgId);
      return true;
    }
    return false;
  }
  
  // Justice
  buildPrison(prisonData) {
    const prison = {
      id: `prison_${Date.now()}`,
      name: prisonData.name,
      capacity: prisonData.capacity || 100,
      currentInmates: 0,
      securityLevel: prisonData.securityLevel || 'medium',
      location: prisonData.location
    };
    
    this.justice.prisons.push(prison);
    return prison;
  }
  
  // Health
  buildHospital(hospitalData) {
    const hospital = {
      id: `hospital_${Date.now()}`,
      name: hospitalData.name,
      type: hospitalData.type, // 'public', 'private'
      capacity: hospitalData.capacity || 50,
      currentPatients: 0,
      location: hospitalData.location,
      specialties: hospitalData.specialties || []
    };
    
    this.health.hospitals.push(hospital);
    if (hospital.type === 'public') {
      this.health.publicHospitals.push(hospital);
    } else {
      this.health.privateHospitals.push(hospital);
    }
    
    return hospital;
  }
  
  // Serialization
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      code: this.code,
      capital: this.capital,
      population: this.population,
      citizenIds: this.citizenIds,
      governmentType: this.governmentType,
      leader: this.leader,
      ministers: this.ministers,
      economy: this.economy,
      military: this.military,
      diplomacy: this.diplomacy,
      justice: this.justice,
      health: this.health,
      education: this.education,
      territory: this.territory,
      createdAt: this.createdAt,
      updatedAt: Date.now(),
      isActive: this.isActive
    };
  }
  
  static fromJSON(data) {
    return new Country(data);
  }
}

module.exports = Country;
