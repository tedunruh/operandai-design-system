<!-- Run detail page view, full screen, with a small way back to the design system. -->
<script lang="ts">
  import { base } from '$app/paths';
  import { BackHeader } from '$lib';
  import RunDetail from '../RunDetail.svelte';
</script>

<svelte:head><title>UX session 1 · Operandai page view</title></svelte:head>
<div class="screen"><RunDetail /></div>
<div class="back"><BackHeader back={{ label: 'Design system', href: `${base}/#views` }} title="Run detail" /></div>

<style>
  :global(body) { margin: 0; background: var(--oai-color-bg); }
  .screen { height: 100vh; }
  /* Floats bottom right, clear of the page and panel controls. */
  .back { position: fixed; bottom: 20px; right: 24px; z-index: 30; padding: 0 14px; background: var(--oai-color-bg);
    border: 1px solid var(--oai-color-input-border); border-radius: 12px; box-shadow: var(--oai-shadow-popover); }
</style>
