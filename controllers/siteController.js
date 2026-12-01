const Settings = require('../models/Settings');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Service = require('../models/Service');
const Journey = require('../models/Journey');
const Certificate = require('../models/Certificate');
const uiTexts = require('../uiTexts.json');

// One request = everything the public website needs (settings + all sections).
// Fewer requests means a faster first load and no half-loaded page on Vercel cold starts.
exports.getSite = async (req, res) => {
  try {
    const [settingsDoc, projects, skills, services, journey, certificates] = await Promise.all([
      Settings.findOne({ key: 'main' }),
      Project.find().sort({ createdAt: -1 }),
      Skill.find().sort({ category: 1, createdAt: 1 }),
      Service.find().sort({ order: 1, createdAt: 1 }),
      Journey.find().sort({ order: 1, createdAt: 1 }),
      Certificate.find().sort({ order: 1, createdAt: 1 })
    ]);
    const settings = (settingsDoc || (await Settings.create({ key: 'main' }))).toObject();
    settings.ui = { ...uiTexts, ...(settings.ui || {}) };
    res.json({ success: true, data: { settings, projects, skills, services, journey, certificates } });
  } catch (e) {
    console.error('Error fetching site data:', e);
    res.status(500).json({ success: false, message: 'Error fetching site data.' });
  }
};
