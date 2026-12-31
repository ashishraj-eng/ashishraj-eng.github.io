# Career Flow Portfolio (`@ashishraj-eng`)

A zero-dependency, recruiter-friendly career-flow website built with plain HTML, CSS, and JavaScript. Designed to publish straight to **GitHub Pages** (`https://ashishraj-eng.github.io`) with no build step required.

## Structure

- `index.html` — Page layout, navigation, and slide-over role drawer
- `styles.css` — Light/dark design system, responsive timeline, matrix styles, and print-to-PDF resume layout
- `app.js` — Interactive Career Flow map, cross-organization theme filtering, contribution matrix, and detail drawer
- `data/career.js` — **Single file to edit** with your real resume, metrics, career stories, and links

## Quick Customization

1. Open `data/career.js` and replace the placeholder entries in `profile`, `metrics`, `experience`, `credentials`, and `nextChapter`.
2. Set `showTemplateBanner: false` to hide the top Draft Preview notice.
3. Optional: drop your PDF resume into this folder as `resume.pdf` and set `resumePdfUrl: "./resume.pdf"` in `data/career.js` (otherwise the **Resume PDF** button opens a print-formatted resume view).

## Local Preview

Double-click `index.html`, or run a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish to GitHub Pages

1. Create a public GitHub repository named **`ashishraj-eng.github.io`**.
2. Push this folder to `main`:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial career-flow portfolio"
   git remote add origin https://github.com/ashishraj-eng/ashishraj-eng.github.io.git
   git push -u origin main
   ```
3. In GitHub → **Settings → Pages**, verify Source is set to `Deploy from a branch` → `main` / `(root)`. Your site will go live at `https://ashishraj-eng.github.io`.
