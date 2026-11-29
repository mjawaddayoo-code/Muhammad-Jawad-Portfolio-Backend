const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['mern', 'frontend', 'backend', 'fullstack'],
    default: 'mern'
  },
  techTags: [{
    type: String,
    trim: true
  }],
  liveUrl: {
    type: String,
    default: '#'
  },
  githubUrl: {
    type: String,
    default: 'https://github.com/muhammad-jawad13'
  },
  gradientClass: {
    type: String,
    default: 'grad-blue'
  },
  symbol: {
    type: String,
    default: '🚀'
  },
  codeSnippet: {
    type: String,
    default: '// Production ready MERN component'
  },
  label: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    default: ''
  },
  featured: {
    type: Boolean,
    default: true
  },
  year: {
    type: String,
    default: '2026'
  }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
