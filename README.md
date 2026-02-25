# 🛢️ PetroCareers — Oil & Gas Job Hub

AI-powered oil & gas job search with CV matching. Deploy free on Vercel in 5 minutes.

---

## 🚀 Deploy to Vercel (Step-by-Step)

### Step 1 — Get a free Anthropic API Key
1. Go to https://console.anthropic.com and sign up (free)
2. Click **API Keys** → **Create Key**
3. Copy the key (starts with `sk-ant-...`) — save it somewhere safe

### Step 2 — Upload to GitHub
1. Go to https://github.com and sign in (or sign up free)
2. Click **New repository** → name it `petrocareers` → click **Create**
3. On your computer, open a terminal in this folder and run:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/petrocareers.git
   git push -u origin main
   ```

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com and sign in with GitHub
2. Click **Add New Project** → select your `petrocareers` repo → click **Import**
3. Before clicking Deploy, click **Environment Variables** and add:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** `sk-ant-...` (your key from Step 1)
4. Click **Deploy** — wait ~60 seconds
5. Vercel gives you a URL like `petrocareers.vercel.app` ✅

### Step 4 — Share it!
Share your Vercel URL with your network. Anyone can visit it and search for jobs.

---

## 💰 Cost
- Vercel hosting: **FREE** (Hobby plan)
- Anthropic API: **Pay as you go** — each search costs roughly $0.01–0.03
- You can set a monthly spend limit at https://console.anthropic.com/settings/limits

---

## 🔧 Local Development (optional)
```bash
npm install
npm run dev
```
Open http://localhost:3000

You'll need a `.env.local` file:
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

---

## 📁 File Structure
```
petrocareers/
├── app/
│   ├── layout.js          # Root HTML layout
│   ├── page.js            # Entry point
│   ├── PetroCareers.js    # Main app UI
│   └── api/
│       ├── search/
│       │   └── route.js   # Job search API (server-side)
│       └── extract-cv/
│           └── route.js   # CV extraction API (server-side)
├── package.json
├── next.config.js
└── README.md
```
