const mongoose = require('mongoose');

// Uploaded images are stored in MongoDB because Vercel's disk is read-only.
const fileSchema = new mongoose.Schema({
  mime: { type: String, required: true },
  size: { type: Number, default: 0 },
  data: { type: Buffer, required: true }
}, { timestamps: true });

module.exports = mongoose.model('File', fileSchema);
