# Deploying VYORA

1. **Git:** put this folder on GitHub (`.gitignore` keeps `.env` and `node_modules` out; never commit keys).
2. **Database:** create a free MongoDB Atlas cluster, add a database user, allow network access (0.0.0.0/0 for a first test), copy the connection string.
3. **Backend (Render):** New > Blueprint > pick the repo (uses `render.yaml`). Fill in the env vars it asks for:
   MONGODB_URI, CLOUDINARY_*, RAZORPAY_* (use TEST keys first), ANTHROPIC_API_KEY (optional). Leave CLIENT_URL empty for now.
   When live, check `https://<your-api>.onrender.com/api/health` returns `{"ok":true}`. (Free plans sleep, so the first request can take ~1 minute.)
4. **Frontend (Vercel):** Import the same repo. Add env var `VITE_API_URL` = `https://<your-api>.onrender.com/api`. Deploy.
5. **Connect them:** back in Render set `CLIENT_URL` to your exact Vercel URL (e.g. `https://vyora.vercel.app`, no trailing slash) and redeploy.
6. **Admin:** register on the live site, then run `node scripts/makeAdmin.js you@example.com` locally with `MONGODB_URI` pointing at Atlas.
7. **Before real money:** switch Razorpay to live keys only after a full test-mode purchase works, and tighten the Atlas network allow-list.
