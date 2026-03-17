const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000 // 5 seconds timeout
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.log("CRITICAL: The server is running but cannot connect to MongoDB Atlas. Please ensure your IP address is whitelisted in your MongoDB Atlas 'Network Access' settings (allow 0.0.0.0/0 for testing).");
    return false;
  }
};

module.exports = connectDB;
