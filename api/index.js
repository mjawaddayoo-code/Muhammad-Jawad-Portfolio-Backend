// Vercel serverless entry: every /api/* request lands here.
const { app, connectDB } = require('../server');

module.exports = async (req, res) => {
  try { await connectDB(); }
  catch (e) { return res.status(500).json({ success: false, message: 'Database connection failed.' }); }
  return app(req, res);
};
