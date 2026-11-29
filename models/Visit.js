const mongoose = require('mongoose');

// One document per visitor browser (visitorId is a random id kept in the visitor's own browser).
// No IP address is stored. Name / email / WhatsApp exist only if the visitor typed them in the
// "Looking for a web developer?" form on the website.
const visitSchema = new mongoose.Schema({
  visitorId: { type: String, required: true, unique: true, index: true },
  source: { type: String, default: 'direct' },          // instagram, tiktok, facebook, linkedin, whatsapp, google, direct…
  sources: { type: [String], default: [] },              // every source this visitor has come from
  referrer: { type: String, default: '' },
  device: { type: String, default: 'desktop' },
  visitCount: { type: Number, default: 1 },
  lastVisitAt: { type: Date, default: Date.now },

  name: { type: String, default: '', trim: true },
  email: { type: String, default: '', trim: true, lowercase: true },
  whatsapp: { type: String, default: '', trim: true },
  message: { type: String, default: '', trim: true },
  leadAt: { type: Date },

  contacted: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Visit', visitSchema);
