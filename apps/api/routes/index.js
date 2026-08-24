/**
 * API Routes - Version 1
 * 
 * Central routing for all API v1 endpoints
 */

const express = require('express');
const router = express.Router();

// Import route modules
const authRoutes = require('./auth');
const userRoutes = require('./users');
const worldRoutes = require('./worlds');
const entityRoutes = require('./entities');
const nodeRoutes = require('./nodes');
const eventRoutes = require('./events');
const permissionRoutes = require('./permissions');

// Register routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/worlds', worldRoutes);
router.use('/entities', entityRoutes);
router.use('/nodes', nodeRoutes);
router.use('/events', eventRoutes);
router.use('/permissions', permissionRoutes);

// Root API info
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: {
      name: 'Xymetron API',
      version: 'v1',
      description: 'Distributed virtual world simulation engine',
      endpoints: [
        '/api/v1/auth',
        '/api/v1/users',
        '/api/v1/worlds',
        '/api/v1/entities',
        '/api/v1/nodes',
        '/api/v1/events',
        '/api/v1/permissions'
      ],
      documentation: '/docs',
      timestamp: new Date().toISOString()
    },
    meta: {
      requestId: req.requestId
    }
  });
});

module.exports = router;
