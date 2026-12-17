# A Day to Remember — Game Archive (React)

The game's website, rebuilt in React with Framer Motion animations. Content, copy and design are unchanged from the original single-file `index.html`.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Deploy to GitHub Pages

`vite.config.js` uses `base: './'`, so `dist/` works on `user.github.io/repo/` as-is. Either publish the contents of `dist/` (e.g. with the `gh-pages` branch), or add a GitHub Actions workflow that runs `npm ci && npm run build` and deploys `dist`.

## Structure

- `src/data/gameData.js` — characters, locations, tutorial, mechanics, FAQ (edit text here)
- `src/data/copy.json` — synopsis, about, story and spoiler text
- `src/assets/` — images and music (previously embedded as base64 in the HTML)
- `src/components/` — one file per section; `motion.jsx` holds the shared animation helpers
- `src/styles.css` — the original design · `src/animations.css` — overrides for the animated version

## What's animated

Loading screen · scroll progress bar · nav underline that glides between sections · hero parallax with letter-by-letter title · section titles and content revealing on scroll · journal card · spoiler/FAQ/bio expanders (smooth height) · character carousel (cross-fades, swipe/drag, autoplay progress bar) · location backdrop cross-fade and sliding tab pill · tutorial progress rail · mechanics card hover · music equalizer.

All motion respects the visitor's "reduce motion" setting (`MotionConfig reducedMotion="user"`).
