const express = require('express');
// const healthRoutes = require('./health');

const router = express.Router();

// Mount routes
// router.use('/health', healthRoutes);

// Welcome route
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;