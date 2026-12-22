# Do The Vinh Portfolio

The portfolio of Do The Vinh, a Fullstack .NET Developer (Backend-focused). It is built around two case studies: H2ALL / FastLink, assigned work inside a large ERP and logistics platform, and Thuý Nga Wedding & Event, a client platform delivered end to end.

[vinh-portfolio-self.vercel.app](https://vinh-portfolio-self.vercel.app/)

![Home page in the dark theme: name, title, and the path of a request through four layers of H2ALL / FastLink.](docs/home.webp)

## Tech stack

- Next.js 16 with the App Router, React 19, and TypeScript
- Tailwind CSS 4, with the design tokens in `src/app/globals.css`
- `next-themes` for the dark and light theme, `lucide-react` for the icons in the header
- `class-variance-authority`, `clsx`, `tailwind-merge`, and `@radix-ui/react-slot` for the button

Motion uses CSS, a small tween in `src/lib/tween.ts`, and the browser's own view transitions and dialogs. Every page is static and complete without JavaScript.

## Getting started

The project needs Node 24, which `.nvmrc` and `.node-version` select.

```bash
npm ci
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). For a production build, run `npm run build` and `npm start`.

CI runs these checks on every pull request and on `main`:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Structure

| Path | Content |
| --- | --- |
| `src/app` | Pages, layout, metadata, icons, social images, sitemap, robots, 404 and error page |
| `src/components/home` | Sections of the home page |
| `src/components/case-study` | Layout and diagrams of the two case studies |
| `src/components/experience`, `src/components/contact` | Certificate dialog, copy button |
| `src/components/shared` | Parts used on several pages: page header, lists, project rows, screenshots, and the request path (`rail`, `layer-path`, `track`) |
| `src/components/layout`, `src/components/ui` | Header and footer, button and text link |
| `src/lib` | Content (`data.ts`), page metadata, social images, and small helpers |
| `docs/MEDIA.md` | Source, date, and permission of every image and video |

## Editing content

- **Profile, results, skills, projects, jobs, certificates:** `src/lib/data.ts`. Each fact is written there once, and every page that shows it reads it from there. `PROJECTS` feeds the projects page, and `onHome` also puts a project on the home page.
- **Case studies:** the text is in `src/app/case-studies/<name>/page.tsx`. The names, links, stacks, and one-line summaries that other pages repeat are `H2ALL` and `THUY_NGA` in `data.ts`.
- **Titles and descriptions for search engines:** `pageMetadata()` in each `page.tsx`.
- **Images:** put them in `public/images`, remove their metadata, and add a row to `docs/MEDIA.md`.
- **Icon:** `src/app/icon.svg` is the original. `favicon.ico` (16, 32, and 48 px) and `apple-icon.png` (180 px) are rendered from it and have to be replaced together with it.
- **Link previews:** `src/lib/social-image.tsx` draws them. Each case study has its own in `opengraph-image.tsx`.
- **Colors:** `src/app/globals.css`. The page background is repeated in `ThemeProvider.tsx` for the browser bar and in `social-image.tsx`.
