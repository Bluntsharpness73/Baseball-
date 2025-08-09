Bat Kings — PWA Bundle
======================

Files:
- index.html — the game (your current Android-friendly version)
- manifest.json — PWA manifest (app name, icons, theme color)
- sw.js — service worker for offline support
- icon-192.png, icon-512.png — app icons

How to host (three easy options):
1) Netlify
   - Drag and drop this entire folder into https://app.netlify.com/drop
   - Netlify gives you an HTTPS URL. Open it on Android Chrome.
   - Tap ⋮ → Add to Home screen. You’ll get an app icon; it works offline.

2) GitHub Pages
   - Create a repo, add these files at the root, commit & push.
   - In repo settings → Pages → Source: “Deploy from a branch” (main / root).
   - Open the Pages URL on Android Chrome → Add to Home screen.

3) Vercel
   - Install Vercel CLI or use the web UI, drop the folder.
   - Open the URL on Android Chrome → Add to Home screen.

Notes:
- After the first visit, the app will cache assets and work offline.
- If you update files, Chrome might keep the old cache for a bit; a hard refresh or closing and reopening helps.