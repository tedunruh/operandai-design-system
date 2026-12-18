<!--
  Detail header — Figma: Detail Header (763:25033). The top of a run or task detail page.
  Title (30px) with a status badge and a small icon action, a description, actions on the right,
  and a summary row underneath (progress on the left, time on the right).
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  type Props = { title: string; description?: string; badge?: Snippet; titleAction?: Snippet; actions?: Snippet; progress?: Snippet; time?: Snippet };
  let { title, description, badge, titleAction, actions, progress, time }: Props = $props();
</script>

<header class="oai-detail-header">
  <div class="top">
    <div class="lead">
      <div class="title-row">
        <h1>{title}</h1>
        {#if badge}<span class="badge">{@render badge()}</span>{/if}
        {@render titleAction?.()}
      </div>
      {#if description}<p>{description}</p>{/if}
    </div>
    {#if actions}<div class="actions">{@render actions()}</div>{/if}
  </div>
  {#if progress || time}
    <div class="summary">
      <div class="progress">{@render progress?.()}</div>
      <div class="time">{@render time?.()}</div>
    </div>
  {/if}
</header>

<style>
  .oai-detail-header { display: flex; flex-direction: column; gap: 8px; }
  .top { display: flex; align-items: flex-start; gap: 48px; }
  .lead { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; padding-right: 48px; }
  .title-row { display: flex; align-items: flex-start; gap: 16px; }
  h1 { margin: 0; font-family: var(--oai-font-family-heading); font-size: var(--oai-font-size-3xl); line-height: var(--oai-font-line-height-3xl); font-weight: var(--oai-font-weight-normal); color: var(--oai-color-fg); }
  .badge { display: flex; align-items: center; padding: 2px 0; min-height: 36px; }
  p { margin: 0; max-width: 489px; font-size: var(--oai-font-size-base); line-height: var(--oai-font-line-height-base); color: var(--oai-color-fg-alt); }
  .actions { display: flex; align-items: center; gap: 4px; }
  .summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 0;
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg-alt); }
  .time { display: flex; align-items: center; gap: 10px; font-size: var(--oai-font-size-xs); }
</style>
