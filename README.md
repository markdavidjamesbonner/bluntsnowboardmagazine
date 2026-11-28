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

## Masthead / corner

- Hero stays short: title + tagline only.
- **Before Dec 1:** flip-digit countdown (days → centiseconds) bottom-right, with an info icon naming the burner days (`BURNER_DAYS`).
- **During / after:** countdown is replaced by `Today: …` plus the same info icon — tip isn’t fixed on screen.

## Deploy notes

Site ships without the 1GB+ PDFs. Flipbook page rasters live on Cloudflare Pages (`npm run deploy:flipbook`). See `handoff_hosting_and_deployment.md` for hosting detail.
