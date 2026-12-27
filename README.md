# XINGLABS personal site

XINGLABS combines a personal homepage in a rainy Tokyo night scene with the standalone Nightline experience.

Serve the repository with a static HTTP server to preview both pages. GitHub Pages publishes the directory as-is. There is no external CDN, analytics service, API or build step at deploy time.

- `index.html`: semantic content and navigation. No private projects or personal activity data.
- `styles.css`: responsive layout, visual system and reduced-motion styles.
- `app.js`: bounded canvas rain, pointer light, intersection reveals and a motion toggle. It pauses drawing when the tab is hidden and follows the system reduced-motion preference.
- `assets/tokyo-night.png`: AI-generated atmospheric illustration, supplied for this page.
- `assets/avatar.jpg`: the owner’s existing public GitHub avatar.
- `assets/{mark,eye,city}.svg`: original code-drawn decorative art.

## Project 002 · [夜行线 Nightline](https://xinglabs.github.io/nightline/)

A small 3D railway where a traveler can choose one of four views, set a focus timer and earn a printable ticket. The car and the passenger compartment were modeled in Blender. A bundled Three.js renderer draws the scene and a still-image fallback keeps the timer usable on other devices. The painted horizons and the environmental recordings were made with AI assistance.

All rendering, ticket generation and timer logic run in the browser. The optional sounds start muted. Plans and tickets stay in that browser’s storage and the site includes no analytics. Enabling offline travel registers a worker limited to `/nightline/` and stores only a fixed list of public assets. Removing those assets leaves the ticket collection intact.

- `nightline/index.html`, `ride.css`, `ride.js` and `media/` contain the playable experience.
- `nightline/app.webmanifest` and `shuttle.js` support a home-screen shortcut and opt-in offline access.
- `nightline/licenses/` contains notices for Three.js, DM Sans and Noto Serif SC.
