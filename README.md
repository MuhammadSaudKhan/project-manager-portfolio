# Muhammad Saud Khan — Android App Portfolio

A static, single-page portfolio listing the 17 Android apps managed across
5 publishing studios (DictionaryAndTranslator, Appaver Studio, Season Apps,
RoyalCode, MAH Studio). No build step — plain HTML/CSS/JS.

## Deploy to Vercel

**Option A — Vercel dashboard (no terminal needed)**
1. Go to https://vercel.com/new
2. Choose "Deploy without Git" / drag-and-drop, and drop this whole folder
   (or zip it and upload).
3. Vercel auto-detects it as a static site — click **Deploy**. Done in ~30s.

**Option B — Vercel CLI**
```bash
npm i -g vercel
cd portfolio
vercel        # first deploy, follow prompts
vercel --prod # promote to production URL
```

**Option C — GitHub**
1. Push this folder to a new GitHub repo.
2. In Vercel, "Add New Project" → import the repo → Deploy.
   No framework preset or build command needed (leave both blank/"Other").

## Editing your app list

All content lives in `data.js`:
- `STUDIOS` — the 5 publisher accounts.
- `APPS` — one object per app (name, store link, category, icon key, blurb).
- Apps marked `verified: true` pull their real Play Store icon (`art`),
  rating, and install count. Set `verified: true` and add `art`, `rating`,
  `reviews`, `installs` once you've confirmed the data for the remaining
  apps — the site will automatically swap the icon tile from the line-icon
  to the real store icon.

Category icons are defined once in `icons.js` and reused across every card,
so the whole grid stays visually consistent even as you add more apps.
