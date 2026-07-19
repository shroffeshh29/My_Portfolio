# Personal Portfolio Template

A modern, fully responsive portfolio website built with **React**, **Vite**, and **Tailwind CSS**. Features dark mode, scroll animations, and a clean developer-first aesthetic. Fork this repo and make it your own.

## Live Demo

[https://YOUR_VERCEL_URL.vercel.app](https://YOUR_VERCEL_URL.vercel.app)

## Tech Stack

- **React 18** — UI library
- **Vite** — Build tool & dev server
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Scroll & page animations
- **React Icons** — Icon library

## Features

- Fully responsive layout (mobile → desktop)
- Dark mode toggle with system preference detection
- Scroll-triggered fade/slide animations
- Single `.env` file + `src/data.js` for all content — easy updates
- Contact form (mailto-based, no backend)
- SPA routing ready for Vercel deployment

## Project Structure

```
.
├── public/
│   └── favicon.svg
│   └── certificates/       ← Add your certification PDFs here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data.js          ← Pulls from .env variables
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env                 ← Your personal config (gitignored)
├── .env.example         ← Template to copy from
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── README.md
```

## Environment Setup

All personal links and configuration are kept in a `.env` file (not committed to Git).

### 1. Copy the example file

```bash
cp .env.example .env
```

### 2. Edit `.env` with your real details

```env
VITE_NAME=Your Name
VITE_TITLE=Your Job Title
VITE_TAGLINE=A short tagline about what you do
VITE_LOCATION=Your City, Country
VITE_EMAIL=your@email.com
VITE_PHONE=+1-234-567-8900
VITE_GITHUB_URL=https://github.com/YOUR_GITHUB_USERNAME
VITE_LINKEDIN_URL=https://linkedin.com/in/YOUR_LINKEDIN_URL
```

> **Important:** Vite only exposes env vars prefixed with `VITE_` to the client-side code. Never put passwords or API secrets in `VITE_` variables — they become part of the public JS bundle.

### 3. (Optional) Add your Vercel API token

If you want to deploy via CLI or CI/CD:

```env
VERCEL_API_TOKEN=vcu_xxxxxxxxxxxx
```

This stays server-side and is NOT bundled into the app.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder.

## Deploy to Vercel

### Option A: Vercel CLI (fastest)

Make sure `VERCEL_API_TOKEN` is set in your `.env` or system environment, then:

```bash
# Install Vercel CLI if you haven't already
npm i -g vercel

# Link and deploy
vercel --prod --token $VERCEL_API_TOKEN
```

Or use the deploy script (if you add one):
```bash
npx vercel --prod --token $(grep VERCEL_API_TOKEN .env | cut -d '=' -f2)
```

### Option B: GitHub → Vercel (recommended for CI/CD)

1. **Push this repo to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com) and log in (Sign in with GitHub is easiest).
   - Click **"Add New Project"**.
   - Select your GitHub repo from the list.
   - Vercel auto-detects Vite. Framework preset should be **Vite**.
   - Add your `VITE_*` environment variables in the Vercel dashboard (Project Settings → Environment Variables).
   - Click **Deploy**.

3. **Done!** Vercel will give you a `.vercel.app` URL. Every future `git push` will auto-deploy.

### Custom Domain (optional)

In your Vercel project dashboard → **Settings** → **Domains** → Add your domain.

## Customizing Content

### Personal Info
All personal data is sourced from `.env` variables, which are read in `src/data.js`. Update `.env` and reload the dev server.

| Variable | Purpose |
|----------|---------|
| `VITE_NAME` | Your full name |
| `VITE_TITLE` | Job title shown under name |
| `VITE_TAGLINE` | Hero section subtitle |
| `VITE_LOCATION` | City, Country |
| `VITE_GITHUB_URL` | GitHub profile link |
| `VITE_LINKEDIN_URL` | LinkedIn profile link |
| `VITE_EMAIL` | Contact email |
| `VITE_PHONE` | Contact phone number |

### Projects, Experience, Skills, Certifications
These live in `src/data.js` as plain JavaScript arrays/objects. Edit the arrays directly — no JSX changes needed.

### Adding Certifications
Place your certification PDFs in `public/certificates/` and reference them in `src/data.js`.

## Security Notes

- `.env` is listed in `.gitignore` and will never be committed.
- Only use `VITE_` prefix for data that is safe to expose publicly (links, names, titles).
- Keep `VERCEL_API_TOKEN` and any other secrets **without** the `VITE_` prefix so they stay server-side.

## License

MIT — feel free to fork and use as a template.
