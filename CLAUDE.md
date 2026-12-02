# White Turtle Web: project standards

Read this whole file before every task. Every change must follow it.

## About the project

The White Turtle website. Work is requested in Taiga user stories, and each story is delivered as one pull request.
The bar is production quality at the level of large consumer products: pixel-perfect, fast, accessible, and easy to maintain.

## Tech stack

**Current stack: a static site.** Plain HTML5, CSS and vanilla JavaScript, with no build step.
- Every page works as plain static files: opening `index.html` from a downloaded copy of the repository works, with no server and no build step.
- Load scripts with `defer`. Do not use JavaScript modules (`type="module"`), because they do not run when a page is opened from a file.
- No libraries and no external requests (web fonts, CDNs, analytics) unless a story asks for them.

### Changing the stack

Change the stack only when a story needs it and the requirement analysis confirmed it, for example a story that asks for a React application. Use these defaults unless the story names something else:

| Need | Default |
|---|---|
| An interactive application or many screens | React with TypeScript, built with Vite |
| Server rendering, or many pages that must be found by search engines | Next.js (App Router) with TypeScript; prefer a static export (`output: 'export'`) when nothing needs a server |
| Styling | CSS Modules or plain CSS on the design tokens below; Tailwind CSS only if a story asks for it |
| Animation | CSS transitions and keyframes; Motion (`motion` package) for interactive React animation |
| Routing (React with Vite) | React Router |
| Server data | TanStack Query on top of `fetch` |
| Forms | React Hook Form with Zod validation |
| Tests | Vitest and Testing Library; Playwright for end-to-end flows when a story needs them |
| Code quality | ESLint (flat config, with the React, hooks and accessibility plugins) and Prettier |

Rules for a stack change:
- Use npm, and commit `package-lock.json`. Pin no packages to `latest`; use current stable versions.
- `package.json` defines these scripts, and each must pass: `lint`, `typecheck` (TypeScript projects), `test`, `build`.
- Keep the existing pages working, or replace them on purpose as the story says.
- Update the "Tech stack" and "Folder structure" sections of this file in the same pull request, so the next story starts from the truth.

## Folder structure

**Static site (current):**
```
/index.html          Home page
/<page>.html         Other pages: lowercase, hyphenated (about-us.html)
/css/styles.css      Global styles and design tokens
/css/<page>.css      Page-specific styles, only when needed
/js/main.js          Shared scripts
/js/<page>.js        Page-specific scripts, only when needed
/assets/images/      Images, optimised, with descriptive file names
/assets/icons/       SVG icons
```

**Application (after a stack change),** organised by feature:
```
/src/app/                 App shell: entry point, providers, routes, layout
/src/pages/ or /src/app/  Screens (React Router pages, or Next.js routes)
/src/features/<feature>/  Everything for one feature: components, hooks, API calls, types, tests
/src/components/ui/       Reusable building blocks: Button, Card, Input, Modal...
/src/hooks/               Shared hooks
/src/lib/                 Shared helpers and API client
/src/styles/              tokens.css (the design tokens) and global styles
/public/                  Static files served as they are
```
Create a folder only when it is needed. One component per file, named in PascalCase, with its styles and test next to it.

## Design system

Define every value as a CSS custom property in `:root` (`css/styles.css`, or `src/styles/tokens.css` in an application), and reuse it. Never hard-code colors.

| Token | Value | Use |
|---|---|---|
| `--color-primary` | `#0f6b73` | Brand teal: buttons, links, highlights |
| `--color-primary-dark` | `#0b3d43` | Headings, hover states |
| `--color-accent` | `#e8b04a` | Small accents only |
| `--color-bg` | `#ffffff` | Page background |
| `--color-surface` | `#f4f7f8` | Cards, sections |
| `--color-text` | `#1f2933` | Body text |
| `--color-text-muted` | `#52606d` | Secondary text |

- **Font:** `system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`. Base size 1rem (16px), line height 1.6. Headings use `clamp()` so they scale with the screen.
- **Spacing:** `--space-1` to `--space-9` = 4, 8, 12, 16, 24, 32, 48, 64, 96px. Every margin, padding and gap comes from this scale.
- **Corners:** `--radius-sm` 6px, `--radius-md` 10px, `--radius-lg` 16px.
- **Shadows:** soft and subtle, layered for depth; `--shadow-sm`, `--shadow-md`, `--shadow-lg`.
- **Motion:** `--duration-fast` 150ms, `--duration-base` 250ms, `--duration-slow` 500ms; `--ease-out` `cubic-bezier(0.22, 1, 0.36, 1)`, `--ease-in-out` `cubic-bezier(0.65, 0, 0.35, 1)`.
- **Theme:** light theme. Add a dark theme only when a story asks for it.
- **Design source:** when a story comes with a mockup, Figma file or reference, match it pixel for pixel: spacing, sizes, type, colours and alignment. Without one, design to this system so every screen looks like a polished product.

## Layout

- Mobile first. Breakpoints (min-width): 640px, 1024px, 1280px.
- Use Flexbox and Grid. No fixed widths that break small screens, and no sideways scrolling at 320px wide.
- Keep content in a centred container, max width about 1100px (1280px for wide application layouts), with side padding.
- Align to a consistent grid; equal spacing between equal things; clear visual hierarchy with one primary action per view.

## Accessibility (WCAG 2.2 AA)

- Semantic HTML: `header`, `nav`, `main`, `footer`; one `h1` per page; headings in order.
- `<html lang="en">`, a meaningful `<title>`, a meta description and the viewport meta tag on every page.
- Text contrast at least 4.5:1 (3:1 for large text and interface parts).
- Every image has alt text; decorative images use `alt=""`.
- Everything clickable works with the keyboard, has a visible focus style, and has a target of at least 24 by 24px.
- Use `<button>` for actions and `<a>` for navigation. Every form control has a label; errors are described in text and announced.
- Status messages and changing content use live regions.

## Animation

- Motion has a purpose: guide attention, give feedback, show what changed. Add it to entrances, hover and press states, opening and closing, and loading (skeletons, not spinners, for content).
- Animate only `transform` and `opacity`. Durations from the motion tokens (150 to 600ms), with `--ease-out` for entrances. Stagger lists by 40 to 80ms.
- Nothing flashes more than 3 times per second. No endless animations unless a story asks.
- Every animation has a `prefers-reduced-motion: reduce` version that removes or softens the movement.

## Performance

- Core Web Vitals on a mid-range phone: Largest Contentful Paint under 2.5s, Cumulative Layout Shift under 0.1, Interaction to Next Paint under 200ms.
- No unused CSS or JavaScript. In applications, split code by route and keep the first-load JavaScript small.
- Images: WebP, AVIF or SVG, with `width` and `height` set (or an aspect ratio), and `loading="lazy"` below the fold.
- No external requests (web fonts, CDNs, analytics, trackers) unless a story asks.

## Code style

- 2-space indentation, UTF-8, LF line endings, a final newline.
- HTML: lowercase tags, double quotes, no inline styles, no inline event handlers.
- CSS: class selectors in BEM style (`.hero`, `.hero__title`, `.hero--dark`) or CSS Modules in applications. No ID selectors for styling, no `!important`.
- JavaScript and TypeScript: `const` and `let`, no global variables, small functions with one job, early returns, no leftover `console.log`.
- TypeScript: `strict` mode, no `any`, types for props and API data.
- React: function components and hooks, props typed, state as local as possible, effects only for synchronising with the outside world, keys on lists, no prop drilling deeper than two levels (use context or composition).
- Comments only where the reason is not obvious.

## Security

- Never add secrets, keys, passwords or personal data to the repository. Configuration goes in environment variables, with a committed `.env.example`.
- Treat all input as untrusted: validate it, and never insert unescaped HTML (`innerHTML`, `dangerouslySetInnerHTML`).
- Links that open a new tab use `rel="noopener noreferrer"`.

## Git and pull requests

- Never commit to or push `main`. It is protected; all work goes through pull requests.
- Branch name: `tg-<ref>-<short-slug>`, for example `tg-2-welcome-page`. If the story's branch already exists, continue on it.
- Commit messages: `TG-<ref>: <what changed>`, for example `TG-2: Add fade-in animation to the title`. Small, logical commits.
- One pull request per story. Title: `TG-<ref>: <story title>`.
- Pull request description, with these headings:
  - **Summary:** what was built or changed, in two or three sentences
  - **Changes:** the files added or changed, one line each (grouped by folder when there are many)
  - **How to test:** which page to open (and, for an application, the commands to install, build and preview it) and what to check, written so a non-developer can follow it
  - **Checks:** the project checks and browser check that ran, and their results
  - **Open questions:** anything unclear, or "None"
- Update `README.md` when you add a page or change how the project works or is run.

## How to handle a ticket

1. Read the ticket, all its comments (the latest requirement analysis is the specification), and this file.
2. Look at the existing code before changing anything. Reuse existing components, styles, tokens and patterns.
3. Change only what the ticket asks. Do not refactor, rename or delete unrelated code.
4. If something is unclear or conflicts, pick the simplest reasonable option and list it under "Open questions". If the ticket cannot be done without an answer, stop and explain why.
5. Never add secrets, keys, passwords or personal data to the repository.

## Definition of done

- [ ] Every point of the specification is met, including every state (empty, loading, error, success)
- [ ] Matches the design source pixel for pixel, or the design system when there is none
- [ ] Works at 320px, 768px and 1280px wide, with no sideways scrolling
- [ ] The browser check passes: no console errors, no failed requests, no serious accessibility problems, and the screenshots look right
- [ ] Valid HTML; the accessibility rules above are met
- [ ] Every animation has a reduced-motion version
- [ ] Uses the design tokens and follows the code style
- [ ] For an application: `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` pass with no new warnings
- [ ] `README.md` and this file updated if needed
- [ ] Branch pushed and pull request opened or updated
