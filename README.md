# Gayathri P · Portfolio

A slide-style portfolio site. Plain HTML, CSS and JavaScript, no build step.

**Navigate:** scroll, arrow keys, swipe, the arrows under the screen, or click a project on the Portfolio Map.

## Run locally
Open `index.html` in a browser. (Or `python -m http.server` and visit `localhost:8000`.)

## Publish on GitHub Pages
1. Create a new repository, e.g. `portfolio`, and upload these files (`index.html`, `style.css`, `script.js`, `README.md`).
2. Repository **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After a minute the site is live at `https://gayathri-0315.github.io/portfolio/`.

(Name the repo `gayathri-0315.github.io` to serve it at `https://gayathri-0315.github.io/`.)

## Personalise (top of `script.js`)
- `REPOS`: paste each project's repository URL. Until you do, the GitHub buttons open your profile.
- `assets/Gayathri_P_Resume.pdf`: the résumé behind the "Download résumé" buttons. Replace the file (keep the name) to update it.
- `PORTRAIT`: add a cut-out PNG (e.g. `assets/portrait.png`) and set the path to replace the "G" monogram.

Fonts (Anton, Barlow Condensed, Mrs Saint Delafield) load from Google Fonts, so the page needs internet on first view.
