<!--
  Global search — Figma: Global search (379:4005).
  "Opens the global Command K search. Sits at the top of the sidebar on every screen;
  collapses to the search icon when the sidebar is collapsed."
-->
<script lang="ts">
  import Icon from './Icon.svelte';
  let { collapsed = false, onclick }: { collapsed?: boolean; onclick?: () => void } = $props();
</script>

<button type="button" class="oai-global-search" class:collapsed {onclick} aria-label="Search" aria-keyshortcuts="Meta+K">
  <Icon name="search" />
  {#if !collapsed}
    <span class="ph">Search…</span>
    <kbd>⌘K</kbd>
  {/if}
</button>

<style>
  .oai-global-search { display: flex; align-items: center; gap: 8px; width: 100%; height: 44px; padding: 11px 8px 11px 13px; cursor: pointer;
    border-radius: var(--oai-radius-input); background: var(--oai-proposed-sidebar-search-bg); border: 1px solid var(--oai-proposed-sidebar-search-border);
    color: var(--oai-proposed-sidebar-muted-fg); text-align: left; }
  .collapsed { width: 44px; padding: 12px; justify-content: center; background: transparent; border-color: transparent; color: var(--oai-color-canvas); }
  .ph { flex: 1; font-size: 13px; line-height: 1.5; }
  kbd { font: inherit; font-size: 11px; line-height: 1.5; font-weight: var(--oai-font-weight-medium); padding: 2px 6px; border-radius: 6px; border: 1px solid var(--oai-proposed-sidebar-search-border); }
</style>
