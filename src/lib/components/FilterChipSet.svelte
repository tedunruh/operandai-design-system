<!--
  Filter chip set — Figma: Filter chip set (515:8248). A row of FilterChips with 8px gap; one selected at a time.
-->
<script lang="ts">
  import FilterChip from './FilterChip.svelte';
  type Option = { value: string; label: string; count?: number };
  type Props = { options: Option[]; value?: string; size?: 'default' | '40'; label?: string; onchange?: (value: string) => void };
  let { options, value = $bindable(options[0]?.value), size = 'default', label = 'Filter', onchange }: Props = $props();
</script>

<div class="oai-chip-set" role="group" aria-label={label}>
  {#each options as o (o.value)}
    <FilterChip label={o.label} count={o.count} {size} selected={o.value === value} onclick={() => { value = o.value; onchange?.(o.value); }} />
  {/each}
</div>

<style>
  .oai-chip-set { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
</style>
