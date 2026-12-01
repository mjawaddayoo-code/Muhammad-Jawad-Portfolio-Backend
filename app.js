require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const dbConnect = require('./middleware/dbConnect');
const explainDbError = require('./utils/explainDbError');

const app = express();

app.set('trust proxy', 1);

// Frontend link(s) allowed to call this API. Set CLIENT_URL in .env / Vercel (comma-separated for more than one).
const allowed = (process.env.CLIENT_URL || '').split(',').map((u) => u.trim().replace(/\/$/, '')).filter(Boolean);
app.use(cors({ origin: allowed.length ? allowed : true }));
app.use(express.json({ limit: '2mb' }));

// ---- routes that need no database ----
const running = (req, res) => res.json({ success: true, message: 'Portfolio API is running.' });
app.get('/', running);
app.get('/api', running);
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Health check: always answers 200. If MongoDB is not connected it says why.
app.get('/api/health', async (req, res) => {
  try {
    await connectDB();
    res.json({ success: true, status: 'ok', db: true });
  } catch (e) {
    const { reason, hint } = explainDbError(e);
    res.json({ success: false, status: 'error', db: false, reason, hint });
  }
});

// ---- API routes (MongoDB connected first) ----
app.use('/api', dbConnect, require('./routes'));
app.use('/api', (req, res) => res.status(404).json({ success: false, message: 'Route not found.' }));

module.exports = app;
