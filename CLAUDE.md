# White Turtle Web: project standards

Read this whole file before every task. Every change must follow it.

## About the project

The White Turtle website: a small, fast, accessible static site.
Work is requested in Taiga user stories. Each story is delivered as one pull request.

## Tech stack

- Plain HTML5, CSS and vanilla JavaScript. No build step.
- No frameworks or libraries unless the ticket asks for one. If a library would clearly help, suggest it under "Open questions" in the pull request instead of adding it.
- Every page must work as plain static files: opening `index.html` from a downloaded copy of the repository must work, with no server and no build step.

## Folder structure

```
/index.html          Home page
/<page>.html         Other pages: lowercase, hyphenated (about-us.html)
/css/styles.css      Global styles and design tokens
/css/<page>.css      Page-specific styles, only when needed
/js/main.js          Shared scripts
/js/<page>.js        Page-specific scripts, only when needed
/assets/images/      Images, optimized, with descriptive file names
/assets/icons/       SVG icons
```

Create a folder only when it is needed.

## Design system

Define every value as a CSS custom property in `:root` in `css/styles.css`, and reuse it. Never hard-code colors.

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
- **Spacing:** `--space-1` to `--space-9` = 4, 8, 12, 16, 24, 32, 48, 64, 96px.
- **Corners:** `--radius-sm` 6px, `--radius-md` 10px, `--radius-lg` 16px.
- **Shadows:** soft and subtle only.
- **Theme:** light theme. Add a dark theme only when a ticket asks for it.

## Layout

- Mobile first. Breakpoints (min-width): 640px, 1024px, 1280px.
- Use Flexbox and Grid. No fixed widths that break small screens, and no sideways scrolling at 320px wide.
- Keep content in a centered container, max width about 1100px, with side padding.

## Accessibility (WCAG 2.2 AA)

- Semantic HTML: `header`, `nav`, `main`, `footer`; one `h1` per page; headings in order.
- `<html lang="en">`, a meaningful `<title>`, a meta description and the viewport meta tag on every page.
- Text contrast at least 4.5:1 (3:1 for large text).
- Every image has alt text; decorative images use `alt=""`.
- Everything clickable works with the keyboard and shows a visible focus style.
- Use `<button>` for actions and `<a>` for navigation.

## Animation

- Prefer CSS transitions and `@keyframes` over JavaScript.
- Animate only `transform` and `opacity`. Duration 200 to 800ms, ease-out, subtle and purposeful.
- Nothing flashes more than 3 times per second. No endless animations unless the ticket asks.
- Every animation has a `prefers-reduced-motion: reduce` version that removes or softens the movement.

## Performance

- No unused CSS or JavaScript. Load scripts with `defer`. Do not use JavaScript modules (`type="module"`): they do not run when a page is opened directly from a file.
- Images: WebP, AVIF or SVG, with `width` and `height` set, and `loading="lazy"` below the fold.
- No external requests (web fonts, CDNs, analytics, trackers) unless the ticket asks.

## Code style

- 2-space indentation, UTF-8, LF line endings, a final newline.
- HTML: lowercase tags, double quotes, no inline styles, no inline event handlers.
- CSS: class selectors in BEM style (`.hero`, `.hero__title`, `.hero--dark`). No ID selectors for styling, no `!important`.
- JavaScript: `const` and `let`, no global variables, small functions, no leftover `console.log`.
- Comments only where the reason is not obvious.

## Git and pull requests

- Never commit to or push `main`. It is protected; all work goes through pull requests.
- Branch name: `tg-<ref>-<short-slug>`, for example `tg-2-welcome-page`. If the story's branch already exists, continue on it.
- Commit messages: `TG-<ref>: <what changed>`, for example `TG-2: Add fade-in animation to the title`. Small, logical commits.
- One pull request per story. Title: `TG-<ref>: <story title>`.
- Pull request description, with these headings:
  - **Summary:** what was built or changed, in two or three sentences
  - **Changes:** the files added or changed, one line each
  - **How to test:** which page to open and what to check, written so a non-developer can follow it
  - **Open questions:** anything unclear, or "None"
- Update `README.md` when you add a page or change how the project works.

## How to handle a ticket

1. Read the ticket, all its comments, and this file.
2. Look at the existing code before changing anything. Reuse existing styles, tokens and patterns.
3. Change only what the ticket asks. Do not refactor, rename or delete unrelated code.
4. If something is unclear or conflicts, pick the simplest reasonable option and list it under "Open questions". If the ticket cannot be done without an answer, stop and explain why.
5. Never add secrets, keys, passwords or personal data to the repository.

## Definition of done

- [ ] Every point the ticket asks for is met
- [ ] Works at 320px, 768px and 1280px wide
- [ ] No errors in the browser console
- [ ] Valid HTML; the accessibility rules above are met
- [ ] Every animation has a reduced-motion version
- [ ] Uses the design tokens and follows the code style
- [ ] `README.md` updated if needed
- [ ] Branch pushed and pull request opened or updated
