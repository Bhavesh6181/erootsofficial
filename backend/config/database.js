const mongoose = require('mongoose');
require('./loadEnv');

let initialized = false;

const connectDB = async () => {
  try {
    if (process.env.NODE_ENV === 'production' && !process.env.MONGODB_URI) {
      throw new Error('MongoDB configuration is required');
    }
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/eroots', {
      autoIndex: process.env.NODE_ENV !== 'production',
      autoCreate: process.env.NODE_ENV !== 'production',
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    
    await require('../services/tokenRevocations').ensureIndex();
    initialized = true;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);
    console.log(`Atlas Cluster: ${process.env.MONGODB_URI && process.env.MONGODB_URI.includes('mongodb+srv') ? 'Atlas Cloud' : 'Local'}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err.name);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
    });
    
    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('MongoDB connection closed through app termination');
      process.exit(0);
    });
    
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.name);
    process.exit(1);
  }
};

connectDB.isReady = () => initialized && mongoose.connection.readyState === 1;

module.exports = connectDB;
