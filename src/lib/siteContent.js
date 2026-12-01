// everything the site says; every view and llms.txt is built from it. plain data only
// (vite.config.js reads it too). **double asterisks** mark emphasis, _underscores_ italics

export const site = {
  url: "https://www.byhotaru.com/",
  name: "hotaru",
  handle: "hotarumakes",
  title: "hotaru | i make stuff that looks good to me",
  description:
    "random infodump about the individual known as Prajesh (or) hotaru",
  jobTitle: "mix of a designer-developer",
};

// the copyright notice, shown at the bottom of Credits and in Simple Mode's footer. the end year
// is always the current one.
export const copyright = { holder: "Prajesh Raam / hotaru", since: 2024 };

/** "© 2024-2026 Prajesh Raam" */
export function copyrightLine(year = new Date().getFullYear()) {
  const years =
    year > copyright.since
      ? `${copyright.since}-${year}`
      : `${copyright.since}`;
  return ` © ${years} ${copyright.holder}`;
}

export const about = {
  greeting: "Hello, I'm hotaru (^_^)/",
  // shown under the greeting
  realName: "Prajesh Raam",
  pronouns: "he/him",
  // shown first, on its own line
  tldr: "tl;dr: I make stuff that looks good to me.",
  intro: [
    "Usually, I'm a frustrated consumer trying to fix things around me with my weird concoction of design, engineering and other skills, so they're usable and look good.",
    "Professionally, I'm a designer, engineer and artist, trying to understand how humans have interacted with technology in the past and present, and work on how we'll interact with technology in the near and far future.",
    "Other than these, I sometimes do the following (and a lot more, I just can't keep track of them):",
  ],
  // the list after the intro
  interests: [
    "Play the piano",
    "Random doodling",
    "Poke into electronics",
    "Watch Movies/TV/Anime",
    "Video games (old and new)",
    "Listen to music (playlist more diverse than a friend group in a college brochure)",
    "Play some tennis",
    "Can't think of anything else at this hour, will add more later",
  ],
  // most recent first. `board` is shown after the name ("School - CBSE"); `type` is the
  // schema.org kind of school, for search engines
  education: [
    {
      school: "Shiv Nadar University Chennai",
      type: "CollegeOrUniversity",
      lines: ["B.Tech Artificial Intelligence and Data Science (2023-2027)"],
    },
    {
      school: "Mahatma Global Gateway",
      board: "CBSE",
      type: "HighSchool",
      lines: ["Computer Science & Mathematics (2023)"],
    },
  ],
};

// most recent first; `url` is optional (freelancing has no company page).
// pictures and links, on a job, a club or a single role (all optional):
//   media: [{ image, alt, caption, open }]  2-3 pictures shown under the entry, without
//     expanding it. `image` is a path in public/ ("/experience/miniture-1.webp"); a click
//     opens it in the picture viewer, or `open` instead (a target, as below)
//   links: [{ label, open }]  buttons that open related things elsewhere on the site.
//     `open` is a target (see siteLinks.js): { file: "live-miniture" }, { post: "<id>" },
//     { app: "projects" } or { url: "https://..." }
export const experience = [
  {
    role: "Software Development Engineering Intern",
    company: "Miniture",
    url: "https://miniture.in",
    period: "March 2025 - February 2026",
    links: [{ label: "Project", open: { file: "live-miniture" } }],
    description:
      "Redesigned and built the company's storefront and mobile app, then used analytics to keep improving the updated storefront and apps after launch. Built internal tools that let non-engineers manage pages, data and marketing themselves.",
  },
  {
    role: "Web Development, UI/UX & Graphic Design",
    company: "Freelance (on and off)",
    period: "2020 - Present",
    description:
      "Take up a few projects here and there, whenever I'm free, not actively employed, and require a source of income.",
  },
];

// clubs, roles most recent first. a club's `url` and a role's `period` and `description`
// are optional; descriptions fold open under the role
export const activities = [
  {
    org: "SNUC Coding Club",
    roles: [
      {
        role: "Club Head",
        period: "Jul 2026 - Present",
        description:
          "Coordinate between verticals and manage overall club workflow across events, documentation of events and more buzzwords. Mostly play the mediator when there are disagreeing points of view on some plan.",
      },
      {
        role: "Core Member - Software Development Vertical",
        period: "Sep 2025 - Present",
        description:
          "Conducted workshops in Web Development and UI/UX, with a special focus on interactions and frontend. Work on projects and requirements across campus, and currently guide junior members through them.",
      },
      {
        role: "Founding Team Coordinator - Game Development & AR/VR Vertical",
        period: "Sep 2026 - Present",
        description:
          "Guiding a team of juniors in setting up the new vertical, doing the boring paperwork so the team can work on workshops, events and their roadmap.",
      },
      {
        role: "Founding Team Coordinator - PR & Marketing Vertical",
        period: "Aug 2026 - Present",
        description:
          "Set up a vertical with competent people to handle what this bunch of nerds struggles with — talking to people.",
      },
      {
        role: "Graphic Designer",
        period: "Oct 2023 - Aug 2025",
        description:
          "Started off with the now-defunct Design vertical, then moved on to the now-defunct META vertical, before just being a core member while making posters and assets for most of the club's events.",
      },
    ],
  },
  {
    org: "Aura - SNUC Design Club",
    roles: [
      {
        role: "Senior Core Member",
        period: "Jul 2026 - Present",
        description:
          "Making graphic designs, posters and web designs for events, while acting as a consultant/auditor for design work across web, graphics and assets for approaching people and teams. Mainly the UI/UX guy.",
      },
    ],
  },
  {
    org: "Cognition - The SNUC Quiz Club",
    roles: [
      {
        role: "Club Head",
        period: "May 2026 - Present",
        description:
          "Currently organizing quizzes across topics and mediums: in person, on stage and online. Setting up a (hopefully) self-sustaining quizzing culture on campus for the foreseeable future.",
      },
      {
        role: "Core Member",
        period: "Aug 2024 - May 2026",
        description:
          "Made questions. A lot of them. I mean, a lot. Sometimes till 2am. Highly recommended.",
      },
    ],
  },
  {
    org: "Team Edita",
    url: "https://www.editactf.tech",
    roles: [
      {
        role: "Founding member",
        period: "2023 - Present",
        description:
          "Joined a bunch of people I met on Discord to do CTFs, then organized a few with the Coding Club, and made a few projects and a lot of events before taking over as the now-Coding Club.",
      },
    ],
  },
  {
    org: "SSN-SNUC MUN Society",
    roles: [
      {
        role: "Under Secretary General - Tech",
        period: "2025 - 2026",
        description:
          "Led the technical development of things the conference used, while building some of the frontend and backend myself.",
      },
      {
        role: "General Administrator - Tech",
        period: "2024 - 2025",
        description:
          "Worked on the design and development of the website, working on most components and pages.",
      },
    ],
  },
  {
    org: "Team Delta",
    url: "https://www.linkedin.com/company/snucdelta/",
    roles: [
      {
        role: "Member",
        period: "Nov 2023 - May 2026",
        description:
          "Collective of programmers participating in various hackathons under the Delta banner.",
      },
    ],
  },
  {
    org: "University Work",
    roles: [
      {
        role: "Website Head, SSN-SNUC Invente '26",
        period: "Jul - Sep 2026",
        description:
          "Coordinated design, frontend and backend teams for the website and other technologies used across the technical festival, while building initial identity and a few pages and components in the website myself, with one of the best teams to work with (say hi if one of you is reading this).",
      },
      {
        role: "Frontend Developer & UI/UX Designer, University Faculty and Student Capstone Portal",
        period: "Oct 2026 - Present",
        description:
          "Absolutely hated the UI of the portal, so volunteered to replace it with a visually better, on-brand and significantly more usable interface with a design system implemented for future developers when scope creep happens.",
      },
      {
        role: "Conference Website Developer",
        period: "Feb 2026 - Present",
        description:
          "Developed and maintained websites for NCVPRIPG '26 GLOFeagles Challenge & ICACM '27.",
      },
      {
        role: "Web Designer & Developer, SSN-SNUC Instincts '26",
        period: "Jan - Mar 2026",
        description:
          "Designed and developed initial identity, components and pages for the university's annual cultural festival, as one of the lead designers and developers.",
      },
      {
        role: "Graphic Designer - Marketing, SNUC",
        period: "Sep 2023 - Mar 2024",
        description:
          "Worked on various on and off-campus marketing material, most notably assets for QuBiz & ProjectX '24, SNUC's premier national-level school competition series.",
      },
    ],
  },
  // (if anyone from the team is reading this, love y'all, best team)
];

// the Featured widget: `file` is a file key from Projects or Gallery (or give a `url`);
// `image` overrides its picture
export const featured = {
  label: "Featured",
  title: "User in Wonderland",
  blurb: "A 404 page you play through",
  file: "project-user-in-wonderland",
};

// shown at the bottom of the Gallery app and in Simple Mode's gallery
export const galleryNote =
  "only some work here, i'm trying to consolidate more, better work";

// the gallery: one list, oldest first (undated last). the Gallery app, its widget and Simple
// Mode's tab only appear once there is a picture. an item:
//   { id: "poster-1", title: "...", type: "Poster", madeFor: "...", date: "2026-11-17",
//     description: "...", image: "/gallery/poster-1.webp", alt: "...", link: "https://...",
//     collaborators: [{ name: "...", url: "https://..." }, { name: "..." }],
//     open: { post: "..." } }
// `image` is a path in public/gallery (an item without one gets a placeholder drawn from
// its id); `type` is what kind of piece it is, shown in its details; `madeFor` (who or what
// it was made for), `date` (YYYY-MM-DD, or YYYY-MM for just a month), `description`, `alt`,
// `link` (an external page with the work), `collaborators` (who it was made with; a `url`
// makes the name a link) and `open` with its button's `openLabel` (a link elsewhere on the
// site, see siteLinks.js) are optional
export const gallery = [
  {
    id: "art2",
    title: "Havana",
    type: "Art",
    madeFor: "SSN-SNUC Instincts '24 - Designathon",
    date: "2024-03-09",
    description:
      "Poster made for Designathon, for the prompt \"In the vibrant streets of Havana, a talented street musician dreams of making it big in the music industry. When he crosses paths with a fiery salsa dancer, their passion ignites a musical revolution that captivates the hearts of millions. With infectious rhythms and electrifying performances, this toe-tapping musical extravaganza will have audiences dancing in their seats and singing along to the unforgettable tunes.\"",
    image: "/gallery/art2.webp",
  },
  {
    id: "graphic3",
    title: "MyGO!!!",
    type: "Graphic design",
    date: "2025-04",
    description:
      "MyGO!!!!! graphic element made for a dropped project",
    image: "/gallery/graphic3.webp",
  },
  {
    id: "ui1",
    title: "Miniverse (Preview)",
    type: "UI/UX design",
    madeFor: "Miniture",
    date: "2025-06",
    description:
      "Preview of some of the early concepts for the Miniverse app, a redesign undertaking I worked on at Miniture",
    image: "/gallery/ui1.webp",
  },
  {
    id: "art3",
    title: "Sanketsu-shoujo Sayuri",
    type: "Art",
    madeFor: "Fanart for Sayuri",
    date: "2025-09-20",
    description:
      "Fanart in remembrance of Japanese singer-songwriter Sayuri",
    image: "/gallery/art3.webp",
  },
  {
    id: "poster3",
    title: "QuizFlix 2025",
    type: "Poster",
    madeFor: "Cognition - SNUC Quiz Club",
    date: "2025-10-10",
    description:
      "Netflix UI-like poster for the \"QuizFlix\" Quiz",
    image: "/gallery/poster3.webp",
  },
  // hidden for now (uncomment to bring it back):
  // {
  //   id: "poster2",
  //   title: "Silk Fiction",
  //   type: "Poster",
  //   madeFor: "Cognition - SNUC Quiz Club & Q Factorial - SSN Quiz Club",
  //   date: "2026-02",
  //   description:
  //     "Retro poster made for the \"Silk Fiction\" Quiz",
  //   image: "/gallery/poster2.webp",
  // },
  {
    id: "art1",
    title: "Brand New Day",
    type: "Art",
    madeFor: "Spider-Man: Brand New Day",
    date: "2026-07-31",
    description:
      "Fanart I made of a still from the Spider-Man: Brand New Day trailer, mainly to use as a wallpaper on my phone.",
    image: "/gallery/art1.webp",
  },
  {
    id: "poster1",
    title: "Graphic Design Workshop",
    type: "Poster",
    madeFor: "Aura - SNUC Design Club",
    date: "2026-09",
    description:
      "Mockup poster made for a proposed graphic design workshop",
    image: "/gallery/poster1.webp",
  },
  {
    id: "poster6",
    title: "Uncle Sam for Cognition",
    type: "Poster",
    madeFor: "Cognition - SNUC Quiz Club",
    date: "2026-09",
    description:
      "Poster made for Cognition's 2026 Junior Core recruitment",
    image: "/gallery/poster6.webp",
  },
  {
    id: "ui2",
    title: "InFrame - Proximity-based Camera Legibility",
    type: "UI/UX design",
    madeFor: "indiaHCI '26 Conference",
    date: "2026-09-11",
    description:
      "Poster in submission for the Student Design Consortium (SDC) of the indiaHCI '26 Conference, showcasing a mobile-based camera-centric devices consent infrastructure concept. Rejected.",
    image: "/gallery/ui2.webp",
  },
  {
    id: "poster5",
    title: "Introduction to Game Development (Workshop)",
    type: "Poster",
    madeFor: "The SNUC Coding Club",
    date: "2026-10-20",
    description:
      "Poster made for the first game development event of the SNUC Coding Club",
    collaborators: [{ name: "Pavithra TA", url: "https://www.linkedin.com/in/pavithra-t-a570aa27a" }],
    image: "/gallery/poster5.webp",
  },
  {
    id: "poster4",
    title: "SNUC miniHacks 2026/27",
    type: "Poster",
    madeFor: "The SNUC Coding Club",
    date: "2026-10-26",
    description:
      "Poster made for miniHacks 2026",
    image: "/gallery/poster4.webp",
  },
  {
    id: "graphic1",
    title: "FastAPI - Kawaiilogos Extended",
    type: "Graphic design",
    description:
      "Interpretation of Sawaratsuki's Kawaiilogos for FastAPI",
    image: "/gallery/graphic1.webp",
  },
  {
    id: "graphic2",
    title: "NeoVim - Kawaiilogos Extended",
    type: "Graphic design",
    description:
      "Interpretation of Sawaratsuki's Kawaiilogos for NeoVim",
    image: "/gallery/graphic2.webp",
  },
];

export const skillCategories = [
  {
    name: "Full-Stack Development",
    items: [
      "React",
      "Next.js",
      "JavaScript / TypeScript",
      "Shopify Liquid",
      "Svelte",
      "Python",
      "FastAPI",
      "Flask",
      "Node.js",
      "SQL",
    ],
  },
  {
    name: "Design & Creative",
    items: [
      "Figma",
      "Inkscape",
      "Krita",
      "Canva",
      "Premiere Pro",
      "Blender",
      "Pen & Paper",
    ],
  },
];

// `id` picks the screenshot in the Projects window
export const liveWork = [
  {
    id: "minihacks",
    name: "SNUC miniHacks 2026/27 Website",
    url: "https://hacks.snuc.cc",
    domain: "hacks.snuc.cc",
    description:
      "Website for SNUC miniHacks, a beginner-friendly hackathon for 1st and 2nd years at Shiv Nadar University Chennai.",
  },
  {
    id: "miniture",
    pinned: 3,
    name: "Miniture",
    url: "https://www.miniture.in",
    domain: "miniture.in",
    description:
      "Shopify theme built end-to-end as the sole developer, from the designer's handoff through iterations with the team and designer. Continuously improved and extended using customer session data, competitor analysis and brand fit.",
  },
  {
    id: "invente",
    pinned: 2,
    name: "SSN-SNUC INVENTE '26",
    url: "https://invente-2026.vercel.app/",
    domain: "invente-2026.vercel.app",
    description:
      "Website lead for INVENTE, my university's annual technical festival. Led the website team, set the site's initial look and drove its implementation, while also working hands-on as a frontend developer.",
  },
  {
    id: "instincts",
    name: "SSN-SNUC INSTINCTS '26",
    url: "https://www.ssnsnucinstincts.com/",
    domain: "ssnsnucinstincts.com",
    description:
      "Web designer and developer for INSTINCTS, my university's annual cultural festival. Led the design language and page mockups (mainly the home page), then built the site and maintained it and its content.",
  },
  {
    id: "tcc",
    pinned: 4,
    name: "The Curation Company",
    url: "https://www.thecurationcompany.in/",
    domain: "thecurationcompany.in",
    description:
      "Website for a gift curation client. Ideated and developed the site layout, the interactive gifting flow and the card-scroll transitions between pages.",
  },
];

/** pinned entries first, by their `pinned` number (true: after the numbered ones); the
 * rest keep their order */
export const pinnedFirst = (list) => {
  const rank = (item) => (typeof item.pinned === "number" ? item.pinned : Infinity);
  const pinned = list.filter((item) => item.pinned);
  // not `rank(a) - rank(b)`: Infinity - Infinity is NaN
  pinned.sort((a, b) => (rank(a) < rank(b) ? -1 : rank(a) > rank(b) ? 1 : 0));
  return [...pinned, ...list.filter((item) => !item.pinned)];
};

export const githubProfile = "https://github.com/hotaru-py";

// `pinned` on a project (or a live site below) puts it at the top of the Projects window,
// Simple Mode's project list and the crawler copy, with a pin on its icon. a number sets
// the order (`pinned: 1` is first); `pinned: true` comes after the numbered ones, in the
// order written.
// `collaborators: [{ name, url? }]` credits who it was made with (a `url` links the name).
// `type` overrides the "Personal project" label in the Projects window; `live` is the
// deployed site; `shot` picks a screenshot from workFiles.js (otherwise the file gets a
// placeholder icon)
export const projects = [
  {
    name: "User in Wonderland",
    pinned: 1,
    description:
      "An interactive 404 page made for the 404 Hackathon by Hax.baby. Features a storyline loosely based on \"Alice in Wonderland\" through different artstyles and mediums of gameplay, built in 12 hours.",
    link: "https://github.com/hotaru-py/404",
    live: "https://404-hax.vercel.app",
    type: "Hackathon submission",
    shot: "404",
    collaborators: [
      { name: "Abdullah Sheriff", url: "https://www.linkedin.com/in/abdullahshf/" },
    ],
  },
  {
    name: "My Personal Website (this one!)",
    description:
      "My personal website, with a choice of a desktop/phone-like interface or a markdown-style page, and agent-crawlable text",
    link: "https://github.com/hotaru-py/hotaru-py.github.io",
  },
  {
    name: "p5.rain",
    pinned: 5,
    description:
      "NASA's IMERG global precipitation data as a live, interactive pixel field for p5.js.",
    link: "https://github.com/hotaru-py/p5-rain",
    // opens with a live demo in the Projects window
    demo: "p5rain",
  },
  {
    name: "LookAtDisPatch",
    description:
      "Agentic operations optimization for last-mile delivery, with a versatile command-center dashboard. Entry for Google DevFest '26 Agent Wars",
    link: "https://github.com/hotaru-py/LookAtDisPatch",
  },
  {
    name: "Eunoia",
    description:
      "AI-powered DIY learning platform that turns objects at hand into hands-on projects using computer vision & RAG",
    link: "https://github.com/Try3D/Eunoia",
  },
  {
    name: "ClothSense",
    description:
      "Interactive 3D virtual clothing try-on from a single 2D image, as a semester 7 course project for Modern 3D Vision Techniques",
    link: "https://github.com/hotaru-py/ClothSense",
  },
  {
    name: "Minimalist ROG Grub Theme",
    description:
      "Minimalist theme for the GRUB bootloader, built around ASUS ROG branding",
    link: "https://github.com/hotaru-py/rog-grub",
    // shown until (or if) the live count can't be fetched
    stars: { repo: "hotaru-py/rog-grub", fallback: 27 },
  },
  {
    name: "Starboard",
    description:
      "A fast, versatile and highly extensible platform for optimal ship routing. Smart India Hackathon (SIH) 2024 nominee from Shiv Nadar University Chennai",
    link: "https://github.com/hotaru-hspr/Starboard",
  },
  {
    name: "SNUGPA",
    description:
      "CGPA/SGPA calculator with saved records for Shiv Nadar University Chennai, used by 750+ unique users",
    link: "https://github.com/EditaCTF/SNUC_Grade_Calculator",
  },
  {
    name: "CacheSim",
    description:
      "Animated cache simulation built with Svelte & FastAPI, as a semester 2 course project for Computer Organization and Architecture (COA)",
    link: "https://github.com/hotaru-py/CacheSim",
  },
];

// `id` picks the icon in the Browser window (or `icon`, when two share one)
export const bookmarks = [
  // {
  //   id: "youtube",
  //   name: "YouTube Channel (this stuff)",
  //   url: "https://www.youtube.com/@hotarumakes",
  // },
  // {
  //   id: "instagram",
  //   name: "Instagram",
  //   url: "https://www.instagram.com/hotarumakes",
  // },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "https://linkedin.com/in/prajeshraam",
  },
  { id: "github", name: "GitHub", url: "https://github.com/hotaru-py" },
  // delisted for now
  // {
  //   id: "behance",
  //   name: "Behance",
  //   url: "https://www.behance.net/prajeshraam",
  // },
  { id: "email", name: "Email", url: "mailto:hotarumakes@gmail.com" },
  {
    id: "youtube-random",
    icon: "youtube",
    name: "YouTube",
    url: "https://www.youtube.com/@hotaruuuh",
  },
];

// Pixabay's attribution links (the utm_content number is one of that creator's sounds)
const PIXABAY_ATTRIBUTION =
  "?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=";

export const credits = {
  heading: "Credits",
  inspiration: {
    lead: "Website inspired by",
    name: "shar",
    // `id` picks the icon on the pill
    links: [
      { id: "website", label: "sharyap.com", url: "https://sharyap.com" },
      {
        id: "youtube",
        label: "YouTube",
        url: "https://www.youtube.com/c/sharyap",
      },
    ],
  },
  // NASA's terms for the p5.rain data (window and wallpaper), as the p5.rain README
  // asks: credit "NASA GPM IMERG via GIBS", GIBS's acknowledgement, no implied endorsement
  rainData: {
    short: "Rain data: NASA GPM IMERG via GIBS",
    sources: [
      { text: "NASA GPM IMERG", url: "https://gpm.nasa.gov/data/imerg" },
      { text: "NASA GIBS", url: "https://www.earthdata.nasa.gov/gibs" },
    ],
    acknowledgement:
      "We acknowledge the use of imagery provided by services from NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth Science Data and Information System (ESDIS).",
    disclaimer:
      "This website and p5.rain are not affiliated with or endorsed by NASA.",
  },
  // every sound on the site comes from Pixabay; each creator is listed once
  sounds: {
    source: {
      text: "Pixabay",
      url: "https://pixabay.com/sound-effects/" + PIXABAY_ATTRIBUTION + "44936",
    },
    creators: [
      {
        text: "freesound_community",
        url:
          "https://pixabay.com/users/freesound_community-46691455/" +
          PIXABAY_ATTRIBUTION +
          "44936",
      },
      {
        text: "JustSomeSounds",
        url:
          "https://pixabay.com/users/justsomesounds-53130806/" +
          PIXABAY_ATTRIBUTION +
          "432501",
      },
      {
        text: "u_u4pf5h7zip",
        url:
          "https://pixabay.com/users/u_u4pf5h7zip-50459877/" +
          PIXABAY_ATTRIBUTION +
          "345983",
      },
    ],
  },
};

// splits text on **double asterisks** (strong) and _underscores_ (em) into parts
export function emphasis(text) {
  return text
    .split(/(\*\*.+?\*\*|_.+?_)/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("**") && part.endsWith("**") && part.length > 4
        ? { text: part.slice(2, -2), strong: true, em: false }
        : part.startsWith("_") && part.endsWith("_") && part.length > 2
          ? { text: part.slice(1, -1), strong: false, em: true }
          : { text: part, strong: false, em: false },
    );
}

/** "School - Board", or just the school when there's no board */
export function schoolName(entry) {
  return entry.board ? `${entry.school} - ${entry.board}` : entry.school;
}

/** text with the ** markers removed, for plain-text outputs */
export function plain(text) {
  return text.replaceAll("**", "");
}

/** "N stars on GitHub" / "1 star on GitHub" */
export function starLabel(count) {
  return `${count} ${count === 1 ? "star" : "stars"} on GitHub`;
}
