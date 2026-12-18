<!--
  Summary tile — Figma: Summary tile (610:30608). Big number + label. States: default, hover, focus (strong border).
  Clickable when given href or onclick (e.g. to filter the list below).
-->
<script lang="ts">
  type Props = { value: string | number; label: string; href?: string; onclick?: () => void; selected?: boolean };
  let { value, label, href, onclick, selected = false }: Props = $props();
</script>

<!-- svelte-ignore a11y_no_static_element_interactions (renders as <a> or <button>; keys 1–9 pick an option) -->
<svelte:element this={href ? 'a' : onclick ? 'button' : 'div'} {href} type={!href && onclick ? 'button' : undefined}
  class="oai-summary-tile" class:interactive={!!(href || onclick)} class:selected aria-pressed={onclick && !href ? selected : undefined} {onclick}>
  <span class="value">{value}</span>
  <span class="label">{label}</span>
</svelte:element>

<style>
  .oai-summary-tile { display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 12px 20px; border-radius: 12px; border: 1px solid transparent;
    background: var(--oai-color-selected); text-align: left; text-decoration: none; font: inherit; }
  .interactive { cursor: pointer; }
  .interactive:hover { background: var(--oai-color-muted-hover); }
  .selected, .interactive:focus-visible { border-color: var(--oai-color-border-strong); outline: none; }
  .value { font-family: var(--oai-font-family-heading); font-size: var(--oai-font-size-5xl); line-height: var(--oai-font-line-height-5xl); font-weight: var(--oai-font-weight-normal); color: var(--oai-color-fg); }
  .label { font-size: var(--oai-font-size-base); line-height: 19px; font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg-alt); }
</style>
