/**
 * International Organization Model
 */

const { v4: uuidv4 } = require('uuid');

class InternationalOrganization {
  constructor(name, description = '') {
    this.id = uuidv4();
    this.name = name;
    this.description = description;
    this.members = []; // country IDs
    this.president = null; // Country with highest donations
    this.donations = new Map(); // countryId -> amount
    this.agenda = [];
    this.votingHistory = [];
    this.createdAt = Date.now();
  }

  addMember(countryId) {
    if (!this.members.includes(countryId)) {
      this.members.push(countryId);
      return true;
    }
    return false;
  }

  removeMember(countryId) {
    const index = this.members.indexOf(countryId);
    if (index > -1) {
      this.members.splice(index, 1);
      this.donations.delete(countryId);
      if (this.president === countryId) {
        this.updatePresident();
      }
      return true;
    }
    return false;
  }

  donate(countryId, amount) {
    const current = this.donations.get(countryId) || 0;
    this.donations.set(countryId, current + amount);
    
    const presidentChanged = this.updatePresident();
    return presidentChanged;
  }

  updatePresident() {
    let maxDonation = 0;
    let newPresident = null;
    
    this.donations.forEach((amt, cId) => {
      if (amt > maxDonation) {
        maxDonation = amt;
        newPresident = cId;
      }
    });
    
    if (newPresident !== this.president) {
      this.president = newPresident;
      return true;
    }
    return false;
  }

  getDonationRanking() {
    const ranking = Array.from(this.donations.entries())
      .sort((a, b) => b[1] - a[1]);
    return ranking;
  }

  // Add agenda item
  addAgendaItem(item) {
    this.agenda.push({
      id: uuidv4(),
      ...item,
      createdAt: Date.now(),
      status: 'pending'
    });
  }

  // Vote on agenda item
  vote(itemId, countryId, vote) {
    const item = this.agenda.find(i => i.id === itemId);
    if (!item) return false;
    
    if (!item.votes) item.votes = {};
    item.votes[countryId] = vote;
    
    return true;
  }

  // Calculate vote results
  getVoteResults(itemId) {
    const item = this.agenda.find(i => i.id === itemId);
    if (!item || !item.votes) return null;
    
    const yes = Object.values(item.votes).filter(v => v === 'yes').length;
    const no = Object.values(item.votes).filter(v => v === 'no').length;
    const abstain = Object.values(item.votes).filter(v => v === 'abstain').length;
    
    return {
      yes,
      no,
      abstain,
      total: yes + no + abstain,
      passed: yes > no
    };
  }

  // Get total donations
  getTotalDonations() {
    let total = 0;
    this.donations.forEach(amt => total += amt);
    return total;
  }

  // Get info
  getInfo() {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      memberCount: this.members.length,
      president: this.president,
      totalDonations: this.getTotalDonations(),
      agendaItemsCount: this.agenda.filter(i => i.status === 'pending').length,
      createdAt: this.createdAt
    };
  }

  // Serialize
  toJSON() {
    return {
      ...this.getInfo(),
      members: this.members,
      donations: Object.fromEntries(this.donations),
      agenda: this.agenda,
      votingHistory: this.votingHistory
    };
  }
}

module.exports = InternationalOrganization;
