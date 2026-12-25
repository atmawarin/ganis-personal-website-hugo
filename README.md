# Ganis Personal Website (Hugo)

Static site built with Hugo (extended), using a custom theme in-repo. Content is in Indonesian and deployed via Netlify.

## Overview
- Generator: Hugo static site, no external theme module
- Base URL: `https://ganisatmawarin.com/` (set in `hugo.yaml`)
- Sections: `articles`, `reading`, `questions-and-ideas`, `running`, `favourite`, `about`, `newsletter`
- Taxonomies: `tag` (articles), `category` (reading)
- Assets: custom CSS/JS via Hugo Pipes in `assets/`; static files in `static/`

## Requirements
- Hugo Extended: 0.163.2 (pinned in `netlify.toml`)
  - macOS/Homebrew: `brew install hugo`
  - Verify: `hugo version` (should show extended and ≥ 0.163.2)

## Local Development
- Start dev server with drafts: `hugo server -D`
- Build production bundle locally: `hugo --gc --minify`
  - Output is written to `public/` (ignored by Git and not committed)

## Content Structure
- `content/articles/*.md`: long-form posts
- `content/reading/*.md`: book notes/reading entries
- `content/questions-and-ideas/*.md`: short thoughts/ideas
- `content/running/*.md`: running posts
- Section landing copy: `content/<section>/_index.md`

### Front Matter Examples (YAML)
Article:
```yaml
---
title: "Post Title"
description: "One-liner for SEO + lists"
cover: images/articles/cover.jpg
date: 2025-02-18
# optional: tags, weight
tags: ["design", "writing"]
weight: 10
---
```

Reading:
```yaml
---
title: "⭐️ Book Title"
description: "Short blurb"
cover: images/reading/book.jpg
publishDate: 2025-02-18
authors: "Author Name"
categories: ["self-mastery & growth"]
status: 🟢
---
```

Notes
- Image paths are relative to the site root. Place files under `static/images/...`.
- `weight` is used for prev/next ordering in article pages (lower weight appears first).

## Theming & Layouts
- Base template: `layouts/_default/baseof.html`
- Homepage: `layouts/index.html`
- Articles: `layouts/articles/list.html`, `layouts/articles/single.html`
- Partials: `layouts/partials/head.html`, `header.html`, `footer.html`
- CSS/JS: processed via Hugo Pipes in `layouts/partials/head.html`
  - CSS: `assets/css/main.css`
  - JS: `assets/js/global.js`, `assets/js/plugins/*`

## Data files
| File | What it holds |
|---|---|
| `data/home.yaml` | Home page copy and the true things. Never edited by the files below |
| `data/keyboards.yaml` | All 71 rows of the keyboard database, one sentence each; shown under the essay with `appendix: "keyboards"` |
| `data/shelf.yaml` | Which essay, page or true thing mentions which book. `said` is copied word for word from the essay |
| `data/true_links.yaml` | Which true things have a longer version, and where |
| `data/next.yaml` | The essay offered at the end of each essay. Add a line here when you publish one |
| `data/onward.yaml` | The "Next" line at the foot of every other page |
| `data/running.json` | The yearly distances on `/running/`; refresh by hand from the log. Race lines come from `km`, `rough` (the wavy kilometres) and `rough_note` in `content/running/*.md` |

## Checks
- `node tools/check-data.mjs`: keyboard count (71, five kept), quotes from essays word for word, every essay has a next one in its own language, every content file has a `description`.
- `node tools/check-links.mjs public`: every internal link, `#anchor` and image, after a build.
- GitHub runs both on every pull request (`.github/workflows/check.yml`). It deploys nothing.

## SEO & Social
- Open Graph: Hugo internal template + `og:image` from `.Params.image` or `.Params.cover`
- Twitter cards: `summary_large_image` when cover is present
- Page `<title>` set in `layouts/partials/head.html`

## Deployment (Netlify)
Netlify builds from source and publishes `public/`.
- Config: `netlify.toml`
  - Build command: `hugo --gc --minify --baseURL $URL`
  - Publish dir: `public`
  - Environment: `HUGO_VERSION = 0.163.2`, `HUGO_ENV = production`
  - Deploy previews use `--baseURL $DEPLOY_PRIME_URL`
- Git: `public/` is not committed. Netlify generates it during the build.

## Menus & Settings
- Config: `hugo.yaml`
  - Menus: `menus.main` (header) and `menus.footer`
  - Social: `params.social.*`
  - Footer/About/Newsletter copy under `params.footer.*`

## Common Tasks
- New article: `hugo new articles/my-post.md` then edit front matter/content
- New reading note: `hugo new reading/book-title.md`
- Run locally: `hugo server -D`
- Production build: `hugo --gc --minify`

## Notes
- GitHub Pages workflow was removed; Netlify is the canonical deploy.
- If changing Hugo version, update `netlify.toml` and ensure your local binary matches.
