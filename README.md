# Tirth Patel — Portfolio

A portfolio built in **React (Vite)** following an Apple-inspired design
language: edge-to-edge light/dark product tiles, SF-style typography with
tight tracking, one Action Blue accent, pill CTAs, and Apple-style
scroll-driven animation (pinned hero zoom, pinned featured-project zoom,
frosted sticky sub-nav, scroll reveals, snap carousel).

## Quick start

```bash
npm install
npm run dev        # local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Deploy to Vercel

**Option A — Git (recommended):**

1. Push this folder to a GitHub repository.
2. In Vercel: *Add New → Project → Import* the repo.
3. Vercel auto-detects **Vite** (build `npm run build`, output `dist`).
   Just click Deploy. Every push to `main` redeploys automatically.

**Option B — Vercel CLI:**

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

## Editing your data — the only file you need

**`src/data/portfolio.js`** is the single source of truth. Change values
there, save, and the whole site updates. You never touch components.

| Export            | Controls                                        |
| ----------------- | ----------------------------------------------- |
| `site`            | Page title, description, resume URL             |
| `hero`            | Name, title line, tagline, photo, rotating roles|
| `about`           | Bio, location, timezone, animated stats        |
| `sections`        | Eyebrow + title text of every section           |
| `skillGroups`     | Grouped skill chips                             |
| `projects`        | Cards; `featured: true` = the big dark tile     |
| `experience`      | Roles; `current: true` shows the blue dot       |
| `education`       | Degree card                                     |
| `blogs`           | Medium articles (Writing carousel)              |
| `social`         | Social links (reorder/add freely)              |
| `contact`        | Email, phone, location                          |
| `navItems`        | Navigation order and labels                     |

### Icons (no emojis anywhere)

Every `icon: "name"` refers to a hand-drawn SVG in
`src/components/icons/Icon.jsx` (`c`, `cpp`, `python`, `js`, `flame`,
`eye`, `hexagon`, `github`, `linkedin`, `cap`, …). To add a new one, draw
a `<g>` in that file's registry and reference it by name in the data.

### Images

Any remote URL works. If a URL is broken or empty, the site automatically
substitutes a generated flat cover — nothing ever renders broken.

## Project structure

```
portfolio/
├── index.html                  # meta + favicon
├── package.json / vite.config.js
├── public/favicon.svg          # custom monogram
└── src/
    ├── main.jsx / App.jsx
    ├── data/portfolio.js       # ← YOUR DATA (edit this)
    ├── styles/global.css       # Apple design tokens as CSS variables
    ├── lib/scroll.js           # scroll-driven animation engine
    └── components/
        ├── icons/Icon.jsx      # hand-drawn SVG icon registry
        ├── SmartImage.jsx      # image with generated fallback covers
        ├── Reveal.jsx, Counter.jsx, RoleRotator.jsx
        ├── GlobalNav.jsx, SubNav.jsx
        ├── Hero.jsx            # pinned zoom-through hero
        ├── FeaturedProject.jsx # pinned product zoom (dark tile)
        └── About / Skills / Projects / Experience /
            Education / Blogs / Contact / Footer
```

## Tech notes

- React 18 + Vite 5, zero runtime dependencies beyond React.
- All scroll animation is hand-rolled (`requestAnimationFrame` + sticky
  positioning) — no animation library needed.
- Respects `prefers-reduced-motion` throughout.
