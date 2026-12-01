const connectDB = require('../config/db');
const explainDbError = require('../utils/explainDbError');

// Runs before every /api route: makes sure MongoDB is connected (re-used between requests).
// If it is not, the client gets a readable JSON error (with CORS headers, so the browser can read it).
module.exports = async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (e) {
    console.error('MongoDB connection failed:', e && e.message);
    const { reason, hint } = explainDbError(e);
    res.status(500).json({ success: false, db: false, message: 'Database connection failed.', reason, hint });
  }
};
