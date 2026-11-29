const mongoose = require('mongoose');

const journeySchema = new mongoose.Schema({
  period: { type: String, required: true, trim: true },      // e.g. "2025 — 2026"
  kicker: { type: String, default: '' },                      // e.g. "FULL-STACK CERTIFICATION"
  organization: { type: String, required: true, trim: true },
  degree: { type: String, default: '' },
  description: { type: String, default: '' },
  pills: [{ type: String, trim: true }],
  current: { type: Boolean, default: false },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Journey', journeySchema);
