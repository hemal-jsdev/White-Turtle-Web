# White-Turtle-Web

The White Turtle website. It has no pages yet: the first stories will build it.

Work is requested as Taiga user stories and delivered as pull requests by the White Turtle agent. `CLAUDE.md` holds the project's standards (stack, design system, accessibility, animation, performance and code style) and how the stack may change.

## Checks

Every pull request, and every push to `main`, runs CI (`.github/workflows/ci.yml`):

- **HTML is valid:** every page passes [html-validate](https://html-validate.org) with its recommended rules (`.htmlvalidate.json`).
- **Pages follow the site conventions:** the checks in the workflow file.

The agent's code review waits for CI, and a check that the change broke is sent back to the agent to fix.

## Pages

- `sign-in.html`: the Kosal ERP Sign in screen (`css/sign-in.css`, `js/sign-in.js`). Sign-in is simulated in the browser: demo accounts use the password `kosal123`; any other combination shows "Wrong mobile number or password". Open the file directly in a browser to try it.
