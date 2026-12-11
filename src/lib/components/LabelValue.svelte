<!--
  Label Value — Figma: Label Value (634:37893).
  Type: stacked (fixed-width key column) | single (key hugs) | vertical (key above value; Figma "Variant2").
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  type Props = { label: string; type?: 'stacked' | 'single' | 'vertical'; keyWidth?: string; children?: Snippet };
  let { label, type = 'stacked', keyWidth = '130px', children }: Props = $props();
</script>

<div class="oai-label-value {type}" style:--key-w={keyWidth}>
  <dt>{label}</dt>
  <dd>{@render children?.()}</dd>
</div>

<style>
  .oai-label-value { display: flex; gap: 16px; padding: 6px 0; margin: 0; font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg); }
  dt { font-weight: var(--oai-font-weight-medium); flex: none; }
  dd { margin: 0; min-width: 0; flex: 1; }
  .stacked dt { width: var(--key-w); }
  .vertical { flex-direction: column; gap: 0; }
</style>
