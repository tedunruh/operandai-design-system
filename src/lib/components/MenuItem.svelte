<!--
  Menu item — Figma: Menu item (106:906). 40px row, 12px sides, 5px radius, text-sm/medium.
  Highlighted (hover or keyboard focus) uses color/hover-subtle. Optional shortcut keys as small key caps. Disabled = 50% opacity.
  Inside a Select it is a listbox option (role="option"); the chosen one shows color/selected, like the active Folder item.
-->
<script lang="ts">
  type Props = { label: string; shortcut?: string[]; disabled?: boolean; selected?: boolean; role?: 'menuitem' | 'option'; id?: string; onselect?: () => void };
  let { label, shortcut, disabled = false, selected = false, role = 'menuitem', id, onselect }: Props = $props();
</script>

<button type="button" {role} {id} class="oai-menu-item" class:selected {disabled} aria-selected={role === 'option' ? selected : undefined} tabindex={role === 'option' ? -1 : undefined} onclick={onselect}>
  <span class="label">{label}</span>
  {#if shortcut?.length}
    <span class="keys" aria-label={'Shortcut ' + shortcut.join(' ')}>{#each shortcut as k}<kbd>{k}</kbd>{/each}</span>
  {/if}
</button>

<style>
  .oai-menu-item { display: flex; align-items: center; gap: 10px; width: 100%; height: 40px; padding: 0 12px; border: 0; border-radius: 5px;
    background: transparent; color: var(--oai-color-fg); text-align: left; cursor: pointer;
    font: inherit; font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); }
  .oai-menu-item:hover:not(:disabled), .oai-menu-item:focus-visible { background: var(--oai-color-hover-subtle); outline: none; }
  .selected, .selected:hover:not(:disabled) { background: var(--oai-color-selected); }
  .oai-menu-item:disabled { opacity: 0.5; cursor: not-allowed; }
  .label { flex: 1; min-width: 0; }
  .keys { display: flex; gap: 4px; }
  kbd { display: inline-flex; align-items: center; justify-content: center; min-width: 20px; height: 20px; padding: 0 4px; border-radius: 5px;
    background: var(--oai-color-bg); border: 1px solid var(--oai-color-border); box-shadow: var(--oai-shadow-control);
    font-family: inherit; font-size: var(--oai-font-size-11px); font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg-muted); }
</style>
