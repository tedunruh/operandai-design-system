<!--
  Folder item — Figma: Folder item (615:32155). Rows in a FolderList.
  Level: top (12px inset, chevron shown) | 1 (32px inset, chevron hidden). State: default | hover | active.
-->
<script lang="ts">
  import Icon from './Icon.svelte';
  import type { IconName } from '../icons/icons.js';
  type Props = { label: string; count?: number; level?: 0 | 1; active?: boolean; icon?: IconName; expanded?: boolean; onclick?: () => void };
  let { label, count, level = 0, active = false, icon = 'folder', expanded, onclick }: Props = $props();
</script>

<button type="button" class="oai-folder-item l{level}" class:active aria-current={active ? 'true' : undefined} aria-expanded={level === 0 ? expanded : undefined} {onclick}>
  <Icon name={icon} size={16} />
  <span class="label">{label}</span>
  {#if count !== undefined}<span class="count">{count}</span>{/if}
  <span class="chev" class:open={expanded}><Icon name="chevron-right" size={16} /></span>
</button>

<style>
  .oai-folder-item { display: flex; align-items: center; gap: 10px; width: 100%; height: 36px; padding: 8px 12px; border: 0; border-radius: 8px;
    background: transparent; cursor: pointer; text-align: left; color: var(--oai-color-fg-alt); }
  .l1 { padding-left: 32px; }
  .oai-folder-item:hover { background: var(--oai-proposed-chip-hover); }
  .active, .active:hover { background: var(--oai-proposed-chip-selected); }
  .label { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); }
  .count { font-size: 12px; line-height: 14px; font-weight: var(--oai-font-weight-medium); }
  .l1 .chev { visibility: hidden; }
  .chev { display: flex; transition: transform 120ms ease; }
  .chev.open { transform: rotate(90deg); }
</style>
