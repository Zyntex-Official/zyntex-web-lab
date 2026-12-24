# Zyntex Clicker

A small client-side click counter built to practice DOM selection, event listeners, initial state rendering, and `localStorage` persistence with no backend or build step.

## Files

- `index.html` — Page structure (`h1.header`, `p.info`, `.clicks`, and `button.btn`).
- `style.css` — Deep-navy/cyan styling, tactile button states, and reduced-motion support.
- `app.js` — Loads saved click counts on startup, renders the current count immediately, and persists increments to `localStorage`.

## How to Run

- Open `index.html` directly in a browser, or run a local static server from the repo root (`python3 -m http.server`).

## AI & Learning Attribution

I built the core logic and wired up the DOM/persistence flow myself, with targeted AI help along the way:

- **JavaScript logic & debugging (mostly mine, hints used):** I wrote the `main()` setup, event listener, and `localStorage` flow. Earlier drafts hit a few bugs (wrong `localStorage` arguments, `NULL` casing, variable shadowing, and a missing assignment on `parseInt`), which I fixed after targeted hints. I also caught and fixed the initial render timing on my own so saved counts appear before the first click, then consolidated the DOM queries into a single shared spot.
- **CSS styling (AI-assisted polish):** The visual polish—gradient/dot-grid backdrop, focus/active states, and the tactile button styling—was heavily refined with AI suggestions rather than designed from scratch by me.

## Notes

- Stored locally in `localStorage` under the `"clicks"` key (per browser/origin, not synced across devices).
