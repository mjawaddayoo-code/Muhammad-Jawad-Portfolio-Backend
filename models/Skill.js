const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['frontend', 'backend', 'database', 'tools'],
    default: 'frontend'
  },
  percentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
    default: 85
  },
  icon: {
    type: String,
    default: ''   // logo image link(s) "/api/files/<id>", comma separated (filled by seed or admin)
  }
}, { timestamps: true });

module.exports = mongoose.model('Skill', skillSchema);
