<!--
  Step row — Figma: Step row (73:101). One step in a run.
  State: done | active | waiting | failed | pending. The glyph changes with the state as well as the colour (Keel K4).
-->
<script lang="ts">
  type State = 'done' | 'active' | 'waiting' | 'failed' | 'pending';
  type Props = { title: string; description?: string; duration?: string; state?: State };
  let { title, description, duration, state = 'pending' }: Props = $props();
  const glyph = { done: '✓', active: '●', waiting: '◷', failed: '✕', pending: '○' };
  const words = { done: 'Done', active: 'Running', waiting: 'Waiting', failed: 'Failed', pending: 'Not started' };
</script>

<div class="oai-step-row {state}">
  <span class="status" role="img" aria-label={words[state]}>{glyph[state]}</span>
  <div class="text">
    <span class="title">{title}</span>
    {#if description}<span class="desc">{description}</span>{/if}
  </div>
  {#if duration}<span class="dur">{duration}</span>{/if}
</div>

<style>
  .oai-step-row { display: flex; align-items: center; gap: 12px; padding: 10px 16px; }
  .status { width: 22px; height: 22px; flex: none; border-radius: 11px; display: flex; align-items: center; justify-content: center;
    font-size: 11px; line-height: 1.5; font-weight: var(--oai-font-weight-bold); }
  .done .status { background: var(--oai-status-success-bg); color: var(--oai-status-success-fg); }
  .active .status { background: var(--oai-status-info-bg); color: var(--oai-status-info-fg); }
  .waiting .status { background: var(--oai-status-warning-bg); color: var(--oai-status-warning-fg); }
  .failed .status { background: var(--oai-status-danger-bg); color: var(--oai-status-danger-fg); }
  .pending .status { background: var(--oai-color-muted); color: var(--oai-color-muted-fg); }
  .text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .title { font-size: 13px; line-height: 1.5; font-weight: var(--oai-font-weight-semibold); color: var(--oai-color-fg); }
  .desc, .dur { font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); color: var(--oai-color-muted-fg); }
</style>
