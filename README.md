# Portfolio Backend (Node + Express + MongoDB)

Structure: `config/db.js` (MongoDB) · `app.js` (express app) · `server.js` (local) · `api/index.js` (Vercel) ·
`routes/` `controllers/` `models/` `middleware/` `utils/` · `seed.js` + `seedData.json` + `uiTexts.json` + `seedAssets/` (photo, logo, skill logos: read once by the seed)

## Local
1. `npm install`
2. Copy `.env.example` to `.env` and fill it (set `CLIENT_URL=http://localhost:5173`)
3. `npm run seed` (first time only), then `npm run dev`

## Vercel
1. Push this folder as its own GitHub repo and import it in Vercel (Framework Preset: **Other**).
2. Environment Variables: `MONGO_URI`, `JWT_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_EMAIL`, `NODE_ENV=production`, `CLIENT_URL` (your frontend link, no trailing slash).
3. MongoDB Atlas -> Network Access -> allow `0.0.0.0/0`.
4. Run `npm run seed` once on your computer with the Atlas `MONGO_URI` in `.env`.
5. Deploy, then open `/api/health`: `{"success":true,"status":"ok","db":true}` means everything is fine.
   If `db` is false, the `reason` and `hint` fields tell you what to fix.


All website texts (menu, buttons, headings, form labels) are saved in MongoDB too (`Settings.ui`, defaults in `uiTexts.json`).
Edit them from Admin -> Website Texts. Running `npm run seed` again (without `--reset`) only adds what is missing.
