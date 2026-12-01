const Admin = require('../models/Admin');

// First run: make sure at least one super admin exists (from ADMIN_* env variables)
module.exports = async function ensureAdmin() {
  if (await Admin.countDocuments()) return;
  const { ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_EMAIL } = process.env;
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD || !ADMIN_EMAIL) return;
  await Admin.create({ username: ADMIN_USERNAME, password: ADMIN_PASSWORD, email: ADMIN_EMAIL, role: 'superadmin' });
  console.log(`✔ Super admin created: ${ADMIN_USERNAME}`);
};
