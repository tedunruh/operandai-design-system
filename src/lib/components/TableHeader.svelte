<!--
  Header — Figma: Header (313:4857). Column titles above Run rows / Collection lists.
  text-sm/semibold in color/primary, bottom border border-soft, 6px 24px padding, 36px column gap.
  Pass the same `columns` template you give RunRow so the columns line up.
-->
<script lang="ts">
  type Props = { titles: string[]; columns?: string };
  let { titles, columns = '360fr 343fr 343fr 343fr 150fr' }: Props = $props();
</script>

<div class="oai-table-header" role="row" style:grid-template-columns={columns}>
  {#each titles as t}<span role="columnheader">{t}</span>{/each}
</div>

<style>
  .oai-table-header { display: grid; align-items: center; column-gap: 36px; padding: 6px 24px; min-height: 48px; border-bottom: 1px solid var(--oai-color-border-soft); }
  span { font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-semibold); color: var(--oai-color-primary); }
</style>
