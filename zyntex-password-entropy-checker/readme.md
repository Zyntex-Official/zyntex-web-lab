# Zyntex Password Entropy Checker

A local, client-side password entropy calculator built with HTML, CSS, and vanilla JavaScript. All calculations happen in the browser—no passwords are sent to a server or stored externally.

## Features

- Modular character pool detection (`CHAR_POOLS`) covering lowercase, uppercase, digits, and non-alphanumeric symbols (`/[^a-zA-Z0-9\s]/`, pool size 32)
- Zero-safe entropy calculation (`length * Math.log2(poolSize)`)
- Strength tiers (`weak`, `fair`, `good`, `strong`) mapped to a progress bar (`data-tier`) and accessible `aria-*` attributes
- Real-time updates on input, including clean reset on empty values

## Quick Start

No build step or dependencies required:

- Open `index.html` directly in a browser, or
- Serve this folder locally with a static server (for example, `python3 -m http.server`).

## AI & Learning Attribution

This is a hands-on learning build, not an AI-generated app—I worked through the logic, testing, and iteration myself while using occasional AI hints for specific syntax and edge cases:

- **Written mostly by me:** Core `CHAR_POOLS` loop, pool-size accumulation, entropy guards, and iterative testing/debugging.
- **Hint-assisted / adapted:** Initial ARIA attributes on the progress bar (`role="progressbar"`, `aria-valuenow`, `aria-live="polite"`), final `style.css` polish/tier rules, and the final DOM state-sync lines in `app.js`.

## Limitations & Notes

- Entropy math here is a rough estimate, not a full password policy check (no breach lists, dictionary checks, or repeated-pattern penalties).
- Built for learning and local experimentation.
