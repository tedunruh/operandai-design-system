<!--
  Sidebar — Figma: Sidebar (172:1185). Dark in both themes.
  Expanded 252px / collapsed 72px. Order top to bottom: logo slot, Global search, views (Nav items),
  tasks section, Account footer pinned to the bottom.
  The logo slot shows a plain placeholder by default: no Operandai logo is rendered in the system yet.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import GlobalSearch from './GlobalSearch.svelte';
  import AccountFooter from './AccountFooter.svelte';

  type Props = { collapsed?: boolean; userName: string; logo?: Snippet; views?: Snippet; children?: Snippet; onsearch?: () => void; label?: string };
  let { collapsed = false, userName, logo, views, children, onsearch, label = 'Main' }: Props = $props();
</script>

<nav class="oai-sidebar" class:collapsed aria-label={label}>
  <div class="heading">
    <div class="logo">
      {#if logo}{@render logo()}{:else}<span class="logo-placeholder">LOGO</span>{/if}
    </div>
    <GlobalSearch {collapsed} onclick={onsearch} />
  </div>
  {#if views}<div class="views">{@render views()}</div>{/if}
  <div class="section">{@render children?.()}</div>
  <AccountFooter name={userName} {collapsed} />
</nav>

<style>
  .oai-sidebar { display: flex; flex-direction: column; gap: 24px; width: 252px; height: 100%; padding: 32px 6px;
    background: var(--oai-proposed-sidebar-bg); border-right: 1px solid var(--oai-color-border); color: var(--oai-color-canvas); }
  .collapsed { width: 72px; padding: 32px 12px; align-items: center; }
  .heading { display: flex; flex-direction: column; gap: 12px; width: 100%; }
  .logo { height: 44px; display: flex; align-items: center; padding: 0 12px; }
  .collapsed .logo { padding: 0; justify-content: center; }
  .logo-placeholder { display: inline-flex; align-items: center; justify-content: center; height: 28px; padding: 0 10px; border: 1px dashed var(--oai-proposed-sidebar-muted-fg);
    border-radius: 6px; color: var(--oai-proposed-sidebar-muted-fg); font-size: 11px; font-weight: var(--oai-font-weight-semibold); letter-spacing: 0.05em; }
  .views { display: flex; flex-direction: column; gap: 4px; width: 100%; }
  .section { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; gap: 2px; width: 100%; }
</style>
