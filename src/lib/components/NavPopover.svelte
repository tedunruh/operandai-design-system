<!--
  Nav popover — Figma: Nav popover (237:2551).
  "Opens on hover (after ~300ms) or keyboard focus of a nav row, and on long-press for touch. Holds the status in
  words, so the dot is never the only signal. Esc closes it. Actions are optional: Claim for unclaimed tasks."
  This component is the popover body; position it with your floating/popover primitive (e.g. Bits UI Popover).
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import StatusDot from './StatusDot.svelte';
  type Props = { title: string; meta?: string; status: 'running' | 'human-input' | 'done' | 'failed'; statusLabel: string; context?: string[]; action?: Snippet };
  let { title, meta, status, statusLabel, context = [], action }: Props = $props();
</script>

<div class="oai-nav-popover" role="dialog" aria-label={title}>
  <p class="title">{title}</p>
  <div class="row">
    {#if meta}<span class="meta">{meta}</span>{/if}
    <span class="pill {status}"><StatusDot {status} label={statusLabel} />{statusLabel}</span>
  </div>
  {#if context.length}
    <p class="context">{#each context as c, i}{#if i > 0}<span aria-hidden="true">&nbsp;•&nbsp;</span>{/if}<span class:first={i === 0}>{c}</span>{/each}</p>
  {/if}
  {#if action}<div class="action">{@render action()}</div>{/if}
</div>

<style>
  .oai-nav-popover { display: flex; flex-direction: column; gap: 8px; width: 280px; padding: 12px; background: var(--oai-color-bg);
    border: 1px solid var(--oai-color-border-soft); border-radius: var(--oai-radius-card); box-shadow: var(--oai-shadow-popover); }
  p { margin: 0; }
  .title { font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg); }
  .row { display: flex; align-items: center; gap: 6px; }
  .meta, .context .first { color: var(--oai-color-fg-alt); }
  .meta, .context { font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); }
  .context { color: var(--oai-color-fg); white-space: nowrap; overflow: hidden; }
  .pill { display: inline-flex; align-items: center; gap: 2px; padding: 1px 5px; border-radius: 16px; border: 1px solid transparent;
    font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); color: var(--oai-color-fg-alt); }
  .pill.human-input { background: var(--oai-proposed-human-input-bg); border-color: color-mix(in srgb, var(--oai-proposed-human-input) 20%, transparent); }
  .action :global(.oai-button) { width: 100%; }
</style>
