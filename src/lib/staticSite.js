// build-time head tags, no-JS copy, llms.txt, robots.txt and sitemap from siteContent.js
// (blog posts left out). runs in Node via vite.config.js, so no browser APIs

import {
  site,
  about,
  experience,
  activities,
  gallery,
  skillCategories,
  liveWork,
  pinnedFirst,
  githubProfile,
  projects,
  bookmarks,
  plain,
  starLabel,
  schoolName,
} from "./siteContent.js";

/** names, the ones with a url as links: "A, B" */
const peopleHtml = (people) =>
  people.map((p) => (p.url ? linkHtml(p.url, p.name) : esc(p.name))).join(", ");

/** "2026-11-17" as "Nov 17, 2026", "2025-04" as "Apr 2025" (this file doesn't import the
 * blog's own formatter) */
const niceDate = (iso) => {
  const monthOnly = /^\d{4}-\d{2}$/.test(iso);
  return new Date(monthOnly ? iso + "-01T00:00:00" : iso + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    ...(monthOnly ? {} : { day: "numeric" }),
    year: "numeric",
  });
};

const OG_IMAGE = "og-image.jpg";
const SITE_NAME = "hotaru's PC";

const absolute = (path) => new URL(path, site.url).href;
const simpleModeUrl = absolute("?mode=simple");

/** escapes text for HTML content and attribute values */
function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** **emphasis** to <strong>, with everything else escaped */
function richHtml(text) {
  return text
    .split("**")
    .map((part, i) => (i % 2 ? `<strong>${esc(part)}</strong>` : esc(part)))
    .join("");
}

function linkHtml(url, label) {
  const external = /^https?:/.test(url);
  const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
  return `[ <a href="${esc(url)}"${attrs}>${esc(label)}</a> ]`;
}

// --------------------------------------------------------------------------- <head>

function structuredData() {
  const sameAs = bookmarks
    .map((b) => b.url)
    .filter((url) => url.startsWith("http"));
  const email = bookmarks.find((b) => b.url.startsWith("mailto:"))?.url;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}#person`,
        name: site.name,
        alternateName: site.handle,
        url: site.url,
        jobTitle: site.jobTitle,
        ...(email && { email }),
        sameAs,
        alumniOf: about.education.map((entry) => ({
          "@type": entry.type,
          name: entry.school,
        })),
        knowsAbout: skillCategories.flatMap((c) => c.items),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}#website`,
        url: site.url,
        name: SITE_NAME,
        description: site.description,
        inLanguage: "en",
        author: { "@id": `${site.url}#person` },
      },
    ],
  };
}

export function renderHeadTags() {
  const image = absolute(OG_IMAGE);
  const imageAlt = `${site.name}: ${about.tldr.replace(/^tl;dr:\s*/i, "")}`;
  // "<" escaped so the JSON can never close the script tag early
  const jsonLd = JSON.stringify(structuredData()).replaceAll("<", "\\u003c");
  return [
    `<title>${esc(site.title)}</title>`,
    `<meta name="description" content="${esc(site.description)}" />`,
    `<meta name="author" content="${esc(site.name)}" />`,
    `<link rel="canonical" href="${esc(site.url)}" />`,
    `<link rel="alternate" type="text/plain" href="/llms.txt" title="Plain-text summary for AI agents (llms.txt)" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:title" content="${esc(site.title)}" />`,
    `<meta property="og:description" content="${esc(site.description)}" />`,
    `<meta property="og:url" content="${esc(site.url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(site.title)}" />`,
    `<meta name="twitter:description" content="${esc(site.description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
    // not the hidden attribute: Tailwind's reset forces that with a layered !important,
    // which the <noscript> override in renderStaticPage() could never beat
    `<style>#static-content { display: none; }</style>`,
  ].join("\n    ");
}

// ------------------------------------------------------- Plain-HTML copy of the content

export function renderStaticPage() {
  const li = (html) => `<li>${html}</li>`;
  const html = [
    `<header>`,
    `<h1>${esc(site.name)} (${esc(about.realName)})</h1>`,
    `<p>${esc(site.jobTitle)}</p>`,
    `</header>`,

    `<section><h2>About</h2>`,
    `<p>${esc(about.greeting)} (${esc(about.pronouns)})</p>`,
    `<p><strong>${esc(about.tldr)}</strong></p>`,
    ...about.intro.map((p) => `<p>${esc(p)}</p>`),
    `<ul>${about.interests.map((item) => li(richHtml(item))).join("")}</ul>`,
    `<h3>Education</h3>`,
    `<ul>`,
    ...about.education.map((entry) =>
      li(
        `<strong>${esc(schoolName(entry))}</strong>${entry.lines.map((line) => `<br />${esc(line)}`).join("")}`,
      ),
    ),
    `</ul>`,
    `</section>`,

    `<section><h2>Experience</h2><ul>`,
    ...experience.map((job) =>
      li(
        `<strong>${esc(job.role)}</strong><br />${job.url ? linkHtml(job.url, job.company) : esc(job.company)} (${esc(job.period)})${job.description ? `<br />${esc(job.description)}` : ""}`,
      ),
    ),
    `</ul><h3>Clubs &amp; Activities</h3><ul>`,
    ...activities.map((club) =>
      li(
        `${club.url ? linkHtml(club.url, club.org) : `<strong>${esc(club.org)}</strong>`}${club.roles.map((r) => `<br />${esc(r.role)}${r.period ? ` (${esc(r.period)})` : ""}${r.description ? `<br />${esc(r.description)}` : ""}`).join("")}`,
      ),
    ),
    `</ul></section>`,

    `<section><h2>Skills</h2>`,
    ...skillCategories.map(
      (c) => `<h3>${esc(c.name)}</h3><p>${c.items.map(esc).join(" · ")}</p>`,
    ),
    `</section>`,

    `<section><h2>Projects</h2>`,
    `<h3>Live Work</h3><ul>`,
    ...pinnedFirst(liveWork).map((w) =>
      li(
        `<strong>${esc(w.name)}</strong>: ${esc(w.description)}<br />${linkHtml(w.url, w.domain)}`,
      ),
    ),
    `</ul><h3>Personal Projects</h3><ul>`,
    ...pinnedFirst(projects).map((p) => {
      const stars = p.stars
        ? `<br />★ ${esc(starLabel(p.stars.fallback))}`
        : "";
      return li(
        `<strong>${esc(p.name)}</strong>${p.type ? ` (${esc(p.type)})` : ""}: ${esc(p.description)}${p.collaborators?.length ? ` (with ${peopleHtml(p.collaborators)})` : ""}${stars}<br />${linkHtml(p.link, "View on GitHub")}${p.live ? ` · ${linkHtml(p.live, "Visit website")}` : ""}`,
      );
    }),
    `</ul><p>More on ${linkHtml(githubProfile, "GitHub")}</p>`,
    `</section>`,

    // gallery: only once it has work in it
    ...(gallery.length
      ? [
          `<section><h2>Gallery</h2>`,
          `<ul>${gallery.map((item) => li(`<strong>${esc(item.title)}</strong>${item.type ? ` (${esc(item.type)})` : ""}${item.description ? `: ${esc(item.description)}` : ""}${item.madeFor ? ` (made for ${esc(item.madeFor)})` : ""}${item.date ? ` (${esc(niceDate(item.date))})` : ""}${item.collaborators?.length ? ` (with ${peopleHtml(item.collaborators)})` : ""}${item.link ? `<br />${linkHtml(item.link, "View work")}` : ""}`)).join("")}</ul>`,
          `</section>`,
        ]
      : []),

    `<section><h2>Links</h2><ul>`,
    ...bookmarks.map((b) => li(linkHtml(b.url, b.name))),
    `</ul></section>`,
  ].join("\n");

  // hidden once JS runs, a plain mono page without it. no section ids: they'd catch
  // Simple Mode's in-page links
  return `<div id="static-content">
${html}
</div>
    <noscript><style>
      html, body { height: auto !important; overflow: auto !important; background: #f1f1da; }
      #static-content { display: block !important; max-width: 72ch; margin: 0 auto; padding: 48px 20px;
        font: 15px/1.7 "Geist Mono", ui-monospace, Menlo, Consolas, monospace; color: #132310; }
      #static-content h2 { margin-top: 40px; }
      #static-content h1 { font-size: 22px; font-weight: 700; }
      #static-content h2 { font-size: 18px; font-weight: 700; }
      #static-content h3 { font-size: 15px; font-weight: 700; margin-top: 24px; }
      #static-content p, #static-content ul { margin-top: 12px; }
      #static-content li { padding-left: 2ch; text-indent: -2ch; margin-top: 6px; }
      #static-content li::before { content: "- "; color: #4b732b; }
      #static-content a { color: inherit; font-weight: 700; }
    </style></noscript>`;
}

// ------------------------------------------------------------------------ /llms.txt
// format: https://llmstxt.org

export function renderLlmsTxt() {
  const lines = [
    `# ${site.name} (${about.realName})`,
    "",
    `> ${site.description}`,
    "",
    about.tldr,
    "",
    `This site (${site.url}) is an interactive, desktop-style portfolio that needs JavaScript. A plain-text version of the same content is at ${simpleModeUrl}, and everything is summarised below.`,
    "",
    "## About",
    "",
    ...about.intro.slice(0, -1).flatMap((p) => [p, ""]),
    ...about.education.map(
      (entry) => `- Education: ${schoolName(entry)}, ${entry.lines.join("; ")}`,
    ),
    `- Pronouns: ${about.pronouns}`,
    "",
    "Outside of work:",
    "",
    ...about.interests.map((item) => `- ${plain(item)}`),
    "",
    "## Experience",
    "",
    ...experience.map(
      (job) =>
        `- ${job.url ? `[${job.company}](${job.url})` : job.company}: ${job.role}, ${job.period}${job.description ? `. ${job.description}` : ""}`,
    ),
    "",
    "## Clubs and activities",
    "",
    ...activities.map(
      (club) =>
        `- ${club.org}: ${club.roles.map((r) => `${r.role}${r.period ? ` (${r.period})` : ""}`).join("; ")}${club.url ? ` (${club.url})` : ""}`,
    ),
    "",
    "## Skills",
    "",
    ...skillCategories.map((c) => `- ${c.name}: ${c.items.join(", ")}`),
    "",
    "## Live Work",
    "",
    ...pinnedFirst(liveWork).map((w) => `- [${w.name}](${w.url}): ${w.description}`),
    "",
    "## Personal Projects",
    "",
    ...pinnedFirst(projects).map((p) => {
      const stars = p.stars ? ` (${starLabel(p.stars.fallback)})` : "";
      return `- [${p.name}](${p.link})${p.type ? ` (${p.type})` : ""}${p.live ? ` ([live site](${p.live}))` : ""}: ${p.description}${p.collaborators?.length ? ` (with ${p.collaborators.map((c) => (c.url ? `[${c.name}](${c.url})` : c.name)).join(", ")})` : ""}${stars}`;
    }),
    `- [More on GitHub](${githubProfile})`,
    "",
    ...(gallery.length
      ? [
          "## Gallery",
          "",
          ...gallery.map(
            (item) =>
              `- ${item.title}${item.type ? ` (${item.type})` : ""}${item.madeFor ? ` (made for ${item.madeFor})` : ""}${item.date ? ` (${niceDate(item.date)})` : ""}${item.collaborators?.length ? ` (with ${item.collaborators.map((p) => (p.url ? `[${p.name}](${p.url})` : p.name)).join(", ")})` : ""}${item.description ? `. ${item.description}` : ""}${item.link ? ` — ${item.link}` : ""}`,
          ),
          "",
        ]
      : []),
    "## Contact and profiles",
    "",
    ...bookmarks.map((b) => `- [${b.name}](${b.url})`),
    "",
    "## Optional",
    "",
    `- [Plain-text version of the site](${simpleModeUrl}): the same content without the desktop interface`,
    "",
  ];
  return lines.join("\n");
}

// ---------------------------------------------------------- /robots.txt, /sitemap.xml

export function renderRobotsTxt() {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    "# Plain-text summary of this site for AI agents and LLMs (https://llmstxt.org):",
    `# ${absolute("llms.txt")}`,
    "",
    `Sitemap: ${absolute("sitemap.xml")}`,
    "",
  ].join("\n");
}

/** @param {Date} builtAt */
export function renderSitemap(builtAt) {
  const lastmod = builtAt.toISOString().slice(0, 10);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${esc(site.url)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>
</urlset>
`;
}
