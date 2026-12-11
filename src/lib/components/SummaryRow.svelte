<!-- Summary row — Figma: Summary row (610:30637). Summary tiles side by side, 24px apart, equal width. -->
<script lang="ts">
  import type { Snippet } from 'svelte';
  let { children, label }: { children?: Snippet; label?: string } = $props();
</script>

<div class="oai-summary-row" role="group" aria-label={label}>{@render children?.()}</div>

<style>
  .oai-summary-row { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 260px); gap: 24px; }
</style>
