<!-- Account footer — Figma: Account footer (604:30196). Avatar + name at the bottom of the Sidebar; avatar only when collapsed. -->
<script lang="ts">
  import Avatar from './Avatar.svelte';
  let { name, collapsed = false, onclick }: { name: string; collapsed?: boolean; onclick?: () => void } = $props();
</script>

<button type="button" class="oai-account-footer" class:collapsed {onclick} aria-label={collapsed ? name : undefined}>
  <Avatar {name} size={32} />
  {#if !collapsed}<span class="name">{name}</span>{/if}
</button>

<style>
  .oai-account-footer { display: flex; align-items: center; gap: 10px; width: 100%; padding: 6px 12px 6px 8px; border: 0; background: transparent; cursor: pointer;
    border-radius: var(--oai-radius-input); color: var(--oai-color-muted); text-align: left; font-size: 13px; line-height: 1.5; font-weight: var(--oai-font-weight-medium); }
  .oai-account-footer:hover { background: var(--oai-proposed-sidebar-hover); }
  .collapsed { width: 44px; padding: 6px; }
  .name { white-space: nowrap; overflow: hidden; }
</style>
