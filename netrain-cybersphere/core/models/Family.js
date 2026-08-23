/**
 * Family Model - نت‌رین سایبراسفیر
 * Handles family relationships, marriage, children, and orphanages
 */

const { v4: uuidv4 } = require('uuid');

class Family {
  constructor(parent1Id, parent2Id = null) {
    this.id = uuidv4();
    this.parentIds = [parent1Id];
    if (parent2Id) {
      this.parentIds.push(parent2Id);
    }
    this.childIds = [];
    this.wealth = 0;
    this.homeValue = 0;
    this.reputation = 50;
    this.createdAt = Date.now();
  }

  addChild(childId) {
    if (!this.childIds.includes(childId)) {
      this.childIds.push(childId);
    }
  }

  removeChild(childId) {
    this.childIds = this.childIds.filter(id => id !== childId);
  }

  addParent(parentId) {
    if (!this.parentIds.includes(parentId) && this.parentIds.length < 2) {
      this.parentIds.push(parentId);
    }
  }

  getMemberCount() {
    return this.parentIds.length + this.childIds.length;
  }

  toJSON() {
    return { ...this };
  }
}

class Orphanage {
  constructor(countryId, name = 'پرورشگاه دولتی') {
    this.id = uuidv4();
    this.countryId = countryId;
    this.name = name;
    this.children = []; // Array of child user IDs
    this.caretakers = [];
    this.funding = 0;
    this.capacity = 50;
    this.fundingSources = [];
  }

  addChild(childId) {
    if (this.children.length < this.capacity && !this.children.includes(childId)) {
      this.children.push(childId);
      return true;
    }
    return false;
  }

  removeChild(childId) {
    const index = this.children.indexOf(childId);
    if (index > -1) {
      this.children.splice(index, 1);
      return true;
    }
    return false;
  }

  // Funding hierarchy as per specification
  addFundingSource(sourceType, sourceId, amount) {
    const source = {
      id: uuidv4(),
      type: sourceType, // government, philanthropist, crowd, company, country, UN
      sourceId,
      amount,
      createdAt: Date.now()
    };
    
    this.fundingSources.push(source);
    this.funding += amount;
    return source;
  }

  // Priority-based funding collection
  collectFunding(gameState) {
    const priorityOrder = [
      'government',      // بیت‌المال دولت
      'philanthropist',  // سرمایه خیّر
      'crowd',           // کمک جمعی مردم
      'mandatory_tax',   // مالیات ویژه اجباری
      'company',         // شرکت خصوصی
      'country',         // کشور دیگر
      'UN'               // سازمان ملل
    ];

    let totalNeeded = this.children.length * 100; // 100 per child
    let totalCollected = 0;

    for (const sourceType of priorityOrder) {
      if (totalCollected >= totalNeeded) break;

      switch (sourceType) {
        case 'government':
          const country = gameState.countries.find(c => c.id === this.countryId);
          if (country && country.treasury >= 100) {
            const amount = Math.min(country.treasury, totalNeeded - totalCollected);
            country.treasury -= amount;
            this.addFundingSource('government', country.id, amount);
            totalCollected += amount;
          }
          break;

        case 'philanthropist':
          // Find wealthy citizens
          const wealthyUsers = Object.values(gameState.users)
            .filter(u => u.balance >= 500 && u.countryId === this.countryId);
          if (wealthyUsers.length > 0) {
            const donor = wealthyUsers[Math.floor(Math.random() * wealthyUsers.length)];
            const amount = Math.min(donor.balance * 0.1, totalNeeded - totalCollected);
            donor.removeBalance(amount);
            this.addFundingSource('philanthropist', donor.id, amount);
            totalCollected += amount;
          }
          break;

        case 'crowd':
          // Small donations from multiple citizens
          const citizens = gameState.usersFilterByCountry(this.countryId);
          let crowdTotal = 0;
          citizens.forEach(user => {
            if (user.balance >= 10 && crowdTotal < totalNeeded - totalCollected) {
              const donation = Math.min(10, user.balance);
              user.removeBalance(donation);
              crowdTotal += donation;
            }
          });
          if (crowdTotal > 0) {
            this.addFundingSource('crowd', 'multiple', crowdTotal);
            totalCollected += crowdTotal;
          }
          break;

        case 'UN':
          const unOrg = gameState.organizations.find(o => o.name.includes('ملل'));
          if (unOrg && unOrg.budget > 0) {
            const amount = Math.min(unOrg.budget * 0.1, totalNeeded - totalCollected);
            unOrg.budget -= amount;
            this.addFundingSource('UN', unOrg.id, amount);
            totalCollected += amount;
          }
          break;
      }
    }

    return { collected: totalCollected, needed: totalNeeded, shortfall: totalNeeded - totalCollected };
  }

  getStatus() {
    return {
      id: this.id,
      name: this.name,
      countryId: this.countryId,
      children: this.children.length,
      capacity: this.capacity,
      funding: this.funding,
      fundingSources: this.fundingSources.length
    };
  }

  toJSON() {
    return { ...this };
  }
}

module.exports = { Family, Orphanage };
