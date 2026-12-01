const Project = require('../models/Project');
const Settings = require('../models/Settings');

// @desc    Get all projects (public)
// @route   GET /api/projects
const getProjects = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category && category !== 'all') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { techTags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const projects = await Project.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ success: false, message: 'Server error fetching projects.' });
  }
};

// @desc    Create a project (admin only)
// @route   POST /api/projects
const createProject = async (req, res) => {
  try {
    const { title, description, category, techTags, liveUrl, githubUrl, gradientClass, symbol, codeSnippet, featured, year, image, label } = req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Title and description are required.' });
    }

    const site = githubUrl ? null : await Settings.findOne({ key: 'main' });
    const newProject = await Project.create({
      title,
      description,
      category: category || 'mern',
      techTags: Array.isArray(techTags) ? techTags : (techTags ? techTags.split(',').map(t => t.trim()) : []),
      liveUrl: liveUrl || '#',
      githubUrl: githubUrl || (site && site.github) || '',
      gradientClass: gradientClass || 'grad-blue',
      symbol: symbol || '🚀',
      codeSnippet: codeSnippet || '// Production ready MERN',
      label: label || '',
      image: image || '',
      featured: featured !== undefined ? featured : true,
      year: year || '2026'
    });

    res.status(201).json({ success: true, message: 'Project created successfully!', data: newProject });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ success: false, message: 'Server error creating project.' });
  }
};

// @desc    Update project (admin only)
// @route   PUT /api/projects/:id
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    let project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    if (req.body.techTags && typeof req.body.techTags === 'string') {
      req.body.techTags = req.body.techTags.split(',').map(t => t.trim());
    }

    project = await Project.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    res.json({ success: true, message: 'Project updated successfully!', data: project });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ success: false, message: 'Server error updating project.' });
  }
};

// @desc    Delete project (admin only)
// @route   DELETE /api/projects/:id
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    await Project.findByIdAndDelete(id);
    res.json({ success: true, message: 'Project deleted successfully!' });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ success: false, message: 'Server error deleting project.' });
  }
};

module.exports = { getProjects, createProject, updateProject, deleteProject };
