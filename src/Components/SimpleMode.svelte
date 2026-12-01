<script>
  import { onMount } from "svelte";
  import { fetchStars } from "../lib/githubStars.js";
  import { foldable } from "../lib/foldable.js";
  import {
    site,
    about,
    experience,
    activities,
    skillCategories,
    liveWork,
    githubProfile,
    projects,
    gallery,
    galleryNote,
    pinnedFirst,
    bookmarks,
    emphasis,
    starLabel,
    schoolName,
    copyrightLine,
  } from "../lib/siteContent.js";
  import { entryMedia, simpleHref } from "../lib/siteLinks.js";
  import {
    posts,
    formatPostDate,
    preview,
    NO_POSTS,
    BLOG_TITLE,
  } from "../lib/blogPosts.js";

  let { onSwitchUser } = $props();

  // the gallery's tab appears once it has pictures
  const hasGallery = gallery.length > 0;

  const sections = [
    { id: "about", title: "About" },
    { id: "experience", title: "Experience" },
    { id: "projects", title: "Projects" },
    ...(hasGallery ? [{ id: "gallery", title: "Gallery" }] : []),
    { id: "blog", title: "Blog" },
    { id: "skills", title: "Skills" },
    { id: "links", title: "Links" },
  ];

  // every project as a page of its own; one flat list, websites first
  const slug = (name) =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const projectEntries = pinnedFirst([
    ...liveWork.map((live) => ({
      id: slug(live.name),
      name: live.name,
      description: live.description,
      url: live.url,
      linkLabel: live.domain,
      pinned: live.pinned,
    })),
    ...projects.map((project) => ({
      id: slug(project.name),
      name: project.name,
      description: project.description,
      url: project.link,
      linkLabel: "View on GitHub",
      site: project.live,
      siteLabel: project.live
        ? project.live.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
        : undefined,
      stars: project.stars,
      type: project.type,
      pinned: project.pinned,
      collaborators: project.collaborators,
    })),
  ]);
  const allProjects = projectEntries;

  // one tab at a time, addressed like a path (#blog, #blog/<post id>) so back and shared
  // links work
  function parseHash() {
    const [tab, sub] = location.hash.replace(/^#\/?/, "").split("/");
    const id = sections.some((section) => section.id === tab) ? tab : "about";
    return {
      tab: id,
      sub:
        (id === "blog" && posts.some((post) => post.id === sub)) ||
        (id === "projects" && allProjects.some((entry) => entry.id === sub))
          ? sub
          : null,
    };
  }
  let route = $state(parseHash());
  const currentTitle = $derived(
    sections.find((section) => section.id === route.tab)?.title ?? "",
  );
  const openPost = $derived(
    route.tab === "blog" ? (posts.find((post) => post.id === route.sub) ?? null) : null,
  );
  const openProject = $derived(
    route.tab === "projects"
      ? (allProjects.find((entry) => entry.id === route.sub) ?? null)
      : null,
  );

  // phones: the sticky bar shows the current tab, and a button opens the full list
  let menuOpen = $state(false);
  /** @type {HTMLButtonElement | undefined} */
  let menuButton = $state();
  function closeMenu(refocus = false) {
    menuOpen = false;
    if (refocus) menuButton?.focus();
  }

  /** @type {Record<string, number>} */
  let liveStars = $state({});

  onMount(() => {
    // a new page starts at the top, under the bar
    const onHash = () => {
      route = parseHash();
      menuOpen = false;
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onHash);
    // scrolling away from an open list closes it
    const onScroll = () => menuOpen && (menuOpen = false);
    window.addEventListener("scroll", onScroll, { passive: true });

    for (const { stars } of projects) {
      if (!stars) continue;
      fetchStars(stars.repo).then((count) => {
        if (count !== null) liveStars[stars.repo] = count;
      });
    }
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("scroll", onScroll);
    };
  });
</script>

<!-- escape closes the phone section list -->
<svelte:window
  onkeydown={(e) => menuOpen && e.key === "Escape" && closeMenu(true)}
/>

<!-- plain, markdown-flavoured version of the site: text only, top to bottom -->
<div class="simple">
  <main class="page">
    <header>
      <div class="title-row">
        <h1>
          <span class="mark" aria-hidden="true">{"# "}</span>{site.name} <span class="real-name">({about.realName})</span>
        </h1>
        <!-- switch website styles: back to the picker, from anywhere on the page -->
        <span class="link switch-icon"
          ><span class="bracket" aria-hidden="true">{"[ "}</span><button
            type="button"
            class="icon-button"
            onclick={onSwitchUser}
            aria-label="Switch website style"
            title="Switch website style"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4" />
            </svg></button
          ><span class="bracket" aria-hidden="true">{" ]"}</span></span
        >
      </div>
      <p class="tagline">{site.jobTitle}</p>
    </header>

    <!-- phones: a sticky bar naming the current section, with a button for the full list
         (the tab strip below doesn't fit) -->
    <div class="jump">
      <div class="jump-bar">
        <span class="jump-current" aria-live="polite">
          <span class="mark" aria-hidden="true">{"## "}</span>{currentTitle}
        </span>
        <button
          type="button"
          class="jump-toggle"
          bind:this={menuButton}
          aria-expanded={menuOpen}
          aria-controls="jump-menu"
          onclick={() => (menuOpen = !menuOpen)}
        >
          <span class="bracket" aria-hidden="true">{"[ "}</span>sections {menuOpen
            ? "▴"
            : "▾"}<span class="bracket" aria-hidden="true">{" ]"}</span>
        </button>
      </div>
      {#if menuOpen}
        <!-- tap outside the list to close it -->
        <button
          type="button"
          class="jump-backdrop"
          tabindex="-1"
          aria-hidden="true"
          onclick={() => closeMenu()}
        ></button>
        <nav id="jump-menu" class="jump-menu" aria-label="Sections">
          {#each sections as section}
            <a
              href="#{section.id}"
              class:current={route.tab === section.id}
              aria-current={route.tab === section.id ? "location" : undefined}
              onclick={() => closeMenu()}
              ><span class="mark" aria-hidden="true"
                >{route.tab === section.id ? "> " : "- "}</span
              >{section.title}</a
            >
          {/each}
        </nav>
      {/if}
    </div>

    <!-- wider screens: tabs that stick to the top while reading, with the current
         section marked -->
    <nav class="toc" aria-label="Sections">
      {#each sections as section}
        <a
          href="#{section.id}"
          class:current={route.tab === section.id}
          aria-current={route.tab === section.id ? "location" : undefined}
          >{section.title}</a
        >
      {/each}
    </nav>

    {#if route.tab === "about"}
    <section id="about">
      <h2><span class="mark" aria-hidden="true">{"## "}</span>About</h2>
      <p>
        {about.greeting} <span class="muted">({about.pronouns})</span>
      </p>
      <p><strong>{about.tldr}</strong></p>
      {#each about.intro as paragraph}
        <p>{paragraph}</p>
      {/each}
      <ul>
        {#each about.interests as item}
          <li>{@render rich(item)}</li>
        {/each}
      </ul>

      <h3><span class="mark" aria-hidden="true">{"### "}</span>Education</h3>
      <!-- same list style as Experience: school in bold, details underneath -->
      <ul>
        {#each about.education as entry}
          <li>
            <strong>{schoolName(entry)}</strong>
            {#each entry.lines as line}<br />{line}{/each}
          </li>
        {/each}
      </ul>
    </section>
    {:else if route.tab === "experience"}
    <section id="experience">
      <h2><span class="mark" aria-hidden="true">{"## "}</span>Experience</h2>
      <ul>
        {#each experience as job}
          <li>
            {#if job.description}
              <details class="role-detail" use:foldable>
                <summary>
                  <strong>{job.role}</strong><br />
                  {#if job.url}{@render link(job.url, job.company)}{:else}{job.company}{/if}
                  <span class="muted">({job.period})</span>
                </summary>
                <p class="muted">{job.description}</p>
              </details>
            {:else}
              <strong>{job.role}</strong><br />
              {#if job.url}{@render link(job.url, job.company)}{:else}{job.company}{/if}
              <span class="muted">({job.period})</span>
            {/if}
            {@render extras(job, `job-${slug(job.company)}`, job.company)}
          </li>
        {/each}
      </ul>

      <h3>
        <span class="mark" aria-hidden="true">{"### "}</span>Clubs &amp; Activities
      </h3>
      <ul>
        {#each activities as club}
          <li>
            {#if club.url}{@render link(club.url, club.org)}{:else}<strong>{club.org}</strong>{/if}
            {@render extras(club, `club-${slug(club.org)}`, club.org)}
            {#each club.roles as entry}
              {#if entry.description}
                <details class="role-detail" use:foldable>
                  <summary>
                    {entry.role}
                    {#if entry.period}<span class="muted">({entry.period})</span>{/if}
                  </summary>
                  <p class="muted">{entry.description}</p>
                </details>
              {:else}<span class="role-line"
                  >{entry.role}
                  {#if entry.period}<span class="muted">({entry.period})</span>{/if}</span
                >{/if}{/each}
          </li>
        {/each}
      </ul>
    </section>
    {:else if route.tab === "projects"}
    <section id="projects">
      {#if openProject}
        <p>{@render link("#projects", "← ../", false)}</p>
        <h2>
          <span class="mark" aria-hidden="true">{"## "}</span>{openProject.name}
        </h2>
        {#if openProject.type}<p class="muted">{openProject.type}</p>{/if}
        <p>{openProject.description}</p>
        {#if openProject.collaborators?.length}
          <p>
            <span class="muted">With</span>
            {#each openProject.collaborators as person, i}{#if i > 0}{" "}{/if}{#if person.url}{@render link(person.url, person.name)}{:else}<span class="muted">{person.name}{i < openProject.collaborators.length - 1 ? "," : ""}</span>{/if}{/each}
          </p>
        {/if}
        {#if openProject.stars}
          <p class="muted">
            ★ {starLabel(
              liveStars[openProject.stars.repo] ?? openProject.stars.fallback,
            )}
          </p>
        {/if}
        <p>{@render link(openProject.url, openProject.linkLabel)}</p>
        {#if openProject.site}
          <p>{@render link(openProject.site, openProject.siteLabel)}</p>
        {/if}
      {:else}
        <h2><span class="mark" aria-hidden="true">{"## "}</span>Projects</h2>
        <!-- a directory listing: each project opens as its own page -->
        <ul class="listing">
          {#each projectEntries as entry (entry.id)}
            <li>
              <a href="#projects/{entry.id}">{entry.name}</a>
              {#if entry.pinned}<span class="muted">(pinned)</span>{/if}
              {#if entry.type}<span class="muted">({entry.type})</span>{/if}
              <span class="excerpt muted">{entry.description}</span>
            </li>
          {/each}
        </ul>
        <p>{@render link(githubProfile, "More on GitHub")}</p>
      {/if}
    </section>
    {:else if route.tab === "gallery"}
    <section id="gallery">
      <h2><span class="mark" aria-hidden="true">{"## "}</span>Gallery</h2>
      <p class="muted">{galleryNote}</p>
      <ul class="gallery-list">
        {#each gallery as item (item.id)}
          <li>
            {#if item.image}
              <a class="pic" href={item.image} target="_blank" rel="noopener noreferrer"
                ><img src={item.image} alt={item.alt ?? item.title} loading="lazy" /></a
              >
            {/if}
            <strong>{item.title}</strong>
            {#if item.type}<span class="muted">({item.type})</span>{/if}
            {#if item.date}<span class="muted">({formatPostDate(item.date)})</span>{/if}
            {#if item.description}<br /><span class="muted">{item.description}</span>{/if}
            {#if item.madeFor}<br /><span class="muted">Made for {item.madeFor}</span>{/if}
            {#if item.collaborators?.length}
              <br /><span class="muted">With</span>
              {#each item.collaborators as person, i}{#if i > 0}{" "}{/if}{#if person.url}{@render link(person.url, person.name)}{:else}<span class="muted">{person.name}{i < item.collaborators.length - 1 ? "," : ""}</span>{/if}{/each}
            {/if}
            {#if item.link}
              <br />{@render link(item.link, "View work")}
            {/if}
            {#if simpleHref(item.open)}
              <br />{@render link(simpleHref(item.open), item.openLabel ?? "See related")}
            {/if}
          </li>
        {/each}
      </ul>
    </section>
    {:else if route.tab === "blog"}
    <section id="blog">
      {#if openPost}
        <p>{@render link("#blog", "← ../", false)}</p>
        <h2>
          <span class="mark" aria-hidden="true">{"## "}</span>{openPost.title}
        </h2>
        <p class="muted">{formatPostDate(openPost.date)}</p>
        {#each openPost.body as paragraph}
          {#if typeof paragraph === "string"}
            <p>{@render rich(paragraph)}</p>
          {:else}
            <ul>
              {#each paragraph.list as item}
                <li>{@render rich(item)}</li>
              {/each}
            </ul>
          {/if}
        {/each}
      {:else}
        <h2><span class="mark" aria-hidden="true">{"## "}</span>{BLOG_TITLE}</h2>
        {#if posts.length === 0}
          <p class="muted">{NO_POSTS}</p>
        {/if}
        <!-- a directory listing: each post opens as its own page -->
        <ul class="listing">
          {#each posts as post (post.id)}
            <li>
              <a href="#blog/{post.id}">{post.title}</a>
              <span class="muted">({formatPostDate(post.date)})</span>
              <span class="excerpt muted">{preview(post)}</span>
            </li>
          {/each}
        </ul>
      {/if}
    </section>
    {:else if route.tab === "skills"}
    <section id="skills">
      <h2><span class="mark" aria-hidden="true">{"## "}</span>Skills</h2>
      {#each skillCategories as category}
        <h3>
          <span class="mark" aria-hidden="true">{"### "}</span>{category.name}
        </h3>
        <p>{category.items.join(" · ")}</p>
      {/each}
    </section>
    {:else if route.tab === "links"}
    <section id="links">
      <h2><span class="mark" aria-hidden="true">{"## "}</span>Links</h2>
      <ul>
        {#each bookmarks as bookmark}
          <li>{@render link(bookmark.url, bookmark.name)}</li>
        {/each}
      </ul>
    </section>
    {/if}

    <footer>
      <!-- a little wave goodbye; hidden from screen readers, which would spell it out -->
      <p aria-hidden="true">(^_^)/</p>
      <p class="rule" aria-hidden="true">---</p>
      <p>{@render switchButton()}</p>
      <p class="muted">{copyrightLine()}</p>
    </footer>
  </main>
</div>

<!-- an experience entry's pictures (each opens full size) and its links, as Simple
     Mode's own section links -->
{#snippet extras(entry, seed, title)}
  {@const media = entryMedia(entry)}
  {#if media.length}
    <span class="media">
      {#each media as pic, i}
        <a href={pic.image} target="_blank" rel="noopener noreferrer"
          ><img
            src={pic.image}
            alt={pic.alt || pic.caption || `${title}, picture ${i + 1}`}
            loading="lazy"
          /></a
        >
      {/each}
    </span>
  {/if}
  {#if entry.links?.length}
    <span class="entry-links">
      {#each entry.links as item}
        {#if simpleHref(item.open)}{@render link(simpleHref(item.open), item.label)}{/if}
      {/each}
    </span>
  {/if}
{/snippet}

{#snippet link(href, label, external = !href.startsWith("#"))}<span class="link"
    ><span class="bracket" aria-hidden="true">{"[ "}</span><a
      {href}
      target={external && !href.startsWith("mailto:") ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}>{label}</a
    ><span class="bracket" aria-hidden="true">{" ]"}</span></span
  >{/snippet}

{#snippet switchButton()}<span class="link"
    ><span class="bracket" aria-hidden="true">{"[ "}</span><button
      type="button"
      onclick={onSwitchUser}>Switch website styles</button
    ><span class="bracket" aria-hidden="true">{" ]"}</span></span
  >{/snippet}

{#snippet rich(text)}{#each emphasis(text) as part}{#if part.strong}<strong
        >{part.text}</strong
      >{:else if part.em}<em>{part.text}</em>{:else}{part.text}{/if}{/each}{/snippet}

<style>
  :global(html[data-mode="simple"]) {
    scroll-behavior: smooth;
  }

  @media (prefers-reduced-motion: reduce) {
    :global(html[data-mode="simple"]) {
      scroll-behavior: auto;
    }
  }

  .simple {
    --bg: var(--color-moss-100);
    --text: var(--color-moss-950);
    --muted: var(--color-moss-700);
    min-height: 100vh;
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-terminal);
    font-size: 15px;
    line-height: 1.7;
  }

  .simple ::selection {
    background: var(--color-moss-300);
  }

  .page {
    max-width: 72ch;
    margin: 0 auto;
    padding: 56px 20px 64px;
  }

  h1,
  h2,
  h3 {
    margin: 0;
    font-weight: 700;
    line-height: 1.35;
  }

  h1 {
    font-size: 22px;
  }

  /* the real name moves as a unit, never splitting the surname onto its own line */
  .real-name {
    white-space: nowrap;
  }

  /* the title with the switch icon at the right end of its row */
  .title-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  .title-row h1 {
    min-width: 0;
  }

  .switch-icon {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    /* lines the 44px tap target up with the title's first line */
    margin-top: -9px;
  }

  .icon-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
  }

  .icon-button svg {
    width: 22px;
    height: 22px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  h2 {
    font-size: 18px;
    margin-top: 48px;
  }

  h3 {
    font-size: 15px;
    margin-top: 24px;
  }

  p,
  ul {
    margin: 12px 0 0;
  }

  .mark,
  .muted,
  .bracket {
    color: var(--muted);
  }

  .tagline {
    margin-top: 4px;
    color: var(--muted);
  }

  /* sticky section bar: scrolls sideways on narrow screens rather than wrapping */
  .toc {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    gap: 2ch;
    margin: 20px -20px 0;
    padding: 10px 20px;
    overflow-x: auto;
    scrollbar-width: none;
    background: var(--bg);
    border-bottom: 1px dashed var(--muted);
    white-space: nowrap;
  }

  .toc::-webkit-scrollbar {
    display: none;
  }

  .toc a {
    color: var(--muted);
    font-weight: 700;
  }

  .toc a.current {
    color: var(--text);
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  /* --- Phone bar: the current section, and a button for the full list --- */
  .jump {
    display: none;
  }

  @media (max-width: 540px) {
    /* the tab strip needs about 480px; below that the bar and list replace it */
    .toc {
      display: none;
    }

    .jump {
      display: block;
      position: sticky;
      top: 0;
      z-index: 2;
      margin: 20px -20px 0;
    }

    .jump-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 48px;
      padding: 0 20px;
      background: var(--bg);
      border-bottom: 1px dashed var(--muted);
    }

    .jump-current {
      min-width: 0;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .jump-toggle {
      flex-shrink: 0;
      min-height: 48px;
      padding: 0 4px;
      white-space: nowrap;
    }

    /* dims the page behind the list; sits under the bar and list but over the page */
    .jump-backdrop {
      position: fixed;
      inset: 0;
      z-index: -1;
      width: 100%;
      background: color-mix(in srgb, var(--text) 28%, transparent);
      cursor: default;
    }

    /* floats over the page under the bar rather than pushing it down: growing the bar
       made the browser's scroll anchoring shift the page, which closed the list */
    .jump-menu {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      display: flex;
      flex-direction: column;
      background: var(--bg);
      border-bottom: 1px dashed var(--muted);
    }

    .jump-menu a {
      display: flex;
      align-items: center;
      gap: 1ch;
      min-height: 52px;
      padding: 0 20px;
      color: var(--muted);
    }

    .jump-menu a + a {
      border-top: 1px dashed color-mix(in srgb, var(--muted) 45%, transparent);
    }

    .jump-menu a.current {
      color: var(--text);
    }

    .jump-menu .mark {
      white-space: pre;
    }
  }

  @media (prefers-reduced-motion: no-preference) and (max-width: 540px) {
    .jump-menu {
      animation: jump-in 0.14s ease-out;
    }

    @keyframes jump-in {
      from {
        opacity: 0;
        transform: translateY(-6px);
      }
    }
  }

  /* jumps land below the sticky bar, not under it */
  section {
    scroll-margin-top: 56px;
  }

  /* folding "### " headings */
  details {
    margin-top: 20px;
  }

  summary {
    font-weight: 700;
    cursor: pointer;
    list-style: none;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary::after {
    content: " +";
    color: var(--muted);
  }

  details[open]:not([data-expanded="false"]) > summary::after {
    content: " −";
  }

  /* the first couple of lines of a post, then an ellipsis */
  .excerpt {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* a role's details, folding open inside its club's list item */
  .role-detail {
    margin-top: 0;
  }

  /* an experience entry's pictures: a row of small, ink-ruled thumbnails */
  .media {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 6px 0 2px;
  }

  .media a {
    display: block;
    width: 96px;
    aspect-ratio: 4 / 3;
    border: 1px solid var(--text);
    overflow: hidden;
  }

  .media img,
  .gallery-list img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .entry-links {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 12px;
  }

  .gallery-list li + li {
    margin-top: 18px;
  }

  .gallery-list .pic {
    display: block;
    max-width: 420px;
    margin-bottom: 6px;
    border: 1px solid var(--text);
  }

  .role-line {
    display: block;
  }

  .role-detail summary {
    font-weight: 500;
  }

  .role-detail p {
    margin-top: 4px;
    margin-bottom: 8px;
  }

  .listing li + li {
    margin-top: 14px;
  }

  /* markdown-style "- " bullets */
  ul {
    list-style: none;
    padding: 0;
  }

  li {
    position: relative;
    padding-left: 2ch;
  }

  li + li {
    margin-top: 6px;
  }

  li::before {
    content: "-";
    position: absolute;
    left: 0;
    color: var(--muted);
  }

  .link {
    white-space: nowrap;
  }

  a,
  button {
    color: var(--text);
    font: inherit;
    font-weight: 700;
    text-decoration: none;
  }

  button {
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
  }

  a:hover,
  button:hover,
  a:focus-visible,
  button:focus-visible {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  a:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--muted);
    outline-offset: 2px;
  }

  footer {
    margin-top: 48px;
  }

  .rule {
    color: var(--muted);
  }

  @media (max-width: 380px) {
    .page h1 {
      font-size: 16px;
    }
  }

  @media (max-width: 480px) {
    .simple {
      font-size: 14px;
    }

    .page {
      padding-top: 40px;
    }

    /* sized so "# hotaru (Prajesh Raam)" fits one line beside the switch icon */
    h1 {
      font-size: 18px;
    }

    /* long link labels in lists may wrap on narrow screens; the short section links
       above stay whole so a bracket never ends up alone on a line */
    li .link {
      white-space: normal;
    }
  }
</style>
