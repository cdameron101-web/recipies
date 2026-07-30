# Christopher Dameron — Portfolio

Next.js developer portfolio with GitHub case studies, contact form, and turquoise/purple theme.

## Run locally

From the repo root:

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Important:** Run commands from the `portfolio/` folder, not the repo root. The recipes app and portfolio are separate projects.

## Build for production

```bash
cd portfolio
npm run build
npm start
```

## Deploy

Deploy the `portfolio/` folder to [Vercel](https://vercel.com) (recommended for Next.js). Set root directory to `portfolio` if deploying from the monorepo.

## Customize

- Personal info: `lib/site.js`
- Case study copy: `lib/caseStudies.js`
- GitHub username: `lib/site.js` → `github.username`
