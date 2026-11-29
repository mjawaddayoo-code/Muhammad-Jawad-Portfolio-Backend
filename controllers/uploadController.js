const mongoose = require('mongoose');
const File = require('../models/File');

// admin: save the image in MongoDB and return a public URL for it
exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No image uploaded.' });
    const doc = await File.create({ mime: req.file.mimetype, size: req.file.size, data: req.file.buffer });
    res.status(201).json({ success: true, url: `/api/files/${doc._id}` });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Could not save the image.' });
  }
};

// public: serve a saved image
exports.getFile = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).end();
    const doc = await File.findById(req.params.id);
    if (!doc) return res.status(404).end();
    res.set('Content-Type', doc.mime);
    res.set('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(doc.data);
  } catch (e) {
    res.status(500).end();
  }
};
