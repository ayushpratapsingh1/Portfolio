# src/components

Shared building blocks used by the pages.

| File | What it does |
| --- | --- |
| `Layout.jsx` | Page frame: loading screen, header with the logo and navigation, Motion button, page transitions, footer. |
| `Logo.jsx` | The terminal-prompt logo as an inline SVG. Takes `className` and an optional `title` for screen readers. |
| `Footer.jsx` | Closing line, copy-to-clipboard email, site and social links, current focus, live IST clock, back to top. |
| `Hero3D.jsx` | The three.js scene on the home page. Lazy-loaded, pauses when the tab is hidden, and follows the pointer. |
| `WorkTracks.jsx` | The DevOps and FinOps case-study grids. `limit` caps cards per track; `showStatus` adds the status line. |
| `TechIcon.jsx` | Technology and contact icons. Also exports `Tag`, an icon with a label, and `StackIcons`, an icon row for a comma-separated stack. |
| `fx.jsx` | Motion effects: `Reveal`, `SplitTitle`, `TiltCard`, `Magnetic`, `CountUp`, `Terminal`, `Marquee`. |
| `Skeletons.jsx` | Loading placeholders for pages, cards, and the 3D scene. |
| `ContactForm.jsx` | The Web3Forms contact form. |
| `External.jsx` | Link that opens in a new tab with `rel="noopener noreferrer"`. |

## Icons

`TechIcon.jsx` uses two sources:

- `brands` maps a name to a `simple-icons` logo. Import the icon at the top of the file and add the name.
- `generic` maps a name to one of the neutral glyphs in `glyphs` (cloud, data, key, pulse, and so on). Use these for products whose logos are not in simple-icons, such as AWS and Azure. Do not redraw their trademarks.

A name with no entry renders no icon, and `Tag` still shows the text.

## Logo

The letters in `Logo.jsx` are outlines taken from JetBrains Mono ExtraBold, so the logo does not depend on fonts loading. The gold cursor has the class `logo-cursor`; it blinks while motion is on and stays solid when it is off. `public/favicon.svg` is a heavier static copy for small sizes. After changing the logo, update the favicon and regenerate `public/og.png` and `public/apple-touch-icon.png` to match.
