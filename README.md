# Apology Website

A handcrafted, four-page interactive apology website in pastel yellow, lavender, cream, soft pink, and romantic red.

## Quick Start

```bash
npm install
npm run dev
```

Then open the local URL printed in the terminal (default `http://localhost:5173`) in a desktop browser.

## Easy Customization

Everything is centralized so you can update photos, passcode, and text in seconds:

1. **Replace the 3 placeholder photographs** in `public/assets/photos/`:
   - `page2-frame.jpg` — Page 2 picture-frame photo
   - `page3-top.jpg` — Page 3 top cover photo (brushed away by cursor)
   - `page3-bottom.svg` — Page 3 hidden bottom photo (uncovered by cursor; you can drop a `.jpg`/`.png` here and update `CONFIG.images.revealBottomPhoto` in `src/config.js`)

2. **Edit text, passcode, or message** in `src/config.js`:
   - `CONFIG.passcode` — 4-digit passcode string (default `'0311'`, preserving leading zeros)
   - `CONFIG.images` — image paths and alt text (if you use `.png` or `.webp` filenames)
   - `CONFIG.outroPage.message` — your personal final apology message on Page 4
   - `CONFIG.revealPage.revealThreshold` — fraction of the bottom photo to uncover before the apology buttons fade in (default `0.35`, i.e. 35%)

## Production Build

```bash
npm run build
```

This generates a static bundle in `dist/` ready to host on Netlify, Vercel, or GitHub Pages.
