/**
 * International Organization Model - نت‌رین سایبراسفیر
 * UN, IAEA, Interpol, etc. with donation-based presidency
 */

const { v4: uuidv4 } = require('uuid');

class InternationalOrganization {
  constructor(name, description = '') {
    this.id = uuidv4();
    this.name = name;
    this.description = description;
    
    // Membership
    this.memberCountries = []; // Array of country IDs
    this.observers = [];
    
    // Leadership (based on donations)
    this.presidentCountryId = null;
    this.donations = {}; // countryId -> totalAmount
    
    // Budget and operations
    this.budget = 0;
    this.annualFee = 100; // Fee per member country per year
    
    // Decision making
    this.proposals = [];
    this.votingHistory = [];
    
    // Type-specific properties
    this.type = 'general'; // general, security, economic, humanitarian, scientific
    this.headquarters = null;
    
    this.createdAt = Date.now();
  }

  addMember(countryId) {
    if (!this.memberCountries.includes(countryId)) {
      this.memberCountries.push(countryId);
      // Collect annual fee
      this.budget += this.annualFee;
      return true;
    }
    return false;
  }

  removeMember(countryId) {
    const index = this.memberCountries.indexOf(countryId);
    if (index > -1) {
      this.memberCountries.splice(index, 1);
      // Remove their donations from consideration
      delete this.donations[countryId];
      this.recalculatePresident();
      return true;
    }
    return false;
  }

  // Donate to organization - affects presidency
  donate(countryId, amount) {
    if (!this.memberCountries.includes(countryId)) {
      return { success: false, message: 'Only member countries can donate' };
    }

    if (!this.donations[countryId]) {
      this.donations[countryId] = 0;
    }
    this.donations[countryId] += amount;
    this.budget += amount;

    // Check if this changes presidency
    const newPresident = this.calculateTopDonor();
    let presidencyChanged = false;
    
    if (newPresident !== this.presidentCountryId) {
      this.presidentCountryId = newPresident;
      presidencyChanged = true;
    }

    return {
      success: true,
      message: `کمک مالی ${amount} واحدی ثبت شد`,
      presidencyChanged,
      newPresident: this.presidentCountryId
    };
  }

  // Calculate which country has donated the most
  calculateTopDonor() {
    let topDonor = null;
    let topAmount = 0;

    for (const [countryId, amount] of Object.entries(this.donations)) {
      if (amount > topAmount && this.memberCountries.includes(countryId)) {
        topAmount = amount;
        topDonor = countryId;
      }
    }

    return topDonor;
  }

  // Recalculate president after membership changes
  recalculatePresident() {
    this.presidentCountryId = this.calculateTopDonor();
  }

  // Create a proposal for voting
  createProposal(title, description, proposerId, type = 'resolution') {
    const proposal = {
      id: uuidv4(),
      title,
      description,
      proposerId,
      type, // resolution, sanction, intervention, treaty
      createdAt: Date.now(),
      votesFor: [],
      votesAgainst: [],
      abstentions: [],
      status: 'pending', // pending, passed, rejected, vetoed
      requiredMajority: 0.5, // Default 50%
      vetoPower: false
    };

    // Security council type proposals need 2/3 majority
    if (this.type === 'security' || type === 'intervention') {
      proposal.requiredMajority = 0.67;
    }

    this.proposals.push(proposal);
    return proposal;
  }

  // Vote on a proposal
  vote(proposalId, countryId, voteType) {
    const proposal = this.proposals.find(p => p.id === proposalId);
    if (!proposal || proposal.status !== 'pending') {
      return { success: false, message: 'Invalid proposal or voting closed' };
    }

    if (!this.memberCountries.includes(countryId)) {
      return { success: false, message: 'Only members can vote' };
    }

    // Remove any previous vote
    proposal.votesFor = proposal.votesFor.filter(id => id !== countryId);
    proposal.votesAgainst = proposal.votesAgainst.filter(id => id !== countryId);
    proposal.abstentions = proposal.abstentions.filter(id => id !== countryId);

    // Add new vote
    if (voteType === 'for') {
      proposal.votesFor.push(countryId);
    } else if (voteType === 'against') {
      proposal.votesAgainst.push(countryId);
    } else {
      proposal.abstentions.push(countryId);
    }

    return { success: true, message: 'Vote recorded' };
  }

  // Close voting and determine result
  closeVoting(proposalId) {
    const proposal = this.proposals.find(p => p.id === proposalId);
    if (!proposal || proposal.status !== 'pending') {
      return { success: false, message: 'Invalid proposal' };
    }

    const totalMembers = this.memberCountries.length;
    const votesFor = proposal.votesFor.length;
    const votesAgainst = proposal.votesAgainst.length;
    const abstentions = proposal.abstentions.length;

    // Check if enough votes cast
    if (votesFor + votesAgainst < totalMembers * 0.3) {
      proposal.status = 'rejected';
      proposal.reason = 'Insufficient participation';
      return { passed: false, reason: 'Participation below 30%' };
    }

    // Calculate if passed
    const participatingVotes = votesFor + votesAgainst;
    const supportRate = votesFor / participatingVotes;

    if (supportRate >= proposal.requiredMajority) {
      proposal.status = 'passed';
      
      // President country can add implementation notes
      if (this.presidentCountryId) {
        proposal.implementedBy = this.presidentCountryId;
      }
      
      return { passed: true, supportRate };
    } else {
      proposal.status = 'rejected';
      return { passed: false, supportRate };
    }
  }

  // President country can set agenda
  setAgenda(items) {
    if (!this.presidentCountryId) {
      return { success: false, message: 'No president country' };
    }
    
    this.agenda = items;
    return { success: true, message: 'Agenda set' };
  }

  getStatus() {
    const totalDonations = Object.values(this.donations).reduce((a, b) => a + b, 0);
    
    return {
      id: this.id,
      name: this.name,
      type: this.type,
      members: this.memberCountries.length,
      president: this.presidentCountryId,
      budget: this.budget,
      totalDonations,
      activeProposals: this.proposals.filter(p => p.status === 'pending').length,
      headquarters: this.headquarters
    };
  }

  getDonationRankings() {
    const rankings = Object.entries(this.donations)
      .filter(([countryId]) => this.memberCountries.includes(countryId))
      .sort(([, a], [, b]) => b - a);
    
    return rankings.map(([countryId, amount], index) => ({
      rank: index + 1,
      countryId,
      amount,
      isPresident: countryId === this.presidentCountryId
    }));
  }

  toJSON() {
    return { ...this };
  }

  static fromJSON(data) {
    const org = new InternationalOrganization(data.name, data.description);
    Object.assign(org, data);
    return org;
  }
}

// Pre-defined organizations
const PREDEFINED_ORGS = [
  { name: 'سازمان ملل متحد', description: 'سازمان بین‌المللی برای صلح و امنیت جهانی', type: 'general' },
  { name: 'آژانس بین‌المللی انرژی اتمی', description: 'نظارت بر برنامه‌های هسته‌ای', type: 'scientific' },
  { name: 'اینترپل', description: 'پلیس بین‌الملل', type: 'security' },
  { name: 'صندوق بین‌المللی پول', description: 'همکاری‌های اقتصادی جهانی', type: 'economic' },
  { name: 'سازمان بهداشت جهانی', description: 'سلامت عمومی جهانی', type: 'humanitarian' },
  { name: 'سازمان حمایت از کودکان', description: 'حمایت از حقوق کودکان', type: 'humanitarian' }
];

module.exports = { InternationalOrganization, PREDEFINED_ORGS };
