# White-Turtle-Web

The White Turtle website. A static site: plain HTML, CSS and vanilla JavaScript, with no build step. Open any page from a downloaded copy of the repository in a browser.

Work is requested as Taiga user stories and delivered as pull requests by the White Turtle agent. `CLAUDE.md` holds the project's standards (stack, design system, accessibility, animation, performance and code style) and how the stack may change.

## Pages

- `contact.html`: contact form (name, email, message). It checks the fields in the browser; a valid send opens the visitor's email app with a `mailto:` link to `hello@whiteturtle.example` and shows a thank-you message. The address is a placeholder, kept in `js/contact.js` and in the page's fallback link.

## Shared files

- `css/styles.css`: design tokens, base styles, header and footer
- `css/contact.css`: styles for the contact page
- `js/contact.js`: form validation and the `mailto:` hand-off
