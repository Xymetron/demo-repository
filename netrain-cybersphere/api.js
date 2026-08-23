/**
 * API Server for Netrain Cybersphere
 * Central API that all interfaces connect to
 * This will be expanded with blockchain integration
 */

const express = require('express');
const app = express();
const PORT = process.env.API_PORT || 3000;

app.use(express.json());

// In-memory storage (will be replaced with blockchain)
const gameState = {
  users: new Map(),
  countries: new Map(),
  organizations: new Map()
};

/**
 * @route GET /api/health
 * @description Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

/**
 * @route GET /api/users/:id
 * @description Get user by ID
 */
app.get('/api/users/:id', (req, res) => {
  const user = gameState.users.get(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

/**
 * @route POST /api/users
 * @description Create a new user
 */
app.post('/api/users', (req, res) => {
  const { telegramId, username } = req.body;
  
  if (!telegramId) {
    return res.status(400).json({ error: 'telegramId is required' });
  }
  
  const user = {
    id: require('uuid').v4(),
    telegramId,
    username: username || `User_${telegramId}`,
    countryId: null,
    familyId: null,
    isAlive: true,
    health: 100,
    age: 0,
    wealth: 0,
    job: null,
    role: 'citizen',
    status: 'healthy',
    createdAt: Date.now()
  };
  
  gameState.users.set(user.id, user);
  res.status(201).json(user);
});

/**
 * @route GET /api/countries
 * @description Get all countries
 */
app.get('/api/countries', (req, res) => {
  const countries = Array.from(gameState.countries.values());
  res.json(countries);
});

/**
 * @route POST /api/countries
 * @description Create a new country
 */
app.post('/api/countries', (req, res) => {
  const { name, creatorId } = req.body;
  
  if (!name || !creatorId) {
    return res.status(400).json({ error: 'name and creatorId are required' });
  }
  
  const country = {
    id: require('uuid').v4(),
    name,
    currency: `${name} Coin`,
    treasury: 0,
    citizens: [creatorId],
    government: {
      type: 'democracy',
      president: creatorId,
      ministers: []
    },
    laws: [],
    allies: [],
    enemies: [],
    createdAt: Date.now()
  };
  
  gameState.countries.set(country.id, country);
  
  // Update user's country
  const user = gameState.users.get(creatorId);
  if (user) {
    user.countryId = country.id;
    user.role = 'president';
  }
  
  res.status(201).json(country);
});

/**
 * @route GET /api/organizations
 * @description Get all international organizations
 */
app.get('/api/organizations', (req, res) => {
  const organizations = Array.from(gameState.organizations.values());
  res.json(organizations);
});

/**
 * @route POST /api/organizations
 * @description Create a new international organization
 */
app.post('/api/organizations', (req, res) => {
  const { name } = req.body;
  
  if (!name) {
    return res.status(400).json({ error: 'name is required' });
  }
  
  const organization = {
    id: require('uuid').v4(),
    name,
    members: [],
    president: null,
    donations: new Map(),
    agenda: []
  };
  
  gameState.organizations.set(organization.id, organization);
  res.status(201).json(organization);
});

/**
 * @route POST /api/organizations/:id/donate
 * @description Donate to an organization
 */
app.post('/api/organizations/:id/donate', (req, res) => {
  const { id } = req.params;
  const { countryId, amount } = req.body;
  
  const org = gameState.organizations.get(id);
  if (!org) {
    return res.status(404).json({ error: 'Organization not found' });
  }
  
  const current = org.donations.get(countryId) || 0;
  org.donations.set(countryId, current + amount);
  
  // Update president based on highest donation
  let maxDonation = 0;
  let newPresident = null;
  org.donations.forEach((amt, cId) => {
    if (amt > maxDonation) {
      maxDonation = amt;
      newPresident = cId;
    }
  });
  
  const presidentChanged = newPresident !== org.president;
  org.president = newPresident;
  
  res.json({ 
    success: true, 
    presidentChanged,
    newPresident: org.president 
  });
});

/**
 * @route GET /api/game-state
 * @description Get complete game state (admin only in production)
 */
app.get('/api/game-state', (req, res) => {
  res.json({
    users: Array.from(gameState.users.values()),
    countries: Array.from(gameState.countries.values()),
    organizations: Array.from(gameState.organizations.values()),
    stats: {
      totalUsers: gameState.users.size,
      totalCountries: gameState.countries.size,
      totalOrganizations: gameState.organizations.size
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('API Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Netrain Cybersphere API running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;
