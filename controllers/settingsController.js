const Settings = require('../models/Settings');

const getOrCreate = async () => (await Settings.findOne({ key: 'main' })) || (await Settings.create({ key: 'main' }));

// older databases stored the photo as a frontend file path; the files now live in this backend
const LEGACY = { '/assets/profile.jpg': '/api/assets/profile.jpg', '/assets/logo.svg': '/api/assets/logo.svg' };

exports.getSettings = async (req, res) => {
  try {
    const data = (await getOrCreate()).toObject();
    ['profileImage', 'logo'].forEach((k) => { if (LEGACY[data[k]]) data[k] = LEGACY[data[k]]; });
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
    await doc.save();
    res.json({ success: true, message: 'Settings saved!', data: doc });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};
