<script>
  import { onMount } from "svelte";
  import { galleryFiles } from "../../lib/workFiles.js";

  // home-screen widget cycling through the gallery's pictures; a tap opens the one showing
  let { onOpenFile } = $props();

  const INTERVAL_MS = 10000;
  // a little longer than the dots-in animation, so the old picture never lingers
  const CLEAR_MS = 1600;

  let index = $state(0);
  // the picture being replaced: it stays up underneath while the next one dots in over it
  let previous = $state(-1);
  let clearPrevious;
  const current = $derived(galleryFiles[index]);

  onMount(() => {
    if (galleryFiles.length < 2) return;
    const timer = setInterval(() => {
      // hold still while the page isn't being looked at
      if (document.hidden) return;
      previous = index;
      index = (index + 1) % galleryFiles.length;
      clearTimeout(clearPrevious);
      clearPrevious = setTimeout(() => {
        previous = -1;
      }, CLEAR_MS);
    }, INTERVAL_MS);
    return () => {
      clearInterval(timer);
      clearTimeout(clearPrevious);
    };
  });
</script>

{#if current}
  <button
    type="button"
    class="widget"
    onclick={() => onOpenFile(current)}
    aria-label="Gallery: {current.name}"
  >
    <!-- every picture stays stacked; the next one comes in over the last as a dot
         matrix: dots grow everywhere while a solid sweep follows from the top left -->
    {#each galleryFiles as file, i (file.key)}
      <img
        src={file.image}
        alt=""
        class:shown={i === index}
        class:previous={i === previous && i !== index}
      />
    {/each}
    <span class="label">
      <span class="app">Gallery</span>
      <span class="name">{current.name}</span>
    </span>
  </button>
{/if}

<style>
  .widget {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 1;
    padding: 0;
    border: var(--ink-border);
    border-radius: 20px;
    background: var(--color-moss-100);
    box-shadow: var(--ink-shadow);
    overflow: hidden;
    cursor: pointer;
  }

  /* the dot transition's two moving parts, registered so they animate smoothly */
  @property --dot {
    syntax: "<length>";
    inherits: false;
    initial-value: 6px;
  }

  @property --sweep {
    syntax: "<percentage>";
    inherits: false;
    initial-value: 100%;
  }

  /* the top of a picture matters most (titles, faces), so crops keep it */
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    visibility: hidden;
  }

  img.previous {
    visibility: visible;
    z-index: 1;
  }

  /* an 8px dot grid (dots of radius --dot; 6px covers the cell) plus a solid wedge that
     sweeps in from the top left (--sweep), the two shown together */
  img.shown {
    visibility: visible;
    z-index: 2;
    -webkit-mask:
      radial-gradient(circle, #000 var(--dot), transparent calc(var(--dot) + 0.6px))
        0 0 / 8px 8px,
      linear-gradient(135deg, #000 calc(var(--sweep) - 20%), transparent var(--sweep));
    mask:
      radial-gradient(circle, #000 var(--dot), transparent calc(var(--dot) + 0.6px))
        0 0 / 8px 8px,
      linear-gradient(135deg, #000 calc(var(--sweep) - 20%), transparent var(--sweep));
  }

  @media (prefers-reduced-motion: no-preference) {
    img.shown {
      animation: dots-in 1.4s cubic-bezier(0.45, 0, 0.55, 1) both;
    }
  }

  @keyframes dots-in {
    from {
      --dot: 0px;
      --sweep: 0%;
    }
    to {
      --dot: 6px;
      --sweep: 120%;
    }
  }

  .label {
    position: absolute;
    z-index: 3;
    left: 8px;
    right: 8px;
    bottom: 8px;
    display: flex;
    flex-direction: column;
    padding: 5px 9px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--color-paper) 88%, transparent);
    color: var(--color-ink);
    text-align: left;
  }

  .app {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-ink-muted);
  }

  .name {
    font-size: 13px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>
