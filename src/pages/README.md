# src/pages

One component per route. The routes are declared in `src/App.jsx`.

| File | Route | Content |
| --- | --- | --- |
| `Home.jsx` | `/` | Hero with the 3D scene and terminal, stats, two cards from each track, principles, public projects with a live link, contact prompt |
| `WorkIndex.jsx` | `/work` | All eight case studies, grouped into DevOps and FinOps |
| `CaseStudy.jsx` | `/work/:slug` | One case study, found by `slug` in `content/work.js`. Unknown slugs show the not-found page. |
| `Projects.jsx` | `/projects` | Every public project, with filters from `content/projects.js` |
| `Experience.jsx` | `/experience` | Role split into DevOps and FinOps, certifications in progress and earned, skills, education |
| `Contact.jsx` | `/contact` | Contact form, direct links, and a confirmation after `?sent=1` |
| `NotFound.jsx` | `*` | Fallback for unknown paths |

Every page calls `usePage(title, description)` from `src/usePage.js` to set its title and meta description. Page text comes from `src/content`, so most wording changes belong there rather than here.

To add a page, create the component here, add a lazy import and a `<Route>` in `App.jsx`, and add it to `nav` in `content/profile.js` if it belongs in the header.
