<!--
  Collection page — Figma: Collection page (802:37714). A full page: Sidebar on the left, then the main column
  (36px 64px padding, 24px gap) with the page title in display type, an optional summary line with the
  Operandguy mark (text-2xl), the summary tiles, and the page's own content (the "Detail content" slot).
  A ghost Panel toggle sits top right (hidden in Figma's Runs page; pass `onpanel` to show it).
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import IconButton from './IconButton.svelte';
  import operandguy from '../assets/operandguy@4x.png';
  type Props = {
    title: string;
    summaryText?: string;
    summary?: Snippet;
    sidebar?: Snippet;
    onpanel?: () => void;
    children?: Snippet;
  };
  let { title, summaryText, summary, sidebar, onpanel, children }: Props = $props();
</script>

<div class="oai-collection-page">
  {@render sidebar?.()}
  <main class="main">
    <header class="heading">
      <h1>{title}</h1>
      {#if summaryText || summary}
        <div class="summary">
          {#if summaryText}<p class="summary-title"><img src={operandguy} alt="" width="20" height="20" />{summaryText}</p>{/if}
          {@render summary?.()}
        </div>
      {/if}
    </header>
    <div class="content">{@render children?.()}</div>
  </main>
  {#if onpanel}<div class="panel-toggle"><IconButton icon="panel-right" label="Show panel" variant="ghost" onclick={onpanel} /></div>{/if}
</div>

<style>
  .oai-collection-page { position: relative; display: flex; height: 100%; min-height: 0; background: var(--oai-color-bg); overflow: hidden; }
  .main { flex: 1; min-width: 0; overflow: auto; display: flex; flex-direction: column; gap: 24px; padding: 36px 64px; box-sizing: border-box; }
  .heading { display: flex; flex-direction: column; gap: 31px; }
  h1 { margin: 0; font-family: var(--oai-font-family-heading); font-size: var(--oai-font-size-5xl); line-height: var(--oai-font-line-height-5xl); font-weight: var(--oai-font-weight-normal); color: var(--oai-color-fg); }
  .summary { display: flex; flex-direction: column; gap: 16px; }
  .summary-title { display: flex; align-items: center; gap: 12px; margin: 0; font-family: var(--oai-font-family-heading); font-size: var(--oai-font-size-2xl); line-height: 36px; font-weight: var(--oai-font-weight-normal); color: var(--oai-color-fg); }
  .summary-title img { flex: none; object-fit: contain; }
  .content { display: flex; flex-direction: column; gap: 16px; }
  .panel-toggle { position: absolute; top: 33px; right: 33px; }
</style>
