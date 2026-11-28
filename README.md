# the blunt snowboard magazine advent calendar

Single-page advent calendar for the complete Blunt collection. Vue + Vite + Three.js. Unlocks on America/Toronto midnights through December.

## Run

```bash
npm install
npm run covers    # first time / when PDFs change
npm run dev
npm test
```

Dev date override: `?date=2026-12-14`

## Masthead

- **Before Dec 1:** flip-digit countdown (days → centiseconds) to Toronto midnight Dec 1, bottom-right.
- **During / after:** `Opened December 1st` (or `Opens Today!` on Dec 1) plus `Today: …`. Burner-day asides fill the three non-issue days.

## Deploy notes

Site ships without the 1GB+ PDFs. Flipbook page rasters live on Cloudflare Pages (`npm run deploy:flipbook`). See `handoff_hosting_and_deployment.md` for hosting detail.
