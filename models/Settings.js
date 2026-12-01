const mongoose = require('mongoose');
const seed = require('../seedData.json').settings;
const uiTexts = require('../uiTexts.json');

const settingsSchema = new mongoose.Schema({
  key: { type: String, default: 'main', unique: true },
  name: { type: String, default: seed.name },
  role: { type: String, default: seed.role },
  location: { type: String, default: seed.location },
  email: { type: String, default: seed.email },
  linkedin: { type: String, default: seed.linkedin },
  github: { type: String, default: seed.github },
  instagram: { type: String, default: seed.instagram },
  facebook: { type: String, default: seed.facebook },
  whatsapp: { type: String, default: seed.whatsapp },   // number with country code (923001234567) or a full wa.me link
  profileImage: { type: String, default: seed.profileImage },
  logo: { type: String, default: seed.logo },
  availability: { type: String, default: seed.availability },
  // **double asterisks** = bold text on the website
  heroLead: { type: String, default: seed.heroLead },
  about: { type: [String], default: seed.about },
  techCloud: { type: [String], default: seed.techCloud },
  marquee: { type: String, default: seed.marquee },
  // hero + about + footer texts (each list line like "Value | Label" is split by the website at the "|")
  heroBadge: { type: String, default: seed.heroBadge },
  heroGreeting: { type: String, default: seed.heroGreeting },
  heroRole: { type: String, default: seed.heroRole },
  heroStats: { type: [String], default: seed.heroStats },
  heroPills: { type: [String], default: seed.heroPills },
  heroBadges: { type: [String], default: seed.heroBadges },
  cardNote: { type: String, default: seed.cardNote },
  aboutHighlights: { type: [String], default: seed.aboutHighlights },
  aboutStatValue: { type: String, default: seed.aboutStatValue },
  aboutStatTitle: { type: String, default: seed.aboutStatTitle },
  aboutStatText: { type: String, default: seed.aboutStatText },
  education: { type: String, default: seed.education },
  certifications: { type: String, default: seed.certifications },
  coreStack: { type: String, default: seed.coreStack },
  // every menu / button / heading text of the website (key -> text), editable in Admin -> Website Texts
  ui: { type: mongoose.Schema.Types.Mixed, default: () => ({ ...uiTexts }) }
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
