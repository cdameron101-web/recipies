# Christopher Dameron — Portfolio

Personal developer portfolio built with **Next.js**, showcasing GitHub projects as interview-ready case studies.

Live locally at [http://localhost:3000](http://localhost:3000) after running the setup below.

## Quick start

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What's included

- **Hero, About, Projects, Contact, Footer** — modular React components
- **GitHub project gallery** — pulls your repos, filters out tutorial/bootcamp projects
- **Case study pages** — `/projects/[slug]` with goal, process, solution, and director's note
- **Contact form** — client validation + API route stub
- **SEO** — meta tags, sitemap, robots.txt

## Project structure

```
├── portfolio/          ← Developer portfolio (Next.js) — start here
├── projects/           ← One folder per portfolio project (README + clone target)
├── client/             ← Recipes PWA front-end (separate app)
├── server/             ← Recipes API proxy (separate app)
├── RECIPES.md          ← Recipes PWA documentation
└── README.md           ← This file
```

## Deploy portfolio

Deploy the `portfolio/` directory to [Vercel](https://vercel.com). Set the root directory to `portfolio` if deploying from this monorepo.

```bash
cd portfolio
npm run build
npm start
```

## Recipes PWA (separate app)

This repo also contains a **Recipes PWA** in `client/` and `server/`. It is a standalone project — not part of the portfolio site.

See **[RECIPES.md](./RECIPES.md)** for setup, PWA details, and deployment.

## Customize portfolio

| File | Purpose |
|------|---------|
| `portfolio/lib/site.js` | Name, contact info, bio, skills |
| `portfolio/lib/caseStudies.js` | Project case study copy |
| `portfolio/lib/github.js` | GitHub username & repo filters |

## License

MIT
