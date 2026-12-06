# Deployment & Hosting Guide — InterviewAce AI

InterviewAce AI consists of two services:
1. **Frontend (SPA):** React + Vite + TypeScript + Tailwind CSS (Static build served via CDN)
2. **Backend (API + Database):** FastAPI + SQLAlchemy + Alembic + PostgreSQL + Groq AI

---

## Architecture Summary

| Layer | Recommended Free/Starter Host | Alternatives |
|---|---|---|
| **Frontend Web App** | **Vercel** | Cloudflare Pages, Netlify |
| **Backend API** | **Render** (Docker Blueprint) | Railway, Fly.io, Koyeb |
| **PostgreSQL Database** | **Neon** (Serverless Postgres) or **Render Postgres** | Supabase, Railway Postgres |

---

## Step 1: Prepare & Push to GitHub

1. Create a new repository on [GitHub](https://github.com/new) (e.g., `interviewace-ai`).
2. Make sure `.env` files are **never committed** (already protected by [`.gitignore`](file:///d:/interviewace-phase2-ab/interviewace/.gitignore)).
3. Push the `interviewace` project folder to GitHub:
   ```bash
   cd interviewace
   git add .
   git commit -m "Production-ready mobile-first InterviewAce AI"
   git branch -M main
   git remote add origin https://github.com/<your-username>/interviewace-ai.git
   git push -u origin main
   ```

---

## Step 2: Deploy Backend API + PostgreSQL

### Option A: One-Click Blueprint on Render (Recommended)

This repository includes [`render.yaml`](file:///d:/interviewace-phase2-ab/interviewace/render.yaml) and [`backend/Dockerfile`](file:///d:/interviewace-phase2-ab/interviewace/backend/Dockerfile) pre-configured for automated migrations and question seeding.

1. Sign in to [Render.com](https://render.com/) and click **New +** -> **Blueprint**.
2. Connect your GitHub repository (`interviewace-ai`).
3. Render automatically reads `render.yaml` and provisions:
   - `interviewace-db` (Managed PostgreSQL database)
   - `interviewace-backend` (Dockerized FastAPI web service)
4. When prompted for secret environment variables, fill in:
   - `GROQ_API_KEY`: Your Groq API key (`gsk_...` from [console.groq.com](https://console.groq.com/keys))
   - `CORS_ORIGINS`: Temporary placeholder (`http://localhost:5173`) — you will update this with your Vercel URL in Step 4.
5. Click **Apply**.
   - On startup, [`backend/entrypoint.sh`](file:///d:/interviewace-phase2-ab/interviewace/backend/entrypoint.sh) automatically runs `alembic upgrade head`, creates the admin user, and seeds all **500+ Library Questions, 150 Aptitude Questions, 150 DSA Questions, and 300 Technical MCQs** via `seed_production.py`.
6. Copy your live backend URL once healthy (e.g., `https://interviewace-backend.onrender.com`).
   - Test health endpoint: `https://<your-backend>.onrender.com/api/v1/health` -> `{"status":"ok"}`.

### Option B: Railway (Zero Cold-Starts)

1. Sign in to [Railway.app](https://railway.app/) -> **New Project** -> **Provision PostgreSQL**.
2. Click **+ New** -> **GitHub Repo** -> select your repo.
3. In service **Settings**:
   - Set **Root Directory** to `backend` (Railway auto-detects `Dockerfile`).
   - Under **Networking**, click **Generate Domain**.
4. In service **Variables**, add:
   - `ENVIRONMENT` = `production`
   - `DATABASE_URL` = `${{Postgres.DATABASE_URL}}` *(auto-normalized to `postgresql+psycopg://`)*
   - `JWT_SECRET_KEY` = *(any random 32+ character secret string)*
   - `GROQ_API_KEY` = `gsk_...`
   - `CORS_ORIGINS` = `https://<your-frontend-domain>.vercel.app`
   - `SEED_QUESTIONS` = `true`
   - `BOOTSTRAP_ADMIN_EMAIL` = `admin@interviewace.ai`
   - `BOOTSTRAP_ADMIN_PASSWORD` = *(strong admin password)*

---

## Step 3: Deploy Frontend to Vercel

1. Sign in to [Vercel.com](https://vercel.com/) -> **Add New...** -> **Project**.
2. Import your GitHub repository.
3. Configure build settings:
   - **Root Directory:** Set to `frontend` (click **Edit** next to Root Directory and pick `frontend`).
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Expand **Environment Variables** and add:
   - **Key:** `VITE_API_URL`
   - **Value:** `https://<your-backend-domain>/api/v1` *(example: `https://interviewace-backend.onrender.com/api/v1` — no trailing slash)*
5. Click **Deploy**.
   - [`frontend/vercel.json`](file:///d:/interviewace-phase2-ab/interviewace/frontend/vercel.json) (and `public/_redirects` if using Cloudflare Pages / Netlify) ensures direct visits or refreshes on `/dsa-path`, `/technical-mcq`, `/dashboard`, or `/interview/new` never return a 404.

---

## Step 4: Connect CORS & Verify Mobile + Desktop

1. Copy your deployed Vercel domain (e.g., `https://interviewace-ai.vercel.app`).
2. Go back to your Backend dashboard (Render or Railway) -> **Environment Variables**:
   - Update `CORS_ORIGINS` to your exact Vercel URL:
     ```text
     https://interviewace-ai.vercel.app
     ```
     *(If you also attach a custom domain later, separate multiple origins with commas: `https://interviewace-ai.vercel.app,https://www.yourdomain.com`)*
3. Save changes (Render/Railway will restart the API container in ~15 seconds).
4. **Verification Checklist:**
   - Open your Vercel URL on both desktop and mobile browsers.
   - Verify `/dsa-path` (150 DSA Sheet) and `/technical-mcq` (300 MCQs) load instantaneously via code-split chunks.
   - Register a new account, upload a sample resume PDF on `/resume-prep`, and run a live voice/text mock session on `/interview/new` (Web Speech microphone works automatically because Vercel serves over HTTPS).

---

## Keeping Free-Tier Backends Warm (Optional Tip)

Render's free tier spins down after 15 minutes of inactivity (causing a ~30s cold start on the first request). To keep your API responsive 24/7 for free:
- Create a free monitor on [UptimeRobot](https://uptimerobot.com/) or [cron-job.org](https://cron-job.org/) pinging `https://<your-backend>.onrender.com/api/v1/health` every **10 minutes**.
