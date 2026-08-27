# 🐴 Horse Girl Collection

A kid-friendly collection/gacha web game inspired by Umamusume: Pretty Derby.
Personal fan project — original character names, placeholder art, no official
copyrighted content, no ads, no real money, no accounts.

## How to play

1. **🏁 Race** — tap when the runner crosses the golden zone (3 rounds). You
   always win 10–50 Carrots, with a bonus for perfect taps.
2. **🎁 Pull** — spend 100 Carrots for a random character. Duplicates raise
   that character's Star Level (max 5) and refund 20 Carrots.
3. **📖 Album** — see everyone you've collected, read bios and real horse
   fun facts, and pick a Favorite Team of up to 3.
4. **🎉 Daily Bonus** — log in daily for Carrots; a 7-day streak earns a
   guaranteed Rare-or-better pull.

Progress saves automatically in the browser (localStorage). No internet
needed after the page loads.

## Running it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # serve the production build
```

The build is a static site — host `dist/` anywhere (GitHub Pages, Netlify,
a USB stick + browser, etc.).

## Swapping in your own art

Drop image files into `public/art/` using the exact filenames listed in
`src/data/characters.js` (e.g. `public/art/stellaria.png`). The app shows
your image automatically; if a file is missing it falls back to the colored
placeholder card. No code changes needed. Square images look best.

## Customizing characters

Edit `src/data/characters.js` — names, bios, horse facts, rarities, and the
roster itself are all plain data. Rarity odds and pull costs live in
`src/game/gacha.js`; daily rewards in `src/game/daily.js`.
