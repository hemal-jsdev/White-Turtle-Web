# White-Turtle-Web

The White Turtle website. It has no pages yet: the first stories will build it.

Work is requested as Taiga user stories and delivered as pull requests by the White Turtle agent. `CLAUDE.md` holds the project's standards (stack, design system, accessibility, animation, performance and code style) and how the stack may change.

## Checks

Every pull request, and every push to `main`, runs CI (`.github/workflows/ci.yml`):

- **HTML is valid:** every page passes [html-validate](https://html-validate.org) with its recommended rules (`.htmlvalidate.json`).
- **Pages follow the site conventions:** the checks in the workflow file.

The agent's code review waits for CI, and a check that the change broke is sent back to the agent to fix.

## Pages

- `sign-in.html`: the Kosal ERP Sign in screen (mobile number and password, eight demo role tiles, wrong-credentials state). Sign-in is simulated in the browser: the demo mobile numbers shown on the tiles work with the password `kosal123`. Styles are in `css/sign-in.css`, the script in `js/sign-in.js`, and the Inter font is bundled in `assets/fonts/`. Open the file directly in a browser; no server is needed.
