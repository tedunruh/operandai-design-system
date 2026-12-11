<!--
  Select — Figma: Select (105:933). Native <select> styled to the 48px field with a caret.
  States: hover, focus, disabled. Placeholder shows in placeholder colour until a value is picked.
-->
<script lang="ts">
  import type { HTMLSelectAttributes } from 'svelte/elements';
  import Icon from './Icon.svelte';
  type Option = { value: string; label: string };
  type Props = HTMLSelectAttributes & { options: Option[]; label?: string; inline?: boolean; placeholder?: string; value?: string };
  let { options, label, inline = false, placeholder = 'Select an option', value = $bindable(''), id, disabled, ...rest }: Props = $props();
  const uid = $props.id();
  const selectId = $derived(id ?? `sel-${uid}`);
</script>

<div class="oai-select" class:inline class:disabled>
  {#if label}<label for={selectId}>{label}</label>{/if}
  <div class="field" class:empty={!value}>
    <select id={selectId} bind:value {disabled} {...rest}>
      <option value="" disabled hidden>{placeholder}</option>
      {#each options as o (o.value)}<option value={o.value}>{o.label}</option>{/each}
    </select>
    <span class="caret"><Icon name="chevron-down" size={20} /></span>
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
  .field:focus-within { border-color: var(--oai-color-input-border-hover); box-shadow: var(--oai-shadow-focus); }
  select { appearance: none; width: 100%; height: 100%; border: 0; outline: 0; background: transparent; padding: 0 46px 0 16px; cursor: pointer;
    font: inherit; font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg); }
  .empty select { color: var(--oai-color-placeholder); }
  .caret { position: absolute; right: 16px; pointer-events: none; color: color-mix(in srgb, var(--oai-color-fg) 40%, transparent); display: flex; }
  .disabled { opacity: 0.5; }
  .disabled .field { background: var(--oai-color-muted); box-shadow: none; }
</style>
