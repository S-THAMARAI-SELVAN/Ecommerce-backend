import mongoose from 'mongoose';

global.dbConnected = false;

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI || process.env.MONGO_URI.includes('<username>')) {
      console.warn('\n[Database Warning] MONGO_URI is missing or contains placeholder values.');
      console.warn('[Database Warning] Running backend server in RESILIENT DEMO MODE with in-memory fallbacks.\n');
      global.dbConnected = false;
      return;
    }

    // Set connection timeout limit so it doesn't hang indefinitely if offline
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000 
    });
    
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
    global.dbConnected = true;
  } catch (error) {
    console.error(`\n[Database Error] Connection failed: ${error.message}`);
    console.warn('[Database Warning] Running backend server in RESILIENT DEMO MODE with in-memory fallbacks.\n');
    global.dbConnected = false;
  }
};

export default connectDB;
