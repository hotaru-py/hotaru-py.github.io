<script>
  import FileExplorer from "./FileExplorer.svelte";
  import { galleryFiles } from "../lib/workFiles.js";
  import { galleryNote } from "../lib/siteContent.js";

  let { isMobile = false } = $props();
</script>

<!-- every picture in one flat list -->
<FileExplorer rootName="Gallery" files={galleryFiles} {isMobile} note={galleryNote} />
