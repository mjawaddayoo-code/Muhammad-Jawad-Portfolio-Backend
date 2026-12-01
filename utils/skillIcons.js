// Decides which logo(s) a skill gets. Used ONLY by seed.js (once); the logos themselves are stored in MongoDB.
// order matters: a skill that names several technologies gets several logos (max 3)
const RULES = [
  [/react/i, 'react'], [/javascript|es6/i, 'js'], [/html/i, 'html'], [/(^|[^s])css/i, 'css'], [/scss|sass/i, 'sass'],
  [/tailwind/i, 'tailwind'], [/three/i, 'three'], [/redux/i, 'redux'], [/vite/i, 'vite'], [/node/i, 'node'],
  [/express/i, 'express'], [/jwt/i, 'jwt'], [/mongoose/i, 'mongoose'], [/mongo/i, 'mongodb'], [/python/i, 'python'],
  [/\bgit\b/i, 'git'], [/github/i, 'github'], [/postman/i, 'postman'], [/wordpress/i, 'wordpress'], [/figma/i, 'figma'],
  [/\brest|\bapi/i, 'api'], [/aggregat|index|crud|database|nosql|sql/i, 'database'], [/responsive|mobile/i, 'devices']
];
const GENERIC = ['api', 'database', 'devices'];

module.exports = function iconKeysFor(skill) {
  const text = String(skill.name || '');
  const keys = [];
  RULES.forEach(([re, key]) => { if (!GENERIC.includes(key) && re.test(text) && !keys.includes(key)) keys.push(key); });
  if (!keys.length) RULES.forEach(([re, key]) => { if (GENERIC.includes(key) && re.test(text) && !keys.includes(key)) keys.push(key); });
  if (!keys.length) keys.push(skill.category || 'frontend');
  return keys.slice(0, 3);
};
