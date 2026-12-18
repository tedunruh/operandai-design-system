<!--
  Select — Figma: Select (105:933). The 48px field with a caret; opens the Dropdown menu (106:907) as its list,
  4px below the field and the same width, in place of the system menu.
  States: hover, focus, open, disabled. Placeholder shows in placeholder color until a value is picked.
  Keyboard: Enter, Space or ↓ opens; ↑ ↓ move; Enter picks; Esc or Tab closes. A hidden input carries `name` for forms.
-->
<script lang="ts">
  import { tick } from 'svelte';
  import Icon from './Icon.svelte';
  import DropdownMenu from './DropdownMenu.svelte';
  type Option = { value: string; label: string; disabled?: boolean };
  type Props = { options: Option[]; label?: string; inline?: boolean; placeholder?: string; value?: string; id?: string; name?: string; disabled?: boolean; onchange?: (value: string) => void };
  let { options, label, inline = false, placeholder = 'Select an option', value = $bindable(''), id, name, disabled = false, onchange }: Props = $props();
  const uid = $props.id();
  const triggerId = $derived(id ?? `sel-${uid}`);
  const listId = $derived(`${triggerId}-list`);
  const current = $derived(options.find((o) => o.value === value));

  let open = $state(false);
  let root: HTMLDivElement;
  let trigger: HTMLButtonElement;

  async function show() {
    if (disabled || open) return;
    open = true;
    await tick();
    const items = [...root.querySelectorAll<HTMLButtonElement>('[role="option"]:not(:disabled)')];
    (items.find((b) => b.getAttribute('aria-selected') === 'true') ?? items[0])?.focus();
  }
  function hide(refocus = true) { open = false; if (refocus) trigger?.focus(); }
  function pick(o: Option) { value = o.value; onchange?.(o.value); hide(); }
  function triggerKey(e: KeyboardEvent) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show(); }
  }
  function rootKey(e: KeyboardEvent) { if (e.key === 'Tab' && open) hide(false); }
  function outside(e: PointerEvent) { if (open && !root.contains(e.target as Node)) hide(false); }
</script>

<svelte:window onpointerdown={outside} />

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="oai-select" class:inline class:disabled bind:this={root} onkeydown={rootKey}>
  {#if label}<label for={triggerId}>{label}</label>{/if}
  <div class="field" class:open>
    <button bind:this={trigger} id={triggerId} type="button" class="trigger" class:empty={!current} {disabled}
      role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
      onclick={() => (open ? hide() : show())} onkeydown={triggerKey}>
      <span class="value">{current?.label ?? placeholder}</span>
      <span class="caret"><Icon name="chevron-down" size={20} /></span>
    </button>
    {#if name}<input type="hidden" {name} {value} />{/if}
    {#if open}
      <div class="list">
        <DropdownMenu role="listbox" id={listId} label={label ?? placeholder} fill onclose={() => hide()}
          items={options.map((o) => ({ label: o.label, disabled: o.disabled, selected: o.value === value, onselect: () => pick(o) }))} />
      </div>
    {/if}
  </div>
</div>

<style>
  .oai-select { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  .inline { flex-direction: row; align-items: center; gap: 8px; }
  label { font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg); white-space: nowrap; }
  .field { position: relative; display: flex; align-items: center; height: 48px; background: var(--oai-color-bg);
    border: 1px solid var(--oai-color-input-border); border-radius: var(--oai-radius-input); box-shadow: var(--oai-shadow-field); }
  .inline .field { flex: 1; }
  .field:hover { border-color: var(--oai-color-input-border-hover); }
  .field:focus-within, .field.open { border-color: var(--oai-color-input-border-hover); box-shadow: var(--oai-shadow-focus); }
  .trigger { display: flex; align-items: center; gap: 8px; width: 100%; height: 100%; border: 0; outline: 0; background: transparent; padding: 0 16px; cursor: pointer;
    font: inherit; font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg); text-align: left; border-radius: inherit; }
  .value { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .empty { color: var(--oai-color-fg-muted); }
  .caret { display: flex; color: color-mix(in srgb, var(--oai-color-fg) 40%, transparent); transition: transform 150ms ease; }
  .open .caret { transform: rotate(180deg); }
  .trigger:disabled { cursor: not-allowed; }
  /* 4px below the field's outer edge (100% stops inside its 1px border). */
  .list { position: absolute; top: calc(100% + 5px); left: -1px; right: -1px; z-index: 40; }
  .disabled { opacity: 0.5; }
  .disabled .field { background: var(--oai-color-muted); box-shadow: none; }
  @media (prefers-reduced-motion: reduce) { .caret { transition: none; } }
</style>
