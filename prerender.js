import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { experience, skills } from "./src/content/experience.js";
import { nav, profile } from "./src/content/profile.js";
import { projects } from "./src/content/projects.js";
import { caseStudyMeta, pages, siteUrl } from "./src/content/seo.js";
import { tracks, work } from "./src/content/work.js";

const esc = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;

const navHtml = `<nav>${[{ to: "/", label: "Home" }, ...nav].map((item) => link(item.to, item.label)).join(" ")}</nav>`;
const workLinks = (items) => list(items.map((item) => `${link(`/work/${item.slug}`, item.title)}: ${esc(item.summary)}`));

function body(path) {
  if (path === "/") {
    return `<h1>${esc(profile.name)}, ${esc(profile.role)}</h1>
<p>${esc(pages["/"].description)}</p>
<h2>Case studies</h2>${workLinks(work)}
<h2>Skills</h2>${list(skills.map((group) => `${esc(group.title)}: ${esc(group.items.join(", "))}`))}`;
  }
  if (path === "/work") {
    return `<h1>DevOps and FinOps case studies</h1>
<p>${esc(pages["/work"].description)}</p>
${tracks.map((track) => `<h2>${esc(track.id)}: ${esc(track.title)}</h2><p>${esc(track.blurb)}</p>${workLinks(work.filter((item) => item.track === track.id))}`).join("\n")}`;
  }
  if (path === "/projects") {
    return `<h1>Projects</h1>
<p>${esc(pages["/projects"].description)}</p>
${list(projects.map((project) => `<strong>${esc(project.title)}</strong> (${esc(project.stack)}): ${esc(project.summary)} ${link(project.source, "Source")}`))}`;
  }
  if (path === "/experience") {
    return `<h1>${esc(experience.title)}, ${esc(experience.org)}</h1>
<p>${esc(experience.when)}. ${esc(experience.intro)}</p>
${experience.groups.map((group) => `<h2>${esc(group.title)}</h2>${list(group.points.map(esc))}`).join("\n")}
<h2>Skills</h2>${list(skills.map((group) => `${esc(group.title)}: ${esc(group.items.join(", "))}`))}`;
  }
  if (path === "/contact") {
    return `<h1>Contact ${esc(profile.name)}</h1>
<p>${esc(pages["/contact"].description)}</p>
${list([link(`mailto:${profile.email}`, profile.email), link(profile.phoneHref, profile.phone), link(profile.linkedin, "LinkedIn"), link(profile.github, "GitHub")])}`;
  }
  const study = work.find((item) => `/work/${item.slug}` === path);
  if (study) {
    const sections = [
      ["The problem", study.problem],
      ["What I built", study.built],
      ["How it shipped", study.shipping],
      ["Still open", study.open],
    ].filter(([, text]) => text);
    return `<h1>${esc(study.title)}</h1>
<p>${esc(study.track)} · ${esc(study.area)} · ${esc(study.state)}</p>
<p>${esc(study.summary)}</p>
${sections.map(([heading, text]) => `<h2>${heading}</h2><p>${esc(text)}</p>`).join("\n")}
<p>Stack: ${esc(study.stack.join(", "))}</p>`;
  }
  return `<h1>Not found</h1><p>${esc(pages.notFound.description)}</p>`;
}

function render(shell, path, meta, noindex = false) {
  const url = siteUrl + path;
  const replace = (html, pattern, value) => {
    if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`);
    return html.replace(pattern, value);
  };
  let html = shell;
  html = replace(html, /<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = replace(html, /(<meta name="description" content=")[^"]*/, `$1${esc(meta.description)}`);
  html = replace(html, /(<link rel="canonical" href=")[^"]*/, `$1${url}`);
  html = replace(html, /(<meta property="og:url" content=")[^"]*/, `$1${url}`);
  html = replace(html, /(<meta property="og:title" content=")[^"]*/, `$1${esc(meta.title)}`);
  html = replace(html, /(<meta property="og:description" content=")[^"]*/, `$1${esc(meta.description)}`);
  html = replace(html, /(<meta name="twitter:title" content=")[^"]*/, `$1${esc(meta.title)}`);
  html = replace(html, /(<meta name="twitter:description" content=")[^"]*/, `$1${esc(meta.description)}`);
  html = replace(html, /(<meta name="robots" content=")[^"]*/, `$1${noindex ? "noindex" : "index, follow"}`);
  html = replace(html, /<div id="root"><\/div>/, `<div id="root"><div class="prerender">${navHtml}\n<main>${body(path)}</main></div></div>`);
  return html;
}

export default function prerender() {
  let outDir = "dist";
  return {
    name: "prerender",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const shell = readFileSync(join(outDir, "index.html"), "utf8");
      const routes = [
        ...["/", "/work", "/projects", "/experience", "/contact"].map((path) => ({ path, meta: pages[path] })),
        ...work.map((study) => ({ path: `/work/${study.slug}`, meta: caseStudyMeta(study) })),
      ];

      const rewrites = [];
      rmSync(join(outDir, "_pages"), { recursive: true, force: true });
      for (const { path, meta } of routes) {
        const html = render(shell, path, meta);
        if (path === "/") {
          writeFileSync(join(outDir, "index.html"), html);
          continue;
        }
        const file = join(outDir, "_pages", `${path.slice(1)}.html`);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, html);
        rewrites.push(`${path}  /_pages${path}.html  200`);
      }
      writeFileSync(join(outDir, "404.html"), render(shell, "/404", pages.notFound, true));
      writeFileSync(join(outDir, "_redirects"), `${rewrites.join("\n")}\n/*  /404.html  404\n`);

      const today = new Date().toISOString().slice(0, 10);
      const urls = routes
        .map(({ path }) => `  <url><loc>${siteUrl}${path === "/" ? "/" : path}</loc><lastmod>${today}</lastmod></url>`)
        .join("\n");
      writeFileSync(
        join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
      writeFileSync(join(outDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
    },
  };
}
