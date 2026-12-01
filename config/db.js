require('dotenv').config();
const mongoose = require('mongoose');
const ensureAdmin = require('../utils/ensureAdmin');

// accepts MONGO_URI (or MONGODB_URI); removes spaces / quotes that are often pasted by mistake
const getMongoUri = () => (process.env.MONGO_URI || process.env.MONGODB_URI || '').trim().replace(/^["']|["']$/g, '');

let connecting; // re-used between requests (Vercel keeps the function warm)

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!connecting) {
    const uri = getMongoUri();
    if (!uri && process.env.VERCEL) throw new Error('MONGO_URI is not set in the Vercel Environment Variables (add it, then Redeploy).');
    connecting = mongoose
      .connect(uri || 'mongodb://127.0.0.1:27017/jawad_portfolio', { serverSelectionTimeoutMS: 6000 })
      .then(ensureAdmin)
      .catch((e) => { connecting = null; throw e; });
  }
  await connecting;
  return mongoose.connection;
};

module.exports = connectDB;
