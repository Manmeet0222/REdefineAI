# REdefineAI

A futuristic AI-powered storytelling web application that transforms your professional experiences, internships, and achievements into compelling personalized stories.

> 100% offline. No API keys. No database server. No backend. Everything runs in the browser using LocalStorage.

## Setup (2 commands)

```bash
npm install
npm start
```

Then open http://localhost:3000

## Demo Login

A demo account is auto-seeded on first load:

- **Email:** `demo@redefineAI.com`
- **Password:** `demo1234`

Or click **"Continue with Google"** on the login page — it logs you in as the demo user instantly.

## Tech Stack

- React 18 (Create React App, JavaScript)
- React Router v6
- Framer Motion (animations)
- Tailwind CSS via CDN (zero build config)
- LocalStorage (persistence)

## Features

- Mock authentication (Signup / Login / Forgot Password / Mock Google)
- Protected routes
- Landing page with hero + features
- Dashboard with stats and recent activity
- Story Generator (Structured + Quick modes, 7 tones, 3 lengths)
- Template-based AI engine (no API calls)
- Mock AI helpers: keywords, hashtags, headlines, scoring, summary, timeline
- Story Library (search, filter, favorite, edit, delete)
- Templates section (LinkedIn, Internship, Community, Certification, Achievement)
- Recent Activity timeline
- Settings (profile, theme, default tone, clear data)
- Analytics (stories, words, by-tone chart)
- TXT export
- Glassmorphism UI, smooth animations, toasts, responsive

## Viva Talking Points

- LocalStorage acts as the database (key: `redefineAI:*`)
- Template engine lives in `src/lib/templates.js` and `src/lib/generator.js`
- Auth state is managed via React Context (`src/context/AuthContext.js`)
- All "AI" helpers are deterministic JS functions — easy to explain

## Project Structure

```
src/
  context/     Auth + Toast providers
  lib/         storage, generator, templates, export
  components/  Sidebar, Topbar, GlassCard, etc.
  pages/       Landing, Login, Dashboard, Generate, Saved, ...
```
