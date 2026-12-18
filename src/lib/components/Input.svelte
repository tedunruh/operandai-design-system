<!--
  Input — Figma: Input (105:884). Label above a 48px field. `multiline` shows a growing text box
  (Content=Filled with long text in Figma, e.g. the Complete task form).
  States: hover, focus (ring), error (destructive border), disabled (muted fill, 50% opacity).
-->
<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import type { IconName } from '../icons/icons.js';

  type Props = HTMLInputAttributes & { label?: string; hideLabel?: boolean; error?: string; icon?: IconName; trailing?: Snippet; value?: string; multiline?: boolean; rows?: number };
  let { label, hideLabel = false, error, icon, trailing, id, value = $bindable(''), disabled, multiline = false, rows = 3, class: cls = '', ...rest }: Props = $props();
  const uid = $props.id();
  const inputId = $derived(id ?? `in-${uid}`);
</script>

<div class="oai-input {cls}" class:disabled class:invalid={!!error}>
  {#if label}<label for={inputId} class:oai-sr-only={hideLabel}>{label}</label>{/if}
  {#if multiline}
    <div class="field multi"><textarea id={inputId} bind:value {disabled} {rows} aria-invalid={error ? true : undefined} aria-describedby={error ? `${inputId}-err` : undefined} placeholder={rest.placeholder}></textarea></div>
  {:else}
    <div class="field">
      {#if icon}<Icon name={icon} />{/if}
      <input id={inputId} bind:value {disabled} aria-invalid={error ? true : undefined} aria-describedby={error ? `${inputId}-err` : undefined} {...rest} />
      {@render trailing?.()}
    </div>
  {/if}
  {#if error}<p id="{inputId}-err" class="error">{error}</p>{/if}
</div>

<style>
  .oai-input { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  label { font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg); }
  .field { display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 16px; background: var(--oai-color-bg);
    border: 1px solid var(--oai-color-input-border); border-radius: var(--oai-radius-input); box-shadow: var(--oai-shadow-field); color: var(--oai-color-fg-alt); }
  .field:hover { border-color: var(--oai-color-input-border-hover); }
  .field:focus-within { border-color: var(--oai-color-input-border-hover); box-shadow: var(--oai-shadow-focus); }
  input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; padding: 0;
    font: inherit; font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg); }
  .multi { height: auto; padding: 12px 13px; align-items: stretch; }
  textarea { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; padding: 0; resize: none;
    font: inherit; font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg); }
  input::placeholder { color: var(--oai-color-fg-muted); }
  .invalid .field { border-color: var(--oai-color-destructive); }
  .error { margin: 0; font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); color: var(--oai-status-danger-fg); }
  .disabled { opacity: 0.5; }
  .disabled .field { background: var(--oai-color-muted); box-shadow: none; }
</style>
