const Admin = require('../models/Admin');

// superadmin: list / add / remove other admins
exports.listAdmins = async (req, res) => {
  const data = await Admin.find().select('-password').sort({ createdAt: 1 });
  res.json({ success: true, data });
};

exports.createAdmin = async (req, res) => {
  try {
    const { username, email, password, name, role } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: 'Username, email and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }
    const admin = await Admin.create({ username, email, password, name: name || username, role: role === 'superadmin' ? 'superadmin' : 'admin' });
    res.status(201).json({ success: true, message: 'Admin created!', data: { id: admin._id, username: admin.username, email: admin.email, role: admin.role, name: admin.name } });
  } catch (e) {
    const dup = e.code === 11000;
    res.status(400).json({ success: false, message: dup ? 'Username or email already exists.' : e.message });
  }
};

exports.deleteAdmin = async (req, res) => {
  if (String(req.admin._id) === req.params.id) {
    return res.status(400).json({ success: false, message: 'You cannot delete your own account.' });
  }
  await Admin.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Admin removed.' });
};
