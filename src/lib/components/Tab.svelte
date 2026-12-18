<!--
  Tab — Figma: Tab (106:848). 32px, 16px sides, text-sm/semibold.
  Active: 12% foreground fill with the control shadow. Inactive: subtle text. Hover: full text.
  Use inside TabList, which handles arrow keys and selection.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  type Props = { active?: boolean; id?: string; controls?: string; onclick?: () => void; onkeydown?: (e: KeyboardEvent) => void; children?: Snippet };
  let { active = false, id, controls, onclick, onkeydown, children }: Props = $props();
</script>

<button type="button" role="tab" class="oai-tab" class:active aria-selected={active} tabindex={active ? 0 : -1} {id} aria-controls={controls} {onclick} {onkeydown}>
  {@render children?.()}
</button>

<style>
  .oai-tab { display: inline-flex; align-items: center; justify-content: center; height: 32px; padding: 0 16px; border: 0; border-radius: 7px;
    background: transparent; color: var(--oai-color-fg-subtle); cursor: pointer; white-space: nowrap;
    font: inherit; font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); }
  .oai-tab:hover:not(.active) { background: var(--oai-color-hover-subtle); color: var(--oai-color-fg); }
  .active { background: color-mix(in srgb, var(--oai-color-fg) 12%, transparent); color: var(--oai-color-fg); box-shadow: var(--oai-shadow-control); }
  .oai-tab:focus-visible { outline: none; box-shadow: var(--oai-shadow-focus); }
</style>
