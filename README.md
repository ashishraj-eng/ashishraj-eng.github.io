# Ashish Raj — Senior Data Engineer Portfolio

Live at **[`https://ashishraj-eng.github.io/`](https://ashishraj-eng.github.io/)** — a zero-dependency static portfolio built for recruiters and hiring managers across Dubai, UAE and remote-first global teams.

## Key Features
- **5-Second Seniority Hero:** Positioning, 6 years of experience, primary production stack, live availability, and direct CTAs (**Download Resume**, **Explore Projects**, **Contact Me**).
- **Interactive Career DAG & Bullet-Level Filtering:** Chronological progression (horizontal on desktop, vertical on mobile) with per-highlight filtering across organizations and a `Timeline ↔ Impact Wins` toggle.
- **Dual-Mode Contribution Matrix:** Switch between **Technologies × Organization** (`Primary` / `Secondary` / `Exposure`) and **Capabilities**.
- **Architecture & Engineering Section:** Tabbed SVG diagrams (implemented flagship `DuckDB + dbt + Dagster` medallion pipeline, validated AWS `Terraform` lakehouse module, and a clearly labeled conceptual streaming blueprint) plus 3 sanitized case studies.
- **Verified Proof of Work & Code Peek:** CI badge, problem/architecture/decision cards linked straight to [`ashishraj-eng/Data-Engineering`](https://github.com/ashishraj-eng/Data-Engineering), and a tabbed real code viewer (`dbt SQL`, `PySpark`, `Redshift SQL`).
- **7-Category Technical Expertise:** Explicitly distinguishes **Production**, **Familiarity**, and **Exposure** (e.g., `Apache Iceberg`).
- **Tailored Recruiter Share Links (`?focus=`):** E.g. `?focus=dubai`, `?focus=snowflake`, `?focus=databricks`, `?focus=dbt`, `?focus=governance`.
- **`⌘K` Command Palette:** Instant keyboard navigation, focus-link copying, theme toggle, and resume access.
- **Live Google Doc Resume Export:** `Download Resume` points directly to the read-only public Google Doc PDF export (`data/career.js`).
- **Social Sharing Card:** Custom `1200×630` preview image at `assets/og-preview.png`.

## Structure
- `index.html` — Layout, SEO/OpenGraph metadata, and accessible dialogs
- `styles.css` — Dark/light theme tokens, responsive layouts, and print CSS
- `app.js` — Interactive DAG, filtering, matrix, architecture tabs, Code Peek, `⌘K`, `?focus=`, and drawer
- `data/career.js` — Single source of truth for career data, metrics, skills, projects, and snippets
- `assets/og-preview.png` — OpenGraph / Twitter `summary_large_image` card

## Local Preview
```bash
python3 -m http.server 8000 --directory /Users/ashishr/workspace/GitHub/portfolio
```
Then open `http://localhost:8000`.
