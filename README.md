# Portfolio Backend (Node + Express + MongoDB)

## Local
1. `npm install`
2. Copy `.env.example` to `.env` and fill it (set `CLIENT_URL=http://localhost:5173`)
3. `npm run seed` (first time only) then `npm run dev`

## Vercel
1. Push this folder as its own GitHub repo, import it in Vercel (Framework: Other).
2. Add the Environment Variables from `.env.example`
   (MONGO_URI, JWT_SECRET, ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_EMAIL, NODE_ENV, CLIENT_URL).
3. Deploy, then open `https://YOUR-BACKEND.vercel.app/api/health` -> `{"success":true,"status":"ok"}`.

MongoDB Atlas: Network Access must allow `0.0.0.0/0`.
Uploaded images are stored in MongoDB (served from `/api/files/:id`).

Default profile photo and logo live in `assets/` (served at `/api/assets/...`); change them from Admin -> Site Settings.
