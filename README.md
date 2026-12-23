<p align="center">
  <img src="public/og.png" alt="Ayush Pratap Singh, DevOps and FinOps" width="760">
</p>

<h1 align="center">Ayush Pratap Singh</h1>

<p align="center">
  DevOps engineer. I keep a shared cloud platform running, and make it accountable for what it costs.
  <br>
  <a href="https://ayushpratapsingh.netlify.app/"><b>ayushpratapsingh.netlify.app</b></a>
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-0a0a0b?style=flat-square&logo=react&logoColor=cbb48a">
  <img alt="Vite 6" src="https://img.shields.io/badge/Vite-6-0a0a0b?style=flat-square&logo=vite&logoColor=cbb48a">
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-scene-0a0a0b?style=flat-square&logo=threedotjs&logoColor=cbb48a">
  <img alt="Netlify" src="https://img.shields.io/badge/Netlify-deployed-0a0a0b?style=flat-square&logo=netlify&logoColor=cbb48a">
</p>

---

## What the site covers

| Route | Page |
| --- | --- |
| `/` | Hero with a 3D scene, the two work tracks, principles, public projects |
| `/work` | Eight case studies, four DevOps and four FinOps |
| `/work/:slug` | One case study: the problem, what was built, how it shipped, what is still open |
| `/projects` | Public projects with filters, live links, and source links |
| `/experience` | Role, certifications (earned and in progress), skills, education |
| `/contact` | Contact form and direct links |

The case studies describe private production work, so they carry no internal names, account IDs, customers, or spend figures.

## Run it locally

Needs Node 20 or newer.

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # production build into dist/
npm run preview    # serve the build at http://127.0.0.1:4173
```

Open the site through Vite. Serving the folder with `python -m http.server`, or double-clicking `index.html`, shows a blank page because the browser cannot run the React source directly.

## Folder layout

```text
Portfolio/
├── index.html          page shell, SEO tags, link preview, structured data
├── netlify.toml        build command, publish folder, Node version
├── vite.config.js
├── prerender.js        build step: HTML per route, sitemap, robots, 404, Netlify rewrites
├── public/             files served as-is: favicon, app icon, link preview
└── src/
    ├── content/        all text on the site, as plain data
    ├── pages/          one component per route
    ├── components/     layout, logo, footer, 3D hero, icons, effects
    ├── App.jsx         routes
    ├── main.jsx        entry point and fonts
    ├── motion.jsx      the Motion on/off switch
    └── styles.css      every style on the site
```

Each folder under `src` has its own README with the details.

## Changing the content

Most edits happen in `src/content` and need no component changes:

- `profile.js` for name, role, email, phone, social links, resume link
- `work.js` for the eight case studies
- `projects.js` for the public projects
- `experience.js` for the role, certifications, skills, education, and principles
- `seo.js` for page titles and descriptions

## Design

| Token | Value | Used for |
| --- | --- | --- |
| `--bg` | `#0a0a0b` | page background |
| `--text` | `#f2efe8` | ivory text |
| `--accent` | `#cbb48a` | champagne accent, used sparingly |
| `--muted` | `#9a9a9f` | secondary text |
| `--dim` | `#6c6c72` | labels and metadata |

Type is Inter for text, Instrument Serif italic for the occasional emphasised word, and JetBrains Mono for labels and the terminal. All three are bundled through Fontsource, so the site makes no font requests to third parties.

The logo is a terminal prompt: a champagne `>`, `aps` in JetBrains Mono, and a block cursor. The letters are converted to outlines, so the logo looks the same without the fonts loaded. The header version blinks; `public/favicon.svg` is a heavier static copy made for small sizes.

Animation is on by default. Visitors can turn it off with the Motion button in the header, and the browser remembers the choice.

## Deploy

Netlify reads `netlify.toml`, so connecting the repository is enough:

- Build command: `npm run build`
- Publish directory: `dist`
- Node: 20

## Search engines

`npm run build` runs `prerender.js` after Vite. For every route, including each `/work/:slug`, it writes an HTML file with that page's title, description, canonical URL, and link-preview tags, plus the page text, so crawlers see real content before any JavaScript runs. The app then mounts over it. The same step writes:

- `dist/sitemap.xml` and `dist/robots.txt`
- `dist/_redirects`, which maps each route to its file and returns a real 404 status for anything else
- `dist/404.html`, marked `noindex`, which still loads the app

Titles and descriptions live in `src/content/seo.js`, and the person and site structured data is in `index.html`.

After deploying, submit `https://ayushpratapsingh.netlify.app/sitemap.xml` in Google Search Console and Bing Webmaster Tools.


## Contact form

The form posts to Web3Forms. The access key in `src/content/profile.js` is meant to be public; Web3Forms ties it to the inbox it delivers to.
