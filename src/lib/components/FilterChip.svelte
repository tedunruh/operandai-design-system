<!--
  Filter chip — Figma: Filter chip (514:8207). Size: default (29px) | 40. Optional count.
  Use inside FilterChipSet, which handles single selection.
-->
<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  type Props = HTMLButtonAttributes & { label: string; selected?: boolean; count?: number; size?: 'default' | '40' };
  let { label, selected = false, count, size = 'default', type = 'button', ...rest }: Props = $props();
</script>

<button {type} class="oai-chip s{size}" class:selected aria-pressed={selected} {...rest}>
  <span class="label">{label}</span>
  {#if count !== undefined}<span class="count">{count}</span>{/if}
</button>

<style>
  .oai-chip { display: inline-flex; align-items: center; gap: 6px; border: 0; border-radius: 999px; background: transparent; cursor: pointer; white-space: nowrap;
    color: var(--oai-color-fg); font-weight: var(--oai-font-weight-medium); }
  .sdefault { height: 29px; padding: 6px 12px; font-size: 14px; line-height: 17px; }
  .s40 { height: 40px; padding: 0 16px; gap: 8px; font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); }
  .count { font-size: 12px; line-height: 14px; color: var(--oai-color-fg-muted); }
  .oai-chip:hover:not(.selected) { background: var(--oai-color-hover-subtle); }
  .selected { background: var(--oai-color-selected); color: var(--oai-color-fg); }
  .selected .count { color: var(--oai-color-fg); opacity: 0.7; }
</style>
