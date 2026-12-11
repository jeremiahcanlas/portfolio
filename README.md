# Jeremiah Canlas — Portfolio

My personal portfolio and resume site, live at [jeremiahcanlas.com](https://jeremiahcanlas.com).

It's a small, statically generated Next.js site with two pages: a home page (intro, selected work, experience) and a `/resume` page with a downloadable PDF. It has one dark theme, and every animation is plain CSS, so the pages ship almost no JavaScript beyond React and Next.js.

## Tech stack

- [Next.js 16](https://nextjs.org) (Pages Router, static generation)
- [React 19](https://react.dev) + TypeScript
- SCSS modules, one per component, with colors as CSS custom properties in `styles/globals.scss`
- [Geist](https://vercel.com/font) through `next/font`

## Getting started

Requires **Node 24** (see `.nvmrc`).

```bash
nvm use
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command                | What it does                                             |
| ---------------------- | -------------------------------------------------------- |
| `npm run dev`          | Start the dev server                                     |
| `npm run build`        | Production build                                         |
| `npm start`            | Serve the production build on port 3000                  |
| `npm run lint`         | Lint with ESLint (`eslint.config.mjs`)                   |
| `npm run typecheck`    | Generate route types, then type check with `tsc`         |
| `npm run format`       | Format everything with Prettier                          |
| `npm run format:check` | Check formatting without changing files (runs on PRs)    |
| `npm run lighthouse`   | Desktop Lighthouse audit of `localhost:3000` (see below) |

## Editing content

All copy lives in `data/` as JSON, one file per section, so most updates don't touch any components:

| File                 | Used by            | Contents                                                 |
| -------------------- | ------------------ | -------------------------------------------------------- |
| `data/hero.json`     | `Hero`             | Greeting lines, rotator lines and captions, tagline      |
| `data/projects.json` | `Projects`         | Project cards: summary, stack, live/repo links, `images` |
| `data/resume.json`   | `Resume`, `Footer` | Name, title, summary, social links, skills, employment   |

The hero's `rotator` is a list of `{ text, where }`: each `text` finishes "I build ...", and `where` is the caption under it. Add or remove lines freely; `Rotator` writes keyframes for however many there are (2.5s per line). Each project's `summary` is the one line shown on its card; `details` is the longer write-up, which the site doesn't show right now.

Each project's `images` is a list of `{ src, alt }` screenshots (1600×900 webp, 16:9). With more than one, `ProjectGallery` crossfades through them every 4s while the card is on screen, pauses on hover or focus, and shows bar buttons to pick one; with reduced motion it doesn't auto-advance.

Images and the resume PDF live in `public/assets/`. To update the resume, edit `data/resume.json` and replace `public/assets/jeremiah-canlas-resume.pdf`.

## Project structure

```
components/   Page sections (Hero, Rotator, Projects, ProjectGallery, Experience, Resume) plus Layout (header), Footer and Meta, each with its SCSS module
data/         Site content as JSON (see above)
pages/        index (home), resume, _app (font and layout), _document (html lang)
public/       Favicon, project screenshots, resume PDF
styles/       globals.scss: colors, the .container width, focus ring, reduced motion
utils/        social (link labels), dates (year ranges for the experience list)
```

## Performance

To check performance locally, build and serve the site, then run Lighthouse:

```bash
npm run build && npm start
# in another terminal
npm run lighthouse
```

Reports are written to `.lighthouse/` (gitignored) as HTML and JSON. Set `LH_NAME` to name a run, e.g. `LH_NAME=before npm run lighthouse`.

## Notes

- Colors are custom properties in `styles/globals.scss` (`--bg`, `--fg`, `--muted`, `--line`, `--purple`, `--blue`, ...); use those instead of hex values in components.
- Motion: the name's rise and sheen, the rotator and the fade-ins are CSS keyframes, and project cards rise in with a scroll-driven animation where the browser supports `animation-timeline`. Hovering the intro pauses it. With reduced motion, `globals.scss` turns every animation and transition off, and the galleries stop auto-advancing.
- `npm install` warns `ERESOLVE overriding peer dependency` three times. ESLint 10 is newer than the versions `eslint-plugin-react`, `-import` and `-jsx-a11y` (bundled by `eslint-config-next`) list as supported. Their rules still run, so the warning is harmless; it goes away once those plugins support ESLint 10.
- On Mondays Dependabot (`.github/dependabot.yml`) opens one PR with the minor and patch updates and a separate PR for each major. To skip a major, comment `@dependabot ignore this major version` on its PR. `@types/node` majors are skipped on purpose: bump them by hand when `.nvmrc` moves to a new Node. Vulnerabilities show up as Dependabot alerts in the Security tab, with their own fix PRs.
- Every pull request runs `lint`, `format:check`, `typecheck` and `build` through the shared [PR checks workflow](https://github.com/jeremiahcanlas/dependency-watch) (`.github/workflows/pr-checks.yml`). The same workflow also fails a PR that adds a package with a known high or critical vulnerability. `main` only accepts a merge once both checks pass. If `format:check` fails, run `npm run format` and commit the result.
- The pages set `noindex, nofollow` on purpose (`components/Meta.tsx`), so the site stays out of search results.
