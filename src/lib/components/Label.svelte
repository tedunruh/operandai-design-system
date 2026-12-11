<!-- Label — Figma: Label (105:974). text-sm/medium in color/fg. -->
<script lang="ts">
  import type { Snippet } from 'svelte';
  let { for: htmlFor, children }: { for?: string; children?: Snippet } = $props();
</script>

<label class="oai-label" for={htmlFor}>{@render children?.()}</label>

<style>
  .oai-label { font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg); white-space: nowrap; }
</style>
