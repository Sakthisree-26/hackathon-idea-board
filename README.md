# Hackathon Idea Board — Live Deploy Demo

A 3-layer app for demoing a live deploy: **React frontend (Vercel)** → **Express backend (Render)** → **Postgres database (Supabase)**.

## File structure

```
hackathon-idea-board/
├── backend/
│   ├── index.js          # Express server: GET /ideas, POST /ideas
│   ├── package.json
│   ├── schema.sql        # run once in Supabase to create the table
│   ├── .env.example
│   └── .gitignore
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx       # form + live list, calls the backend via VITE_API_URL
│   │   └── App.css
│   ├── .env.example
│   └── .gitignore
└── README.md
```

---

## Step 0 — Test locally first (do this before the session, not live)

```bash
# Backend
cd backend
npm install
cp .env.example .env      # fill in DATABASE_URL after Step 1 below
npm start                 # runs on http://localhost:4000

# Frontend (separate terminal)
cd frontend
npm install
cp .env.example .env      # VITE_API_URL=http://localhost:4000
npm run dev                # runs on http://localhost:5173
```

Confirm the form submits and the list updates before you touch any deploy platform.

---

## THE LIVE DEMO — full run, start to finish

### Step 1 — Database (Supabase) — ~2 min

1. Go to supabase.com → New project → pick a name/password/region → wait ~1 min for it to spin up.
2. Open **SQL Editor** → paste the contents of `backend/schema.sql` → Run.
3. Go to **Project Settings → Database → Connection string** → copy the **URI** (this is your `DATABASE_URL`). Replace `[YOUR-PASSWORD]` in it with your actual DB password.

### Step 2 — Push code to GitHub — ~1 min

```bash
git init
git add .
git commit -m "init: idea board app"
gh repo create hackathon-idea-board --public --source=. --push
# or create the repo on github.com manually, then:
# git remote add origin https://github.com/<you>/hackathon-idea-board.git
# git push -u origin main
```

### Step 3 — Backend (Render) — ~3 min

1. render.com → New → Web Service → connect your GitHub repo.
2. **Root Directory:** `backend`
3. **Build Command:** `npm install`
4. **Start Command:** `npm start`
5. Under **Environment**, add `DATABASE_URL` = the Supabase connection string from Step 1.
6. Deploy. Render gives you a live URL like `https://idea-board-backend.onrender.com`.
7. Sanity check: open that URL in a browser — you should see "Idea Board API is running." Then open `/ideas` — should return `[]`.

### Step 4 — Frontend (Vercel) — ~2 min

1. vercel.com → Add New Project → import the same GitHub repo.
2. **Root Directory:** `frontend`
3. Framework preset: Vite (auto-detected).
4. Add environment variable `VITE_API_URL` = your Render URL from Step 3 (no trailing slash).
5. Deploy. Vercel gives you a live URL like `https://hackathon-idea-board.vercel.app`.

### Step 5 — Show it live

- Open the Vercel URL on your phone and a laptop side by side.
- Submit an idea on one device, refresh the other — it's the same database, live on the internet.
- Optional flourish: change one word in `App.jsx` (e.g. the header text), `git push`, and show Vercel auto-rebuilding in ~30 seconds — ties directly into the CI/CD slide.

---

## To delete everything and redo it live again

Run through this teardown right before your talk (or between rehearsals) so the demo is fresh each time:

1. **Vercel:** Project → Settings → scroll to bottom → **Delete Project**.
2. **Render:** Service → Settings → scroll to bottom → **Delete Web Service**.
3. **Supabase:** Project Settings → General → scroll to bottom → **Delete Project** (or just run `drop table ideas;` in the SQL editor and re-run `schema.sql` if you want to keep the same project and only reset data).
4. Keep the GitHub repo as-is — you don't need to delete that, since Steps 3–4 above just reconnect to it in seconds.

Rehearse the redeploy once beforehand so you know the exact click-path and roughly how long each step takes (Supabase ~2 min, Render ~3 min, Vercel ~2 min — about 7–8 minutes total, or faster once you're not narrating).
