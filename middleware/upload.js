const multer = require('multer');

const fileFilter = (req, file, cb) => {
  if (/^image\/(jpeg|png|webp|gif|svg\+xml)$/.test(file.mimetype)) return cb(null, true);
  cb(new Error('Only image files are allowed.'));
};

// memory storage: the image is saved to MongoDB by uploadController
module.exports = multer({ storage: multer.memoryStorage(), fileFilter, limits: { fileSize: 4 * 1024 * 1024 } });
