# src

The application source. Vite bundles everything here into `dist/`.

| File | Role |
| --- | --- |
| `main.jsx` | Entry point. Loads the fonts and styles, and mounts the app over the prerendered HTML. |
| `App.jsx` | Route table. Home loads up front; every other page is lazy-loaded. |
| `motion.jsx` | `MotionProvider` and `useMotion`. Stores the Motion on/off choice in `localStorage` and adds `motion-off` to `<html>` when it is off. |
| `usePage.js` | Sets the title, meta description, canonical URL, robots, and link-preview tags for each page. |
| `styles.css` | Every style on the site: design tokens at the top, then layout, components, pages, and responsive rules at 1000px and 760px. |

| Folder | Contents |
| --- | --- |
| [`content/`](content/) | The text of the site, as plain data |
| [`pages/`](pages/) | One component per route |
| [`components/`](components/) | Shared building blocks |

## Conventions

- Colours come from the custom properties at the top of `styles.css`. Do not hard-code new colours in components.
- Anything that animates has to stop when `html.motion-off` is set. The global rule in `styles.css` handles CSS animation; framer-motion follows `MotionConfig` in `motion.jsx`.
- Links that leave the site go through `components/External.jsx`, so they open in a new tab safely.
