<!--
  Dropdown menu — Figma: Dropdown menu (106:907). 4px padding, 12px radius, border and popover shadow.
  Items are Menu items; pass `'separator'` for a divider. Up and down arrows move between items, Escape closes.
  `role="listbox"` turns it into the options list of a Select; `fill` makes it as wide as its container.
-->
<script lang="ts">
  import MenuItem from './MenuItem.svelte';
  type Item = { label: string; shortcut?: string[]; disabled?: boolean; selected?: boolean; id?: string; onselect?: () => void } | 'separator';
  type Props = { items: Item[]; label?: string; role?: 'menu' | 'listbox'; id?: string; fill?: boolean; onclose?: () => void };
  let { items, label = 'Menu', role = 'menu', id, fill = false, onclose }: Props = $props();
  let el: HTMLDivElement;
  const itemRole = $derived(role === 'listbox' ? 'option' : 'menuitem');
  const key = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); onclose?.(); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const all = [...el.querySelectorAll<HTMLButtonElement>(`[role="${itemRole}"]:not(:disabled)`)];
    const i = all.indexOf(document.activeElement as HTMLButtonElement);
    all[(i + (e.key === 'ArrowDown' ? 1 : -1) + all.length) % all.length]?.focus();
  };
</script>

<div class="oai-dropdown-menu" class:fill {role} {id} aria-label={label} tabindex="-1" bind:this={el} onkeydown={key}>
  {#each items as item}
    {#if item === 'separator'}<div class="sep" role="separator"></div>{:else}<MenuItem {...item} role={itemRole} />{/if}
  {/each}
</div>

<style>
  .oai-dropdown-menu { display: flex; flex-direction: column; min-width: 230px; padding: 4px; border-radius: 12px;
    background: var(--oai-color-bg); border: 1px solid var(--oai-color-input-border); box-shadow: var(--oai-shadow-popover); }
  .fill { width: 100%; min-width: 0; box-sizing: border-box; }
  .sep { height: 1px; margin: 4px 0; background: var(--oai-color-border); }
</style>
