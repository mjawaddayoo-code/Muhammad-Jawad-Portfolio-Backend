const Message = require('../models/Message');

// public: visitor sends contact form
exports.createMessage = async (req, res) => {
  try {
    const { name, email, service, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email and message are required.' });
    }
    await Message.create({ name, email, service, message });
    res.status(201).json({ success: true, message: 'Message sent successfully!' });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Could not send message.' });
  }
};

// admin
exports.getMessages = async (req, res) => {
  const data = await Message.find().sort({ createdAt: -1 });
  res.json({ success: true, count: data.length, data });
};

exports.updateMessage = async (req, res) => {
  const doc = await Message.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
  if (!doc) return res.status(404).json({ success: false, message: 'Message not found.' });
  res.json({ success: true, data: doc });
};

exports.deleteMessage = async (req, res) => {
  await Message.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Message deleted.' });
};
