# Jeremiah Canlas — Portfolio

My personal portfolio and resume site, live at [jeremiahcanlas.com](https://jeremiahcanlas.com).

It's a small, statically generated Next.js site with two pages: a home page (intro, selected work, experience) and a `/resume` page with a downloadable PDF. It has one dark theme, and every animation is plain CSS, so the pages ship almost no JavaScript beyond React and Next.js.

## Tech stack

- [Next.js 16](https://nextjs.org) (Pages Router, static generation)
- [React 19](https://react.dev) + TypeScript
- SCSS modules, one per component, reading design values (colors, type scale, shapes) from CSS custom properties in `styles/_theme.scss`; no inline styles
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

All copy lives in `data/` as JSON, one file per section, so most updates don't touch any components. Labels that include a value use `{placeholders}` (for example `"for {project}"`), which `fillTemplate` in `utils/template.ts` fills in:

| File                 | Used by                     | Contents                                                                |
| -------------------- | --------------------------- | ----------------------------------------------------------------------- |
| `data/hero.json`     | `Hero`                      | Greeting lines, rotator lines and captions, tagline                     |
| `data/projects.json` | `Projects`                  | Project cards: summary, stack, live/repo links, `images`                |
| `data/resume.json`   | `Resume`, `Footer`          | Name, title, summary, social links and their labels, skills, employment |
| `data/labels.json`   | most components             | Nav, headings, link and button labels, arrows                           |
| `data/site.json`     | `Meta`, `_document`, `Hero` | Site URL, description, page language                                    |

The hero's `rotator` is a list of `{ id, text, where }`: each `text` finishes "I build ...", `where` is the caption under it, and `id` is a unique key (captions repeat, so they can't be keys). Add or remove lines freely; `Rotator.module.scss` writes keyframes for however many there are (2.5s per line). The count reaches Sass through `next.config.mjs`, so restart `npm run dev` after changing it. Each project's `summary` is the one line shown on its card.

Each project's `images` is a list of `{ src, alt }` screenshots (1600×900 webp, 16:9). `next/image` resizes them and serves AVIF where the browser supports it (WebP otherwise; see `next.config.mjs`). Only a card's first screenshot loads with the page; the rest load once the card is on screen. With more than one, `ProjectGallery` crossfades through them every 4s while the card is on screen, pauses while a mouse is over it or keyboard focus is inside it (a tap on a touch screen doesn't pause it), and shows bar buttons to pick one; with reduced motion it doesn't auto-advance.

Images and the resume PDF live in `public/assets/`. The favicon is `favicon.svg`, a gradient J on the site's near-black. `favicon-32.png` (transparent corners) and `apple-touch-icon.png` (180px, full-bleed and opaque, since iOS rounds the corners itself) are PNG renders of it; if you change the SVG, render those two again, for example with a headless Chrome screenshot. To update the resume, edit `data/resume.json` and replace `public/assets/jeremiah-canlas-resume.pdf`.

## Project structure

```
components/   Page sections (Hero, Rotator, Projects, ProjectGallery, Experience, Resume) plus Layout (header), Footer, Meta, ExternalLink, ChipList and LabelledSection, with SCSS modules for the styled ones; MotionContext and the use* hooks for pausing motion
data/         Site content as JSON (see above)
pages/        index (home), resume, _app (font, layout, MotionProvider), _document (html lang)
public/       Favicon, project screenshots, resume PDF
styles/       _theme.scss: design values as custom properties; globals.scss: element styles, the .container, focus ring, reduced motion; _mixins.scss: repeated groups of declarations; _breakpoints.scss: media query values; tokens.json: values shared by styles and components
utils/        dates (year ranges for the experience list), routes (page paths), template ({placeholder} labels)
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

- The theme is `styles/_theme.scss`: colors (`--fg`, `--muted`, `--line`, ...), the type scale (`--font-size-label`, `--font-size-title`, ...), font weights, radii, the divider border, the hover transition and shared spacing, all as custom properties on `:root`. Components use `var(--…)` instead of writing values out; add a new property there when nothing fits. A value only one component uses (the clamp() headlines, animation timings) stays in that component; once a second one needs it, it moves to the theme. `globals.scss` loads the theme once; it can't be loaded from a CSS Module, which only allows class selectors, not `:root`.
- Groups of declarations that repeat across components are Sass mixins in `styles/_mixins.scss`: `muted-link` (grey text that brightens on hover), `section-heading`, `date-range`, `unstyled-list` and `pill` (the rounded outline). Load them with `@use '../styles/mixins';` and `@include mixins.pill;`.
- Components have no inline styles: state that changes a style picks a class instead (the gallery's shown screenshot gets `.isShown`). The only inline styles left are the ones `next/image` writes itself for `fill` images.
- The rotator's window and lines are one line tall, and that height comes from `--rotator-line-height`, which the element around each rotator sets (`.build` and `.caption` in `Hero.module.scss`). Set it wherever you add a rotator; without it the window has no height limit and shows every line.
- Values that both the styles and the components need live in `styles/tokens.json`: the background colour (also `<meta name="theme-color">`) and the page and project grid sizes (also the screenshots' `sizes` in `ProjectGallery`). Components import the JSON; `next.config.mjs` turns it into `$token-*` Sass variables through `sassOptions.additionalData`. Those reach every stylesheet Next compiles, but not partials they `@use`, so `globals.scss` passes the background colour into `_theme.scss` with `@use 'theme' with (...)`. Change a value there and both follow; restart `npm run dev` afterwards, since the config is only read at startup. (Turbopack doesn't support CSS Modules' `:export`, so this can't go the other way, from Sass to TypeScript.)
- Motion: the name's rise and sheen, the rotator and the fade-ins are CSS keyframes, and project cards rise in with a scroll-driven animation where the browser supports `animation-timeline`. The hero has a Pause motion button that stops the sheen, the rotator and the gallery auto-advance; it deliberately doesn’t pause on hover, because the hero fills most of the first screen. The choice lives in `MotionContext` (provided in `_app`, so it survives navigating to /resume and back). `usePausableAnimations` applies it to the hero's endless CSS animations through the Web Animations API (it finds the rotator by its class, since CSS Modules renames keyframes, and rewinds it to the start of a line), and `ProjectGallery` reads it directly. With reduced motion, `globals.scss` turns every animation and transition off, and the galleries stop auto-advancing.
- The header (`Layout.module.scss`) sticks to the top only on screens at least 600px tall, and is see-through and blurred only from 768px wide; shorter screens (phones in landscape, 200%+ zoom) get a header that scrolls away, and phones get a solid one because the blur is costly to repaint. Both values live in `styles/_breakpoints.scss`, shared through `@use` because CSS custom properties can't go in `@media`. The header's height is `--header-height` in `_theme.scss`, which `html { scroll-padding-top }` also uses so anchor links and keyboard focus stop below it; change the height there, not in the header. Its bottom line is a `box-shadow` so it adds no height, and it fades in over the first 64px of scroll with a scroll-driven animation (always shown where that isn't supported).
- Links that open a new tab go through `ExternalLink`, which adds a decorative arrow and a screen-reader-only "(opens in new tab)". In `data/labels.json` that arrow is followed by `\uFE0E`, which stops iPhones drawing `↗` as an emoji; keep it if you change the arrow.
- The footer year comes from `process.env.BUILD_YEAR`, which `next.config.mjs` sets at build time (typed in `env.d.ts`). Calling `new Date()` in the component would make the static HTML and the browser disagree after New Year.
- `npm install` warns `ERESOLVE overriding peer dependency` three times. ESLint 10 is newer than the versions `eslint-plugin-react`, `-import` and `-jsx-a11y` (bundled by `eslint-config-next`) list as supported. Their rules still run, so the warning is harmless; it goes away once those plugins support ESLint 10.
- On Mondays Dependabot (`.github/dependabot.yml`) opens one PR with the minor and patch updates and a separate PR for each major. To skip a major, comment `@dependabot ignore this major version` on its PR. `@types/node` majors are skipped on purpose: bump them by hand when `.nvmrc` moves to a new Node. Vulnerabilities show up as Dependabot alerts in the Security tab, with their own fix PRs.
- Every pull request runs `lint`, `format:check`, `typecheck` and `build` through the shared [PR checks workflow](https://github.com/jeremiahcanlas/dependency-watch) (`.github/workflows/pr-checks.yml`). The same workflow also fails a PR that adds a package with a known high or critical vulnerability. `main` only accepts a merge once both checks pass. If `format:check` fails, run `npm run format` and commit the result.
- The pages set `noindex, nofollow` on purpose (`components/Meta.tsx`), so the site stays out of search results.
