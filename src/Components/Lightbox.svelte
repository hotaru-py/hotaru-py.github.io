<script>
  import { onMount } from "svelte";
  import { fade } from "svelte/transition";

  // a picture shown over the whole screen. click it (or anywhere), press Escape, or use
  // the close button to put it away
  let { src, alt = "", onclose } = $props();

  /** @type {HTMLButtonElement} */
  let closeButton;

  // moved to <body>: windows clip and transform their contents, and the desktop is scaled,
  // none of which should limit how much of the screen the picture can use
  function portal(node) {
    document.body.append(node);
    return { destroy: () => node.remove() };
  }

  onMount(() => {
    const previous = document.activeElement;
    closeButton?.focus();
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      onclose();
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      if (previous instanceof HTMLElement) previous.focus();
    };
  });
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<div
  class="lightbox"
  use:portal
  role="dialog"
  aria-modal="true"
  aria-label={alt || "Picture"}
  tabindex="-1"
  onclick={onclose}
  transition:fade={{ duration: 160 }}
>
  <img {src} {alt} />
  <button
    type="button"
    class="close"
    bind:this={closeButton}
    onclick={(e) => {
      e.stopPropagation();
      onclose();
    }}
    aria-label="Close"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
  </button>
</div>

<style>
  .lightbox {
    position: fixed;
    inset: 0;
    z-index: 100000;
    display: grid;
    place-items: center;
    box-sizing: border-box;
    padding: 28px;
    background: color-mix(in srgb, var(--color-ink) 92%, transparent);
    cursor: zoom-out;
  }

  /* fitted to the screen less the padding (percentages don't work in a grid cell) */
  img {
    display: block;
    max-width: calc(100vw - 56px);
    max-height: calc(100vh - 56px);
    max-height: calc(100dvh - 56px);
    object-fit: contain;
    border-radius: 6px;
  }

  .close {
    position: absolute;
    top: calc(14px + env(safe-area-inset-top, 0px));
    right: 14px;
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border: var(--ink-border);
    border-radius: 50%;
    background: var(--color-paper);
    box-shadow: 3px 3px 0 var(--color-ink);
    color: var(--color-ink);
    cursor: pointer;
  }

  .close:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 3px;
  }

  .close svg {
    width: 18px;
    height: 18px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.4;
    stroke-linecap: round;
  }
</style>
