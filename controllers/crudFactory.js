// Generic CRUD handlers so every admin-managed section behaves the same way.
const toArray = (v) => Array.isArray(v) ? v : (typeof v === 'string' ? v.split(',').map(t => t.trim()).filter(Boolean) : v);

const arrayFields = ['tags', 'pills', 'techTags'];

const normalise = (body) => {
  const data = { ...body };
  arrayFields.forEach(f => { if (data[f] !== undefined) data[f] = toArray(data[f]); });
  delete data._id; delete data.__v;
  return data;
};

module.exports = (Model, label, sort = { order: 1, createdAt: 1 }) => ({
  list: async (req, res) => {
    try {
      const data = await Model.find().sort(sort);
      res.json({ success: true, count: data.length, data });
    } catch (e) { res.status(500).json({ success: false, message: `Error fetching ${label}.` }); }
  },
  create: async (req, res) => {
    try {
      const doc = await Model.create(normalise(req.body));
      res.status(201).json({ success: true, message: `${label} added!`, data: doc });
    } catch (e) { res.status(400).json({ success: false, message: e.message }); }
  },
  update: async (req, res) => {
    try {
      const doc = await Model.findByIdAndUpdate(req.params.id, normalise(req.body), { new: true, runValidators: true });
      if (!doc) return res.status(404).json({ success: false, message: `${label} not found.` });
      res.json({ success: true, message: `${label} updated!`, data: doc });
    } catch (e) { res.status(400).json({ success: false, message: e.message }); }
  },
  remove: async (req, res) => {
    try {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) return res.status(404).json({ success: false, message: `${label} not found.` });
      res.json({ success: true, message: `${label} deleted!` });
    } catch (e) { res.status(400).json({ success: false, message: e.message }); }
  }
});
