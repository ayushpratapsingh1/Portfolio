# src/content

All the text on the site lives here as plain JavaScript data. Changing a file here updates every page that uses it.

| File | Exports | Shown on |
| --- | --- | --- |
| `profile.js` | `profile` (name, role, email, phone, links, resume, Web3Forms key), `nav` | Header, footer, contact, home |
| `work.js` | `tracks` (DevOps, FinOps), `work` (eight case studies) | Home, `/work`, `/work/:slug` |
| `projects.js` | `projects`, `filters` | Home (projects with a live link), `/projects` |
| `experience.js` | `experience`, `skills`, `education`, `certificates`, `upcoming`, `principles`, `ticker` | `/experience`, home, footer |
| `seo.js` | `siteUrl`, `pages` (title and description per route), `caseStudyMeta` | Browser tab, search results, link previews |

## Adding a case study

Add an object to `work` in `work.js`:

```js
{
  slug: "my-case-study",        // becomes /work/my-case-study
  index: "09",
  track: "DevOps",              // "DevOps" or "FinOps", must match a track id
  area: "Short label",
  title: "One line about the outcome",
  summary: "Two sentences for the card.",
  status: "Private",
  state: "In production",       // shown as the status line on the card
  problem: "...",
  built: "...",
  shipping: "...",
  open: "",                     // what is still unfinished; leave empty if nothing
  stack: ["Terraform", "EKS"],  // names with an icon in TechIcon.jsx get one
}
```

Keep the two tracks the same size so the home page stays balanced.

## Certifications

- `certificates` lists earned certificates, each with a link to proof.
- `upcoming` lists certifications in progress. `status` is the pill on the card, `short` is the label used in the footer, and `logo` is a name from `components/TechIcon.jsx`.

When an upcoming certification is earned, move it from `upcoming` to `certificates` and add the link.

## What not to put here

These files are published. Leave out internal account IDs, customer names, tenant IDs, internal product names, spend figures, and the work email.
