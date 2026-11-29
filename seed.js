// Run once:  npm run seed
// Fills MongoDB with the exact content that was in the original portfolio.
require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Service = require('./models/Service');
const Journey = require('./models/Journey');
const Settings = require('./models/Settings');
const Certificate = require('./models/Certificate');

const { projects, skills, services, journey, certificates, settings } = require('./seedData.json');

(async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jawad_portfolio');
  const reset = process.argv.includes('--reset');
  if (reset) await Promise.all([Project, Skill, Service, Journey, Certificate, Settings].map(M => M.deleteMany({})));

  const fill = async (M, data, name) => {
    if (await M.countDocuments()) return console.log(`• ${name}: already has data (use --reset to overwrite)`);
    await M.insertMany(data); console.log(`✔ ${name}: ${data.length} added`);
  };
  await fill(Project, projects, 'Projects');
  await fill(Skill, skills, 'Skills');
  await fill(Service, services, 'Services');
  await fill(Journey, journey, 'Journey');
  await fill(Certificate, certificates, 'Certificates');

  // Site settings (name, links, photo, logo, hero/about texts...) saved in MongoDB
  const current = await Settings.collection.findOne({ key: 'main' });
  if (!current) {
    await Settings.create({ key: 'main', ...settings });
    console.log('✔ Settings: saved');
  } else {
    // keep what you already edited, only add fields that are missing
    const missing = Object.fromEntries(Object.entries(settings).filter(([k]) => current[k] === undefined));
    if (Object.keys(missing).length) { await Settings.collection.updateOne({ key: 'main' }, { $set: missing }); console.log(`✔ Settings: ${Object.keys(missing).length} missing fields added`); }
    else console.log('• Settings: already complete (use --reset to overwrite)');
  }

  const { ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_EMAIL } = process.env;
  if (ADMIN_USERNAME && !(await Admin.findOne({ username: ADMIN_USERNAME }))) {
    await Admin.create({ username: ADMIN_USERNAME, password: ADMIN_PASSWORD, email: ADMIN_EMAIL, role: 'superadmin' });
    console.log(`✔ Super admin created: ${ADMIN_USERNAME}`);
  }
  await mongoose.disconnect();
  console.log('Done.');
})().catch(e => { console.error(e); process.exit(1); });
