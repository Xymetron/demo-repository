/**
 * Game State Manager - نت‌رین سایبراسفیر
 * Central state management for all game entities
 */

const fs = require('fs');
const path = require('path');
const User = require('../models/User');
const { Country, IDEOLOGIES, ROLES } = require('../models/Country');
const { Family, Orphanage } = require('../models/Family');
const { InternationalOrganization, PREDEFINED_ORGS } = require('../models/Organization');
const { Company, COMPANY_TYPES, JOB_POSITIONS } = require('../models/Company');
const { School, SCHOOL_TYPES } = require('../models/School');

class GameStateManager {
  constructor(dataPath = './data/json') {
    this.dataPath = path.resolve(dataPath);
    this.users = {};
    this.countries = [];
    this.families = [];
    this.orphanages = [];
    this.organizations = [];
    this.companies = [];
    this.schools = [];
    this.groupToCountryMap = {}; // telegramGroupId -> countryId
    this.telegramIdToUserIdMap = {}; // telegramId -> userId

    // Ensure data directory exists
    if (!fs.existsSync(this.dataPath)) {
      fs.mkdirSync(this.dataPath, { recursive: true });
    }

    this.loadState();
  }

  // Load state from JSON files
  loadState() {
    try {
      const usersFile = path.join(this.dataPath, 'users.json');
      const countriesFile = path.join(this.dataPath, 'countries.json');
      const familiesFile = path.join(this.dataPath, 'families.json');
      const orphanagesFile = path.join(this.dataPath, 'orphanages.json');
      const organizationsFile = path.join(this.dataPath, 'organizations.json');
      const companiesFile = path.join(this.dataPath, 'companies.json');
      const schoolsFile = path.join(this.dataPath, 'schools.json');
      const groupMapFile = path.join(this.dataPath, 'groupMap.json');

      if (fs.existsSync(usersFile)) {
        const data = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
        for (const [id, userData] of Object.entries(data)) {
          this.users[id] = User.fromJSON(userData);
          if (userData.telegramId) {
            this.telegramIdToUserIdMap[userData.telegramId] = id;
          }
        }
      }

      if (fs.existsSync(countriesFile)) {
        const data = JSON.parse(fs.readFileSync(countriesFile, 'utf8'));
        this.countries = data.map(c => Country.fromJSON(c));
      }

      if (fs.existsSync(familiesFile)) {
        const data = JSON.parse(fs.readFileSync(familiesFile, 'utf8'));
        this.families = data.map(f => new Family(f.parentIds[0], f.parentIds[1]));
        this.families.forEach((f, i) => {
          Object.assign(f, data[i]);
        });
      }

      if (fs.existsSync(orphanagesFile)) {
        const data = JSON.parse(fs.readFileSync(orphanagesFile, 'utf8'));
        this.orphanages = data.map(o => {
          const orch = new Orphanage(o.countryId, o.name);
          Object.assign(orch, o);
          return orch;
        });
      }

      if (fs.existsSync(organizationsFile)) {
        const data = JSON.parse(fs.readFileSync(organizationsFile, 'utf8'));
        this.organizations = data.map(o => InternationalOrganization.fromJSON(o));
      } else {
        // Initialize predefined organizations
        PREDEFINED_ORGS.forEach(orgData => {
          const org = new InternationalOrganization(orgData.name, orgData.description);
          org.type = orgData.type;
          this.organizations.push(org);
        });
      }

      if (fs.existsSync(companiesFile)) {
        const data = JSON.parse(fs.readFileSync(companiesFile, 'utf8'));
        this.companies = data.map(c => Company.fromJSON(c));
      }

      if (fs.existsSync(schoolsFile)) {
        const data = JSON.parse(fs.readFileSync(schoolsFile, 'utf8'));
        this.schools = data.map(s => School.fromJSON(s));
      }

      if (fs.existsSync(groupMapFile)) {
        this.groupToCountryMap = JSON.parse(fs.readFileSync(groupMapFile, 'utf8'));
      }

      console.log(`✅ بارگذاری وضعیت بازی: ${Object.keys(this.users).length} کاربر، ${this.countries.length} کشور، ${this.organizations.length} سازمان، ${this.companies.length} شرکت، ${this.schools.length} مدرسه`);
    } catch (error) {
      console.error('❌ خطا در بارگذاری وضعیت:', error.message);
      // Initialize with default organizations on error
      PREDEFINED_ORGS.forEach(orgData => {
        const org = new InternationalOrganization(orgData.name, orgData.description);
        org.type = orgData.type;
        this.organizations.push(org);
      });
    }
  }

  // Save state to JSON files
  saveState() {
    try {
      fs.writeFileSync(
        path.join(this.dataPath, 'users.json'),
        JSON.stringify(this.users, null, 2)
      );
      fs.writeFileSync(
        path.join(this.dataPath, 'countries.json'),
        JSON.stringify(this.countries, null, 2)
      );
      fs.writeFileSync(
        path.join(this.dataPath, 'families.json'),
        JSON.stringify(this.families, null, 2)
      );
      fs.writeFileSync(
        path.join(this.dataPath, 'orphanages.json'),
        JSON.stringify(this.orphanages, null, 2)
      );
      fs.writeFileSync(
        path.join(this.dataPath, 'organizations.json'),
        JSON.stringify(this.organizations, null, 2)
      );
      fs.writeFileSync(
        path.join(this.dataPath, 'companies.json'),
        JSON.stringify(this.companies, null, 2)
      );
      fs.writeFileSync(
        path.join(this.dataPath, 'schools.json'),
        JSON.stringify(this.schools, null, 2)
      );
      fs.writeFileSync(
        path.join(this.dataPath, 'groupMap.json'),
        JSON.stringify(this.groupToCountryMap, null, 2)
      );
      console.log('💾 وضعیت بازی ذخیره شد');
    } catch (error) {
      console.error('❌ خطا در ذخیره وضعیت:', error.message);
    }
  }

  // Auto-save every 5 minutes
  startAutoSave(interval = 5 * 60 * 1000) {
    setInterval(() => this.saveState(), interval);
    console.log(`⏰ ذخیره خودکار هر ${interval / 1000} ثانیه فعال شد`);
  }

  // User methods
  getUserByTelegramId(telegramId) {
    const userId = this.telegramIdToUserIdMap[telegramId.toString()];
    return userId ? this.users[userId] : null;
  }

  getUserById(userId) {
    return this.users[userId] || null;
  }

  createUser(telegramId, username, firstName) {
    const existingUser = this.getUserByTelegramId(telegramId);
    if (existingUser) {
      return existingUser;
    }

    const user = new User(telegramId, username, firstName);
    this.users[user.id] = user;
    this.telegramIdToUserIdMap[telegramId.toString()] = user.id;
    this.saveState();
    return user;
  }

  deleteUser(userId) {
    const user = this.users[userId];
    if (user) {
      delete this.telegramIdToUserIdMap[user.telegramId];
      delete this.users[userId];
      this.saveState();
      return true;
    }
    return false;
  }

  // Country methods
  createCountry(name, founderId, groupId = null) {
    const country = new Country(name, founderId, groupId);
    this.countries.push(country);

    if (groupId) {
      this.groupToCountryMap[groupId.toString()] = country.id;
    }

    // Update founder's country
    const founder = this.getUserById(founderId);
    if (founder) {
      founder.joinCountry(country.id);
      founder.setPoliticalRole('رئیس موقت');
    }

    this.saveState();
    return country;
  }

  getCountryById(countryId) {
    return this.countries.find(c => c.id === countryId) || null;
  }

  getCountryByGroupId(groupId) {
    const countryId = this.groupToCountryMap[groupId.toString()];
    return countryId ? this.getCountryById(countryId) : null;
  }

  getAllCountries() {
    return this.countries;
  }

  deleteCountry(countryId) {
    const index = this.countries.findIndex(c => c.id === countryId);
    if (index > -1) {
      const country = this.countries[index];

      // Remove group mapping
      if (country.groupId) {
        delete this.groupToCountryMap[country.groupId.toString()];
      }

      // Remove citizens' country reference
      country.citizens.forEach(citizenId => {
        const citizen = this.getUserById(citizenId);
        if (citizen) {
          citizen.leaveCountry();
        }
      });

      this.countries.splice(index, 1);
      this.saveState();
      return true;
    }
    return false;
  }

  // Group-Country mapping
  linkGroupToCountry(groupId, countryId) {
    this.groupToCountryMap[groupId.toString()] = countryId;
    const country = this.getCountryById(countryId);
    if (country) {
      country.groupId = groupId;
    }
    this.saveState();
  }

  // Organization methods
  getOrganizationById(orgId) {
    return this.organizations.find(o => o.id === orgId) || null;
  }

  getAllOrganizations() {
    return this.organizations;
  }

  joinOrganization(orgId, countryId) {
    const org = this.getOrganizationById(orgId);
    if (org) {
      return org.addMember(countryId);
    }
    return false;
  }

  donateToOrganization(orgId, countryId, amount) {
    const org = this.getOrganizationById(orgId);
    if (org) {
      return org.donate(countryId, amount);
    }
    return { success: false, message: 'سازمان یافت نشد' };
  }

  // Company methods
  createCompany(name, ownerId, type = 'PRIVATE', countryId = null) {
    const company = new Company(name, ownerId, type, countryId);
    this.companies.push(company);
    this.saveState();
    return company;
  }

  getCompanyById(companyId) {
    return this.companies.find(c => c.id === companyId) || null;
  }

  getCompanyByOwner(ownerId) {
    return this.companies.find(c => c.ownerId === ownerId) || null;
  }

  getAllCompanies() {
    return this.companies;
  }

  deleteCompany(companyId) {
    const index = this.companies.findIndex(c => c.id === companyId);
    if (index > -1) {
      // Fire all employees
      const company = this.companies[index];
      company.employees.forEach(emp => {
        const user = this.getUserById(emp.userId);
        if (user) {
          user.setJob(null, 0);
        }
      });

      this.companies.splice(index, 1);
      this.saveState();
      return true;
    }
    return false;
  }

  // School methods
  createSchool(name, type, countryId, founderId) {
    const school = new School(name, type, countryId, founderId);
    this.schools.push(school);
    this.saveState();
    return school;
  }

  getSchoolById(schoolId) {
    return this.schools.find(s => s.id === schoolId) || null;
  }

  getSchoolsByCountry(countryId) {
    return this.schools.filter(s => s.countryId === countryId);
  }

  getAllSchools() {
    return this.schools;
  }

  deleteSchool(schoolId) {
    const index = this.schools.findIndex(s => s.id === schoolId);
    if (index > -1) {
      // Remove all students
      const school = this.schools[index];
      school.students.forEach(student => {
        // Students keep their skills but are removed from school
      });

      this.schools.splice(index, 1);
      this.saveState();
      return true;
    }
    return false;
  }

  // Family methods
  createFamily(parent1Id, parent2Id = null) {
    const family = new Family(parent1Id, parent2Id);
    this.families.push(family);

    // Update users
    const parent1 = this.getUserById(parent1Id);
    if (parent1) {
      parent1.familyId = family.id;
    }

    if (parent2Id) {
      const parent2 = this.getUserById(parent2Id);
      if (parent2) {
        parent2.familyId = family.id;
      }
    }

    this.saveState();
    return family;
  }

  getFamilyById(familyId) {
    return this.families.find(f => f.id === familyId) || null;
  }

  getFamilyByUserId(userId) {
    return this.families.find(f => f.parentIds.includes(userId) || f.childIds.includes(userId)) || null;
  }

  // Orphanage methods
  createOrphanage(countryId, name = 'پرورشگاه دولتی') {
    const orphanage = new Orphanage(countryId, name);
    this.orphanages.push(orphanage);
    this.saveState();
    return orphanage;
  }

  getOrphanageByCountry(countryId) {
    return this.orphanages.find(o => o.countryId === countryId) || null;
  }

  addOrphanToOrphanage(orphanageId, childId) {
    const orphanage = this.orphanages.find(o => o.id === orphanageId);
    if (orphanage) {
      return orphanage.addChild(childId);
    }
    return false;
  }

  // Helper method for filtering users by country
  usersFilterByCountry(countryId) {
    return Object.values(this.users).filter(u => u.countryId === countryId);
  }

  // Get game statistics
  getStatistics() {
    return {
      totalUsers: Object.keys(this.users).length,
      aliveUsers: Object.values(this.users).filter(u => u.isAlive).length,
      totalCountries: this.countries.length,
      totalFamilies: this.families.length,
      totalOrphanages: this.orphanages.length,
      totalOrganizations: this.organizations.length,
      totalCompanies: this.companies.length,
      totalSchools: this.schools.length,
      usersInGroups: Object.values(this.users).filter(u => u.currentGroupId).length,
      soloPlayers: Object.values(this.users).filter(u => u.playMode === 'solo').length
    };
  }

  // Reset all data (for testing)
  resetAll() {
    this.users = {};
    this.countries = [];
    this.families = [];
    this.orphanages = [];
    this.companies = [];
    this.schools = [];
    this.groupToCountryMap = {};
    this.telegramIdToUserIdMap = {};

    // Reinitialize organizations
    this.organizations = [];
    PREDEFINED_ORGS.forEach(orgData => {
      const org = new InternationalOrganization(orgData.name, orgData.description);
      org.type = orgData.type;
      this.organizations.push(org);
    });

    this.saveState();
    console.log('🔄 تمام داده‌ها ریست شدند');
  }
}

module.exports = GameStateManager;
