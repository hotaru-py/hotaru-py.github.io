// live sites, projects and gallery pictures from siteContent.js, shaped alike so one
// explorer and one file viewer handle them all

import minitureShot from "../assets/work-miniture.webp";
import tccShot from "../assets/work-tcc.webp";
import inventeShot from "../assets/work-invente.webp";
import instinctsShot from "../assets/work-instincts.webp";
import minihacksShot from "../assets/work-minihacks.webp";
import wonderlandShot from "../assets/work-404.webp";
import { liveWork, projects, gallery } from "./siteContent.js";
import { placeholderArt } from "./placeholderArt.js";
import FileViewer from "../Components/FileViewer.svelte";

// screenshot for each live site, by its id in siteContent.js
const shots = {
  minihacks: minihacksShot,
  miniture: minitureShot,
  invente: inventeShot,
  instincts: instinctsShot,
  tcc: tccShot,
  "404": wonderlandShot,
};

export const workShots = Object.values(shots);

// ink line icons in the desktop's style; shaded areas use the #halftone pattern that
// Desktop.svelte defines. used for the taskbar buttons and the repo file thumbnails.
export const FILE_ICONS = {
  folder: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" fill="url(#halftone)" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 10h20v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" style="fill: var(--color-paper)" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  // p5.rain: a canvas of rain cells at different sizes, like its Breathe style
  rain: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="2.5" y="2.5" width="19" height="19" rx="3" style="fill: var(--color-paper)" stroke="currentColor" stroke-width="2"/><rect x="6" y="6" width="3" height="3" fill="currentColor"/><rect x="11" y="6.5" width="2" height="2" fill="currentColor"/><rect x="14.5" y="5.5" width="4" height="4" fill="url(#halftone)" stroke="currentColor" stroke-width="1"/><rect x="6.5" y="11" width="2" height="2" fill="currentColor"/><rect x="10" y="10" width="4" height="4" fill="currentColor"/><rect x="15.5" y="11" width="2" height="2" fill="currentColor"/><rect x="5.5" y="14.5" width="4" height="4" fill="url(#halftone)" stroke="currentColor" stroke-width="1"/><rect x="11" y="15.5" width="2" height="2" fill="currentColor"/><rect x="15" y="15" width="3" height="3" fill="currentColor"/></svg>`,
  live: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="2.5" y="4" width="19" height="16" rx="2" style="fill: var(--color-paper)" stroke="currentColor" stroke-width="2"/><path d="M2.5 16.5l5-5 4 4 3-3 7 7" fill="url(#halftone)" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="8.5" r="1.5" fill="currentColor"/></svg>`,
  project: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z" style="fill: var(--color-paper)" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 2.5V8h5.5z" fill="url(#halftone)" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 12.5l-2.5 2.5 2.5 2.5M14 12.5l2.5 2.5-2.5 2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

function slug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// a file's `key` is unique and doubles as its viewer window's id
export const liveFiles = liveWork.map((site) => ({
  key: `live-${site.id}`,
  kind: "live",
  typeLabel: "Live website",
  linkText: "Visit website",
  alt: `Screenshot of the ${site.name} website`,
  name: site.name,
  fileName: `${site.id}.webp`,
  description: site.description,
  url: site.url,
  linkLabel: site.domain,
  image: shots[site.id],
  pinned: site.pinned,
}));

export const projectFiles = projects.map((project) => ({
  key: `project-${slug(project.name)}`,
  kind: "project",
  typeLabel: project.type ?? "Personal project",
  linkText: "View project",
  name: project.name,
  fileName: `${slug(project.name)}.repo`,
  description: project.description,
  url: project.link,
  linkLabel: project.link.replace(/^https:\/\/(www\.)?/, ""),
  site: project.live,
  siteLabel: project.live
    ? project.live.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
    : undefined,
  image: project.shot ? shots[project.shot] : undefined,
  stars: project.stars,
  demo: project.demo,
  icon: project.demo ? FILE_ICONS.rain : undefined,
  pinned: project.pinned,
  collaborators: project.collaborators,
}));

// the gallery's pictures as files. a `link` opens like a project's (an external button);
// `open` links elsewhere on the site
export const galleryFiles = gallery.map((item) => ({
  key: `gallery-${item.id}`,
  kind: "gallery",
  typeLabel: item.type,
  name: item.title,
  fileName: item.image?.split("/").pop() ?? `${item.id}.png`,
  description: item.description,
  date: item.date,
  madeFor: item.madeFor,
  collaborators: item.collaborators,
  image: item.image ?? placeholderArt(item.id, item.title),
  alt: item.alt ?? item.title,
  icon: FILE_ICONS.live,
  url: item.link,
  linkText: "View work",
  linkLabel: item.link
    ? item.link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
    : undefined,
  open: item.open,
  openLabel: item.openLabel,
}));

/** whether the gallery has anything to show: its app and widget appear once it does */
export const hasGallery = galleryFiles.length > 0;

/** any file by its key: a live site, project or gallery picture */
export function findFile(key) {
  return [...liveFiles, ...projectFiles, ...galleryFiles].find((f) => f.key === key);
}

// openWindow() args for a file, so the explorer and widgets all open the same window
export function fileWindow(file) {
  return {
    id: file.key,
    title: file.name,
    icon: file.icon ?? FILE_ICONS[file.kind],
    component: FileViewer,
    props: { file },
    // demos get more room for the artwork next to the details panel
    size: file.demo ? { width: 980, height: 600 } : { width: 820, height: 500 },
  };
}
