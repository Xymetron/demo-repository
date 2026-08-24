/**
 * Xymetron Core - Central API and World Engine
 * 
 * This is the main entry point for the Xymetron Core API.
 * It provides a headless, modular, and extensible foundation
 * for virtual world simulation.
 */

const express = require('express');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.API_PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request ID middleware
app.use((req, res, next) => {
  req.requestId = require('uuid').v4();
  res.setHeader('X-Request-ID', req.requestId);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    data: {
      status: 'healthy',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      requestId: req.requestId
    },
    meta: {
      requestId: req.requestId
    }
  });
});

// Ready check endpoint
app.get('/ready', (req, res) => {
  res.json({
    success: true,
    data: {
      ready: true,
      services: {
        api: 'online',
        database: 'online',
        events: 'online'
      },
      timestamp: new Date().toISOString(),
      requestId: req.requestId
    },
    meta: {
      requestId: req.requestId
    }
  });
});

// API v1 routes
app.use('/api/v1', require('./routes'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(`[${req.requestId}] Error:`, err.message);
  
  res.status(err.status || 500).json({
    success: false,
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: err.message || 'An unexpected error occurred',
      requestId: req.requestId
    },
    meta: {
      requestId: req.requestId
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Xymetron Core API running on port ${PORT}`);
  console.log(`📝 Version: 1.0.0`);
  console.log(`🔗 Health: http://localhost:${PORT}/health`);
  console.log(`🔗 API v1: http://localhost:${PORT}/api/v1`);
});

module.exports = app;
