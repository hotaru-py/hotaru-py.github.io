<script module>
  import { preloadImages } from "../lib/preload.js";
  import { workShots } from "../lib/workFiles.js";

  preloadImages(workShots);
</script>

<script>
  import FileExplorer from "./FileExplorer.svelte";
  import { githubProfile, pinnedFirst } from "../lib/siteContent.js";
  import { liveFiles, projectFiles } from "../lib/workFiles.js";

  let { isMobile = false } = $props();

  // one flat list: websites and personal projects together, pinned ones first
  const files = pinnedFirst([...liveFiles, ...projectFiles]);
  const github = { label: "GitHub", url: githubProfile };
</script>

<FileExplorer rootName="Projects" {files} link={github} {isMobile} />
