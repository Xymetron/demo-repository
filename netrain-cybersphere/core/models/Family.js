/**
 * Family Model
 */

const { v4: uuidv4 } = require('uuid');

class Family {
  constructor() {
    this.id = uuidv4();
    this.parents = []; // User IDs
    this.children = []; // User IDs
    this.wealth = 0;
    this.home = null;
    this.createdAt = Date.now();
  }

  addParent(userId) {
    if (this.parents.length < 2 && !this.parents.includes(userId)) {
      this.parents.push(userId);
      return true;
    }
    return false;
  }

  addChild(childId) {
    if (!this.children.includes(childId)) {
      this.children.push(childId);
      return true;
    }
    return false;
  }

  removeParent(userId) {
    const index = this.parents.indexOf(userId);
    if (index > -1) {
      this.parents.splice(index, 1);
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

  getMemberCount() {
    return this.parents.length + this.children.length;
  }

  addWealth(amount) {
    this.wealth += amount;
  }

  removeWealth(amount) {
    if (this.wealth >= amount) {
      this.wealth -= amount;
      return true;
    }
    return false;
  }

  canAdoptMore() {
    // Maximum 5 children per family
    return this.children.length < 5;
  }

  getInfo() {
    return {
      id: this.id,
      parentsCount: this.parents.length,
      childrenCount: this.children.length,
      wealth: this.wealth,
      home: this.home,
      memberCount: this.getMemberCount(),
      createdAt: this.createdAt
    };
  }

  toJSON() {
    return {
      ...this.getInfo(),
      parents: this.parents,
      children: this.children
    };
  }
}

module.exports = Family;
