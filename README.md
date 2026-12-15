# White-Turtle-Web

The White Turtle website. It has no pages yet: the first stories will build it.

Work is requested as Taiga user stories and delivered as pull requests by the White Turtle agent. `CLAUDE.md` holds the project's standards (stack, design system, accessibility, animation, performance and code style) and how the stack may change.

## Checks

Every pull request, and every push to `main`, runs CI (`.github/workflows/ci.yml`):

- **HTML is valid:** every page passes [html-validate](https://html-validate.org) with its recommended rules (`.htmlvalidate.json`).
- **Pages follow the site conventions:** the checks in the workflow file.

The agent's code review waits for CI, and a check that the change broke is sent back to the agent to fix.

## Pages

None yet.

## Reports

Build tools write generated report files into the `reports/` folder at the project root. These files are machine output, so Git ignores them through `.gitignore` and they must not be committed.
