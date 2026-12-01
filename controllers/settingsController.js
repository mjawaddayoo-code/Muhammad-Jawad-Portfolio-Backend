const Settings = require('../models/Settings');
const uiTexts = require('../uiTexts.json');

const getOrCreate = async () => (await Settings.findOne({ key: 'main' })) || (await Settings.create({ key: 'main' }));

exports.getSettings = async (req, res) => {
  try {
    const data = (await getOrCreate()).toObject();
    data.ui = { ...uiTexts, ...(data.ui || {}) };   // a text that was never saved yet still has its default
    res.json({ success: true, data });
  }
  catch (e) { res.status(500).json({ success: false, message: 'Error fetching settings.' }); }
};

exports.updateSettings = async (req, res) => {
  try {
    const doc = await getOrCreate();
    const LISTS = ['about', 'techCloud', 'heroStats', 'heroPills', 'heroBadges', 'aboutHighlights'];
    const allowed = ['name', 'role', 'location', 'email', 'linkedin', 'github', 'instagram', 'facebook', 'whatsapp', 'profileImage', 'logo', 'heroLead', 'availability', 'marquee',
      'heroBadge', 'heroGreeting', 'heroRole', 'cardNote', 'aboutStatValue', 'aboutStatTitle', 'aboutStatText', 'education', 'certifications', 'coreStack', ...LISTS];
    const list = (v) => Array.isArray(v) ? v : String(v).split('\n').map(x => x.trim()).filter(Boolean);
    allowed.forEach(k => {
      if (req.body[k] === undefined) return;
      doc[k] = LISTS.includes(k) ? list(req.body[k]) : req.body[k];
    });
    if (req.body.ui && typeof req.body.ui === 'object') {
      const clean = {};
      Object.keys(uiTexts).forEach((k) => { if (typeof req.body.ui[k] === 'string') clean[k] = req.body.ui[k]; });
      doc.ui = { ...uiTexts, ...(doc.ui || {}), ...clean };
      doc.markModified('ui');
    }
    await doc.save();
    res.json({ success: true, message: 'Settings saved!', data: doc });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};
