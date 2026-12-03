# the blunt snowboard magazine advent calendar

Single-page advent calendar for the complete Blunt collection. Vue + Vite + Three.js. Unlocks on America/Toronto midnights through December.

Live: [wetsandwich.com/blunt/](https://wetsandwich.com/blunt/)

## Run

```bash
npm install
npm run covers    # first time / when PDFs change
npm run dev
npm test
```

Dev date override: `?date=2026-12-14`  
Console preview: `blunt.unlock('…', 'YYYY-MM-DD')` (passphrase required)

## Schedule

- 22 issues over Dec 1–25. Burner days **`BURNER_DAYS = [1, 3, 18]`** unlock nothing; issues fill the other days in volume order (Volume 1 on Dec 2, Volume 2 on Dec 4, … last volume on Christmas).
- Unlock is by calendar day (`entry.day <= today`), so **volume number ≠ December date**.

## Masthead / corners

- Hero stays short: title + tagline only.
- **Before Dec 1:** flip-digit countdown bottom-right, plus an info icon. Tip copy lives in `ISSUES_SHORTFALL_TIP` (`masthead.js`) — it explains the 25/22 shortfall without listing burner dates on screen.
- **During / after:** countdown is replaced by `Today: …` with the same info icon.
- Bottom-left: small “made with love by mark” credit (head opens the party video).

## Deploy notes

Site ships without the 1GB+ PDFs. Flipbook page rasters live on Cloudflare Pages (`npm run deploy:flipbook`). App build mirrors into wet sandwich via `npm run publish:site`, then commit/push `wetsandwich_2026` for Netlify. See `handoff_hosting_and_deployment.md` for hosting detail.
