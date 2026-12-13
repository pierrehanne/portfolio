# Portfolio

A fast, static single-page site built with [Astro](https://astro.build/) and deployed to GitHub Pages.

🔗 **Live:** https://pierrehanne.github.io/portfolio

## Tech stack

- **[Astro](https://astro.build/)** — static site generator
- **TypeScript** — content and data model (`src/data/content.ts`)
- Plain **CSS** — no framework (`src/styles/global.css`)
- **GitHub Actions** + **GitHub Pages** — CI build & deploy

## Project structure

```
portfolio/
├── public/
│   ├── logos/            # Self-hosted brand SVGs (Devicon) + company/social logos
│   ├── cloud.svg         # Personal mark and favicon
│   └── .nojekyll         # Lets Pages serve the _astro/ asset folder
├── src/
│   ├── assets/           # Images processed by Astro (optimized at build)
│   ├── components/       # Nav, Hero, Experience, Expertise, Education, Footer, Icon
│   ├── data/content.ts   # Single source of truth: bio, jobs, education, tech logos
│   ├── pages/index.astro # The one page
│   └── styles/global.css # Global styles / theme tokens
├── astro.config.mjs      # site + base path; outputs to ./docs
└── .github/workflows/    # Pages deploy workflow
```

Edit **`src/data/content.ts`** to update the bio, career, featured links, expertise, education and certifications.
Set `profile.joining` to `false` when the Salesforce role starts. This updates the intro,
job description, metadata and Salesforce start date. The dates assume a 2026 transition.

Astro generates responsive WebP images and a JPEG for social previews from
`src/assets/paris.png`, an illustration based on Pierre’s original avatar.
The [Salesforce logo](https://commons.wikimedia.org/wiki/File:Salesforce.com_logo.svg)
is hosted locally, as is DM Sans via Fontsource.

## Local development

Requires Node.js 22.12+ (Astro's minimum). CI builds on Node 24 (current LTS).

```bash
npm install       # install dependencies
npm run dev       # start the dev server (http://localhost:4321/portfolio/)
npm run build     # build the static site into ./docs
npm run preview   # preview the production build locally
```

## Deployment

Deployment is automated via GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):

1. Every push to `main` triggers a build (`npm ci && npm run build`).
2. The generated `./docs` output is published to GitHub Pages.

The build output (`docs/`) is **not** committed — it is regenerated in CI on every deploy.

> **One-time setup:** in the repository, go to **Settings → Pages → Build and deployment**
> and set the **Source** to **GitHub Actions**.

### Configuration

`astro.config.mjs` sets `site` and `base` so URLs resolve correctly under the
`/portfolio` path on GitHub Pages:

```js
site: 'https://pierrehanne.github.io',
base: '/portfolio',
```

If the repository is ever renamed, update `base` to match the new repo name.

## Pre-commit hooks

This repo uses [pre-commit](https://pre-commit.com/) to catch secrets, large files,
and merge conflicts before they reach a commit ([`.pre-commit-config.yaml`](.pre-commit-config.yaml)).

```bash
pipx install pre-commit    # or: brew install pre-commit
pre-commit install         # enable the git hook
pre-commit run --all-files # run against the whole repo once
```

## License

Released under the [MIT License](LICENSE).
