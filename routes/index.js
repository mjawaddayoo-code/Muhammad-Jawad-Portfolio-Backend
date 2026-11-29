const router = require('express').Router();
const { protect, superOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');
const crud = require('../controllers/crudFactory');

const Skill = require('../models/Skill');
const Service = require('../models/Service');
const Journey = require('../models/Journey');
const Certificate = require('../models/Certificate');

const auth = require('../controllers/authController');
const project = require('../controllers/projectController');
const message = require('../controllers/messageController');
const settings = require('../controllers/settingsController');
const visits = require('../controllers/visitController');
const admins = require('../controllers/adminController');
const { uploadImage, getFile } = require('../controllers/uploadController');

const skills = crud(Skill, 'Skill', { category: 1, createdAt: 1 });
const services = crud(Service, 'Service');
const journey = crud(Journey, 'Journey item');
const certificates = crud(Certificate, 'Certificate');

// ---------- Auth ----------
router.post('/auth/login', auth.loginAdmin);
router.get('/auth/profile', protect, auth.getAdminProfile);
router.put('/auth/password', protect, auth.changePassword);

// ---------- Public ----------
router.get('/projects', project.getProjects);
router.get('/skills', skills.list);
router.get('/services', services.list);
router.get('/journey', journey.list);
router.get('/certificates', certificates.list);
router.get('/settings', settings.getSettings);
router.post('/messages', message.createMessage);
router.post('/visits/track', visits.limit(40), visits.track);
router.post('/visits/lead', visits.limit(8), visits.lead);

// ---------- Admin (JWT protected) ----------
router.post('/projects', protect, project.createProject);
router.put('/projects/:id', protect, project.updateProject);
router.delete('/projects/:id', protect, project.deleteProject);

router.post('/skills', protect, skills.create);
router.put('/skills/:id', protect, skills.update);
router.delete('/skills/:id', protect, skills.remove);

router.post('/services', protect, services.create);
router.put('/services/:id', protect, services.update);
router.delete('/services/:id', protect, services.remove);

router.post('/journey', protect, journey.create);
router.put('/journey/:id', protect, journey.update);
router.delete('/journey/:id', protect, journey.remove);

router.post('/certificates', protect, certificates.create);
router.put('/certificates/:id', protect, certificates.update);
router.delete('/certificates/:id', protect, certificates.remove);

router.put('/settings', protect, settings.updateSettings);

router.get('/messages', protect, message.getMessages);
router.put('/messages/:id', protect, message.updateMessage);
router.delete('/messages/:id', protect, message.deleteMessage);

router.get('/visits', protect, visits.list);
router.put('/visits/:id', protect, visits.update);
router.delete('/visits/:id', protect, visits.remove);

router.post('/upload', protect, (req, res, next) => {
  upload.single('image')(req, res, (err) => {
    if (err) return res.status(400).json({ success: false, message: err.message });
    next();
  });
}, uploadImage);

router.get('/files/:id', getFile);

// default photo + logo that ship with the backend (assets/ folder)
router.get('/assets/:name', (req, res) => {
  if (!['profile.jpg', 'logo.svg'].includes(req.params.name)) return res.status(404).end();
  res.set('Cache-Control', 'public, max-age=86400');
  res.sendFile(require('path').join(__dirname, '..', 'assets', req.params.name));
});

// ---------- Super admin: manage admins ----------
router.get('/admins', protect, superOnly, admins.listAdmins);
router.post('/admins', protect, superOnly, admins.createAdmin);
router.delete('/admins/:id', protect, superOnly, admins.deleteAdmin);

module.exports = router;
