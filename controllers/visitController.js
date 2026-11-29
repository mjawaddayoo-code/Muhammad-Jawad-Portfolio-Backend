const Visit = require('../models/Visit');

// ---- tiny in-memory rate limiter for the public endpoints (no IP is saved anywhere) ----
const hits = new Map();
exports.limit = (max = 40, windowMs = 60_000) => (req, res, next) => {
  const now = Date.now();
  const key = `${req.ip}:${req.path}`;
  const rec = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (rec.length >= max) return res.status(429).json({ success: false, message: 'Too many requests.' });
  rec.push(now);
  hits.set(key, rec);
  if (hits.size > 5000) hits.clear();
  next();
};

const clean = (v, max) => String(v ?? '').replace(/[<>]/g, '').trim().slice(0, max);
const cleanSource = (v) => clean(v, 30).toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'direct';
const validId = (v) => /^[a-zA-Z0-9-]{8,64}$/.test(String(v || ''));
const deviceOf = (ua = '') => (/Mobi|Android|iPhone|iPad/i.test(ua) ? 'mobile' : 'desktop');

// public: called once per visit by the website
exports.track = async (req, res) => {
  try {
    const { visitorId, source, referrer } = req.body;
    if (!validId(visitorId)) return res.status(400).json({ success: false, message: 'Bad visitor id.' });
    const src = cleanSource(source);
    const update = {
      $inc: { visitCount: 1 },
      $set: { lastVisitAt: new Date() },
      $setOnInsert: { source: src, referrer: clean(referrer, 200), device: deviceOf(req.headers['user-agent']) }
    };
    if (src !== 'direct') update.$addToSet = { sources: src };
    await Visit.findOneAndUpdate({ visitorId }, update, { upsert: true, new: true, setDefaultsOnInsert: true });
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ success: false });
  }
};

// public: visitor voluntarily leaves their details
exports.lead = async (req, res) => {
  try {
    const { visitorId, name, email, whatsapp, message } = req.body;
    if (!validId(visitorId)) return res.status(400).json({ success: false, message: 'Bad visitor id.' });
    const n = clean(name, 80);
    const e = clean(email, 120).toLowerCase();
    const w = clean(whatsapp, 25).replace(/[^\d+]/g, '');
    if (!n) return res.status(400).json({ success: false, message: 'Please enter your name.' });
    if (!e && !w) return res.status(400).json({ success: false, message: 'Please enter an email or a WhatsApp number.' });
    if (e && !/^\S+@\S+\.\S+$/.test(e)) return res.status(400).json({ success: false, message: 'Please enter a valid email.' });
    if (w && w.replace(/\D/g, '').length < 8) return res.status(400).json({ success: false, message: 'Please enter a valid WhatsApp number with country code.' });

    await Visit.findOneAndUpdate(
      { visitorId },
      { $set: { name: n, email: e, whatsapp: w, message: clean(message, 500), leadAt: new Date(), lastVisitAt: new Date() },
        $setOnInsert: { source: 'direct', device: deviceOf(req.headers['user-agent']) } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.status(201).json({ success: true, message: 'Thank you! I will contact you soon.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not save your details.' });
  }
};

// admin
exports.list = async (req, res) => {
  const data = await Visit.find().sort({ lastVisitAt: -1 }).limit(2000);
  res.json({ success: true, count: data.length, data });
};

exports.update = async (req, res) => {
  const doc = await Visit.findByIdAndUpdate(req.params.id, { contacted: !!req.body.contacted }, { new: true });
  if (!doc) return res.status(404).json({ success: false, message: 'Visitor not found.' });
  res.json({ success: true, data: doc });
};

exports.remove = async (req, res) => {
  await Visit.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Visitor deleted.' });
};
