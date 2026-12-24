# Sobia Hamza Couture (concept demo)

A static site with no build step. Open `index.html` in a browser.

```
index.html                 page markup
assets/css/styles.css      all styles
assets/js/data.js          content: coats, opening stage, handwork, wedding days, WhatsApp number
assets/js/main.js          behaviour (touch gestures are marked "touch")
assets/images/coats/<coat>/
  front, close-up, back    every coat
  stage, stage-lit, swatch coats on the opening stage (HERO)
  day                      coats in the wedding-day section (DAYS)
  cuff                     paisley-collar only, for the magnifier
assets/images/studio/      turban photo, velvet drape background
```

To add a coat, create its folder with the three photos and add an entry to `COATS` in `data.js` using the folder name as `k`.

Before going live, set `PHONE` in `data.js` and remove the `noindex` tag and demo notes in `index.html`.
