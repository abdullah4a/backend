const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
  try {
    const baseUri = process.env.MONGODB_URI || "mongodb://localhost:27017";
    const dbName = process.env.MONGODB_DB_NAME || "taskManagerDB";
    
    // Clean the database name (remove invalid characters)
    const cleanDbName = dbName.replace(/[^a-zA-Z0-9_]/g, '_');
    
    // Construct full URI with database name
    const fullUri = `${baseUri}/${cleanDbName}`;
    
    const options = {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    await mongoose.connect(fullUri, options);
    
    logger.info('Connected to MongoDB with Mongoose');
    logger.info(`Database: ${mongoose.connection.db.databaseName}`);
    
    // Test the connection
    await mongoose.connection.db.admin().ping();
    logger.info('MongoDB ping successful');
    
  } catch (error) {
    logger.error(`MongoDB connection error: ${error.message}`);
    logger.error('Make sure MongoDB is running on your system');
    
    // Don't exit the process, just log the error
    logger.info('Server will continue running without database connection');
  }
};

// Handle connection events
mongoose.connection.on('connected', () => {
  logger.info('Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  logger.error(`Mongoose connection error: ${err}`);
});

mongoose.connection.on('disconnected', () => {
  logger.warn('Mongoose disconnected from MongoDB');
});

// Graceful shutdown
process.on('SIGINT', async () => {
  logger.info('Received SIGINT. Gracefully shutting down...');
  await mongoose.connection.close();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  logger.info('Received SIGTERM. Gracefully shutting down...');
  await mongoose.connection.close();
  process.exit(0);
});

module.exports = { connectDB };