# White-Turtle-Web

The White Turtle website. It is a static site: plain HTML, CSS and JavaScript, with no build step.

Work is requested as Taiga user stories and delivered as pull requests by the White Turtle agent. `CLAUDE.md` holds the project's standards (stack, design system, accessibility, animation, performance and code style) and how the stack may change.

## Checks

Every pull request, and every push to `main`, runs CI (`.github/workflows/ci.yml`):

- **HTML is valid:** every page passes [html-validate](https://html-validate.org) with its recommended rules (`.htmlvalidate.json`).
- **Pages follow the site conventions:** the checks in the workflow file.

The agent's code review waits for CI, and a check that the change broke is sent back to the agent to fix.

## Pages

- `sign-in.html`: the Kosal ERP Sign in screen (brand panel, sign-in card, language switch). Open it directly in a browser. Sign in is not connected to a back end yet, and "Forgot password?" is a placeholder link until its own ticket exists.
