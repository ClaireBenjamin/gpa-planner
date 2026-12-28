# GPA Planner

A clean, responsive GPA planner built with HTML, CSS and vanilla JavaScript. Track courses, see your credit-weighted GPA update instantly, and keep your list saved in your browser. Includes a custom SVG logo and favicon.

## Features

- Add courses with a name, credit hours and letter grade
- Calculate a weighted GPA on a 4.00 scale
- Remove a course or clear the full list
- Automatically save courses in browser storage
- Responsive layout with reduced-motion support
- No backend, build tools or external assets required

## GPA scale

Each letter grade maps to grade points in `script.js` (for example, `A = 4.0`, `B = 3.0`, `F = 0`). The weighted GPA is calculated as:

```text
sum(credits × grade points) / sum(credits)
```

Adjust the `points` map in `script.js` if your institution uses a different scale.

## Run locally

Open `index.html` in a modern browser. No build step or server is required.

## Publish with GitHub Pages

1. Push the project files to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, then choose `main` and `/ (root)`.
4. Save and open the published URL shown on the Pages settings screen.

## Privacy

Course data is saved in local browser storage on the current device. It is not sent to a server or synced between browsers/devices. Clearing the browser's site data removes the saved list.

## Project files

- `index.html` — page structure and metadata
- `style.css` — responsive theme, layout and animations
- `script.js` — GPA calculation and local persistence
- `logo.svg` — header logo
- `favicon.svg` — browser tab icon
