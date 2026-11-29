require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Admin = require('./models/Admin');

const app = express();
const PORT = process.env.PORT || 5000;

app.set('trust proxy', 1);
// Frontend link(s) allowed to call this API. Set CLIENT_URL in .env / Vercel (comma-separated for more than one).
const allowed = (process.env.CLIENT_URL || '').split(',').map((u) => u.trim().replace(/\/$/, '')).filter(Boolean);
app.use(cors({ origin: allowed.length ? allowed : true }));
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (req, res) => res.json({ success: true, status: 'ok' }));
app.use('/api', require('./routes'));
app.use('/api', (req, res) => res.status(404).json({ success: false, message: 'Route not found.' }));

// First run: make sure at least one super admin exists (from .env)
async function ensureAdmin() {
  if (await Admin.countDocuments()) return;
  const { ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_EMAIL } = process.env;
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD || !ADMIN_EMAIL) return;
  await Admin.create({ username: ADMIN_USERNAME, password: ADMIN_PASSWORD, email: ADMIN_EMAIL, role: 'superadmin' });
  console.log(`✔ Super admin created: ${ADMIN_USERNAME}`);
}

let connecting;
async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  if (!connecting) {
    connecting = mongoose
      .connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jawad_portfolio')
      .then(ensureAdmin)
      .catch((e) => { connecting = null; throw e; });
  }
  await connecting;
}

module.exports = { app, connectDB };

// local: `npm start` / `npm run dev`
if (require.main === module) {
  connectDB()
    .then(() => app.listen(PORT, () => console.log(`✔ Server running on http://localhost:${PORT}`)))
    .catch((err) => { console.error('MongoDB connection error:', err.message); process.exit(1); });
}
