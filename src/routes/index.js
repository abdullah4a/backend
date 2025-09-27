const express = require('express');
const taskRoutes = require('./taskRoute');
const router = express.Router();

// Mount routes
router.use('/tasks', taskRoutes);

// Welcome route
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;