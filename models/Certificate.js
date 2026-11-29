const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },       // e.g. "Full-Stack Web Development"
  issuer: { type: String, required: true, trim: true },      // e.g. "Saylani Mass I.T Training (S.M.I.T)"
  date: { type: String, default: '' },                        // e.g. "March 2026"
  description: { type: String, default: '' },
  image: { type: String, default: '' },                       // certificate picture (uploaded from admin)
  credentialUrl: { type: String, default: '' },               // optional verify link
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Certificate', certificateSchema);
