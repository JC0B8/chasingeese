# Online Treasure Hunt (QR Unlock)

Static website where scanning real-world QR codes opens clue pages and tracks progress in the browser (no accounts, reusable QRs).

## How to use

1. **Host the site** (any static host works).
   - GitHub Pages, Netlify, Cloudflare Pages, etc.
2. **Print QR codes** that point to:
   - `index.html?code=stone-9f3a2k`
   - `index.html?code=clock-4m1q8b`
   - `index.html?code=river-x7p0zz`
3. Place them at your locations. When users scan, their device stores progress in `localStorage`.

## Customize

- Edit `app.js` → `UNLOCKS` to change code strings, clue titles, and target pages (`url`).
- Edit `clue1.html` / `clue2.html` / `clue3.html` for clue page content.
- Edit `styles.css` for the single-page look.

## Notes

- Progress is stored **per device/browser**. Clearing browser data or switching devices resets progress.
- QR links can be shared; this is the trade-off for a simplest-possible, no-backend stack.

