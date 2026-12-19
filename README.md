# HIEP Website

A lightweight HTML/CSS/vanilla-JavaScript website for the High Impact Ethics and Problem Solving Club.

## Files
- `index.html` — page structure and content sections
- `styles.css` — responsive styling
- `script.js` — admin interface and browser-local content storage
- `assets/hiep-logo.webp` — supplied HIEP logo

## Admin password
The current demo password is `HIEP2026`. Change `ADMIN_PASSWORD` near the top of `script.js` if desired.

## Important limitation (read before publishing)
As requested, this prototype uses one hardcoded shared password in JavaScript. Anyone can inspect the public source and discover it. It is only a convenience gate, not authentication.

Also, edits and uploaded files are saved in the current browser's `localStorage`. They persist in that browser, but **do not sync to the public website or to other leadership members' browsers**. Export content backup downloads a JSON backup. To make shared edits appear to every visitor, the site needs a small hosted data/file service or a Git-backed CMS. A static GitHub Pages site cannot accept public writes to its own files just through browser JavaScript.

## Publish
Upload the contents of this folder to a GitHub repository and enable GitHub Pages. Keep `index.html`, `styles.css`, `script.js`, and `assets/` together at the site root.
