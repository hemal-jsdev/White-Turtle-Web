# White Turtle Web: project standards

Read this whole file before every task. Every change must follow it.

## About the project

White Turtle Web (GitHub `hemal-jsdev/White-Turtle-Web`). Work is requested in Taiga user stories, and each story is delivered as one pull request into `main`.
The bar is production quality at the level of large consumer products: pixel-perfect, fast, accessible, and easy to maintain.

## Tech stack

Plain static HTML, CSS and a little vanilla JavaScript. There is no framework, build step, `package.json` or dependency, so there are no `lint`, `typecheck`, `test` or `build` scripts. Pages are verified with a browser check (layout, links, keyboard use, reduced motion and accessibility).

### Changing the stack

Change the stack only when a story needs it and the requirement analysis confirmed it. Use these defaults unless the story names something else:

| Need | Default |
|---|---|
| An interactive application or many screens | React with TypeScript, built with Vite |
| Server rendering, or many pages that must be found by search engines | Next.js (App Router) with TypeScript; prefer a static export (`output: 'export'`) when nothing needs a server |
| Styling | CSS Modules or plain CSS on design tokens; Tailwind CSS only if a story asks for it or the project already uses it |
| Animation | CSS transitions and keyframes; Motion (`motion` package) for interactive React animation |
| Routing (React with Vite) | React Router |
| Server data | TanStack Query on top of `fetch` |
| Forms | React Hook Form with Zod validation |
| Tests | Vitest and Testing Library; Playwright for end-to-end flows when a story needs them |
| Code quality | ESLint (flat config, with the React, hooks and accessibility plugins) and Prettier |

Rules for a stack change:
- Use the project's package manager (npm by default), and commit its lockfile. Use current stable versions, never `latest`.
- `package.json` defines these scripts, and each must pass: `lint`, `typecheck` (TypeScript projects), `test`, `build`.
- Update the "Tech stack" and "Folder structure" sections of this file in the same pull request.

## Folder structure

Follow the structure the project already has. The static site is laid out like this:
```
/index.html          Home page
/styles/tokens.css   Design tokens
/styles/main.css     Global and component styles (BEM)
/scripts/main.js     Progressive enhancement only; pages work without it
/assets/             Favicon and other static files
```
If the project moves to an application stack, organise the new code by feature:
```
/src/app/                 App shell: entry point, providers, routes, layout
/src/pages/ or /src/app/  Screens (React Router pages, or Next.js routes)
/src/features/<feature>/  Everything for one feature: components, hooks, API calls, types, tests
/src/components/ui/       Reusable building blocks: Button, Card, Input, Modal...
/src/hooks/               Shared hooks
/src/lib/                 Shared helpers and API client
/src/styles/              Design tokens and global styles
/public/                  Static files served as they are
```
Create a folder only when it is needed. One component per file, named in PascalCase, with its styles and test next to it.

## Design system

- Use the project's existing design tokens (colours, type, spacing, radius, shadows, motion) and components. Never hard-code colours.
- Tokens are CSS custom properties in `styles/tokens.css`. One light theme: calm, off-white, dark slate and deep teal-green.
  - Colours: `--color-bg`, `--color-surface`, `--color-surface-soft`, `--color-text`, `--color-text-muted`, `--color-accent`, `--color-accent-strong`, `--color-accent-soft`, `--color-on-accent`, `--color-border`, `--color-footer-bg`, `--color-footer-text`, `--color-footer-muted`
  - Type: `--font-sans` (system fonts only), `--font-size-sm` to `--font-size-3xl`, `--line-height-tight`, `--line-height-base`, `--font-weight-medium`, `--font-weight-semibold`, `--font-weight-bold`
  - Spacing: `--space-1` to `--space-24` (the number is the multiple of 4px)
  - Shape: `--radius-sm`, `--radius-lg`, `--radius-full`, `--shadow-sm`, `--shadow-lg`
  - Motion: `--duration-fast`, `--duration-base`, `--duration-slow`, `--stagger`, `--ease-out`, `--rise-distance`
- The favicon SVG repeats token colours, because it cannot read them.
- Spacing on a 4px scale (4, 8, 12, 16, 24, 32, 48, 64, 96px). Type sizes scale with `clamp()`.
- **Design source:** when a story comes with a mockup, Figma file or reference, match it pixel for pixel. Without one, follow the design system so every screen looks like a polished product.

## Layout

- Mobile first. Breakpoints (min-width): 640px, 1024px, 1280px.
- Flexbox and Grid; no fixed widths that break small screens, and no sideways scrolling at 320px wide.
- Content in a centred container with side padding; equal spacing between equal things; one primary action per view.

## Accessibility (WCAG 2.2 AA)

- Semantic HTML: `header`, `nav`, `main`, `footer`; one `h1` per page; headings in order.
- A `lang` attribute, a meaningful title and a meta description on every page.
- Text contrast at least 4.5:1 (3:1 for large text and interface parts). Alt text on every image; `alt=""` for decorative ones.
- Everything clickable works with the keyboard, has a visible focus style and a target of at least 24 by 24px.
- `<button>` for actions, `<a>` for navigation. Every form control has a label; errors are described in text and announced.

## Animation

- Motion has a purpose: guide attention, give feedback, show what changed. Use it on entrances, hover and press, opening and closing, and loading (skeletons for content).
- Animate only `transform` and `opacity`, 150 to 600ms, ease-out for entrances; stagger lists by 40 to 80ms.
- Nothing flashes more than 3 times per second. Every animation has a `prefers-reduced-motion: reduce` version.

## Performance

- Core Web Vitals on a mid-range phone: LCP under 2.5s, CLS under 0.1, INP under 200ms.
- No unused CSS or JavaScript; split application code by route. Images in WebP, AVIF or SVG with dimensions, lazy-loaded below the fold.
- No external requests (web fonts, CDNs, analytics, trackers) unless a story asks.

## Code style

- 2-space indentation, UTF-8, LF line endings, a final newline.
- HTML: lowercase tags, double quotes, no inline styles or event handlers.
- CSS: BEM class names or CSS Modules; no ID selectors for styling, no `!important`.
- JavaScript and TypeScript: `const` and `let`, small functions with one job, early returns, no leftover `console.log`. TypeScript in `strict` mode, no `any`.
- React: function components and hooks, typed props, local state, effects only to sync with the outside world.
- Comments only where the reason is not obvious.

## Security

- Never add secrets, keys, passwords or personal data to the repository. Configuration goes in environment variables, with a committed `.env.example`.
- Treat all input as untrusted; never insert unescaped HTML. Links opening a new tab use `rel="noopener noreferrer"`.

## Git and pull requests

- Never commit to or push `main`. All work goes through pull requests.
- Branch name: `tg-<ref>-<short-slug>`. If the story's branch already exists, continue on it.
- Commit messages: `TG-<ref>: <what changed>`, in small, logical commits.
- One pull request per story, titled `TG-<ref>: <story title>`, with these headings: **Summary**, **Changes**, **How to test** (for a non-developer), **Checks** (project checks and browser check), **Open questions**.
- Update `README.md` when you add a page or change how the project works or is run.

## How to handle a ticket

1. Read the ticket, all its comments (the latest requirement analysis is the specification), and this file.
2. Look at the existing code first, and reuse its components, styles and patterns.
3. Change only what the ticket asks. Do not refactor, rename or delete unrelated code.
4. If something is unclear, pick the simplest reasonable option and list it under "Open questions"; if the ticket cannot be done without an answer, stop and explain why.

## Definition of done

- [ ] Every point of the specification is met, including every state (empty, loading, error, success)
- [ ] Matches the design source pixel for pixel, or the design system when there is none
- [ ] Works at 320px, 768px and 1280px wide, with no sideways scrolling
- [ ] The browser check passes, and the screenshots look right
- [ ] Every interactive behaviour in the specification works when used in the browser (clicks, typing, keyboard), at every width
- [ ] The accessibility rules above are met; every animation has a reduced-motion version
- [ ] The project's `lint`, `typecheck`, `test` and `build` scripts pass with no new warnings
- [ ] `README.md` and this file updated if needed
- [ ] Branch pushed and pull request opened or updated
