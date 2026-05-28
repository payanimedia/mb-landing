# MarkBase.ai — Marketing Website

Modern marketing SaaS landing page for MarkBase.ai. Built with React + Tailwind CSS + Framer Motion.

## Stack

- **React 18** + **Vite 4**
- **Tailwind CSS 3**
- **Framer Motion** — scroll-triggered animations, typewriter hero demo
- **Inter** font via Google Fonts

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
```

Output goes to `dist/`.

## Deploy to Vercel

### Option 1 — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow prompts. The included `vercel.json` handles SPA routing.

### Option 2 — Vercel Dashboard

1. Push this repo to GitHub/GitLab/Bitbucket
2. Go to https://vercel.com/new and import the repo
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click **Deploy**

`vercel.json` is already configured for SPA rewrites and asset caching.

## Project Structure

```
src/
  components/
    Nav.jsx          — Sticky nav with scroll-blur effect
    Logo.jsx         — MarkBase cube logo + wordmark
    Hero.jsx         — Word-by-word headline animation
    ChatDemo.jsx     — Animated typewriter chat mockup
    Logos.jsx        — Platform badge row + stats
    Pillars.jsx      — Two feature cards with mini demos
    HowItWorks.jsx   — 3-step horizontal flow
    Comparison.jsx   — MarkBase vs ChatGPT side-by-side
    Pricing.jsx      — 3-tier pricing cards
    FinalCTA.jsx     — Full-width conversion section
    Footer.jsx       — Logo, links, copyright
  App.jsx            — Root layout
  index.css          — Tailwind base + custom utilities
```

## Brand Tokens

| Token | Value |
|-------|-------|
| Primary purple | `#2D2A8C` |
| Accent orange | `#E8500A` |
| Surface | `#F7F7FC` |
| Purple tint | `#F0EDFC` |
