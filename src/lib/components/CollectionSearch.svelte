<!--
  Collection search — Figma: Collection search (314:2840).
  "Search field fills the row; inline filters sit on the right. Set the placeholder to what the page actually
  searches (e.g. 'Search tasks…')." Pass filters as a snippet of InlineFilter components.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Input from './Input.svelte';
  type Props = { placeholder: string; value?: string; filters?: Snippet };
  let { placeholder, value = $bindable(''), filters }: Props = $props();
</script>

<div class="oai-collection-search" role="search">
  <Input class="grow" type="search" label={placeholder} hideLabel icon="search" {placeholder} bind:value />
  {@render filters?.()}
</div>

<style>
  .oai-collection-search { display: flex; align-items: center; gap: 16px; }
  .oai-collection-search :global(.grow) { flex: 1; }
</style>
