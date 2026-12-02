## Site Structure & Deployment

Static portfolio and lab hub for **PeachyPat Labs** (`https://peachypat.github.io/`), built with plain HTML, CSS, and vanilla JavaScript with relative asset paths so it deploys cleanly from the repository root (`main` branch, `/ (root)`).

* `index.html` — Main portfolio landing page with category filtering, skills breakdown, experience/resume section, and palette/theme controls
* `404.html` — Custom fallback page styled with the shared theme, palette switcher, and navigation links
* `css/styles.css` — Theme variables (`dark` / `light`), color palettes (`ember`, `amber`, `forest`, `retro`), competency bar tiers, and responsive layout
* `js/theme-init.js` & `js/main.js` — Early theme/palette initialization and interactive UI behavior
* `assets/` — Favicon, resume PDF, and SVG assets (`.nojekyll` included at root for static GitHub Pages serving)

 
