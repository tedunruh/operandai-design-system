<!--
  Run step — Figma: Run step (786:30246). One step in a run's step list. Replaces Step row.
  Run status glyph, title, Run type, optional extra meta, description, duration and a More actions button.
  Clicking the row opens the step in the right panel, so the row itself is the button; there is no expand.
  selected: the step open in the panel (color/selected fill).
  current: the step the run is on now. A 3px bar on the left and a "Current" tag, so it reads apart from
  selection (the two can be the same row). Color follows the step's status tone.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import RunStatus, { runStatusDefs, type RunStatusName } from './RunStatus.svelte';
  import RunType, { type RunTypeName } from './RunType.svelte';
  import IconButton from './IconButton.svelte';

  type Props = {
    title: string;
    status: RunStatusName;
    type: RunTypeName;
    role?: string;
    description?: string;
    duration?: string;
    /** Extra meta after the type, e.g. "escalate". */
    note?: string;
    selected?: boolean;
    current?: boolean;
    onclick?: () => void;
    onmore?: () => void;
    actions?: Snippet;
  };
  let { title, status, type, role, description, duration, note, selected = false, current = false, onclick, onmore, actions }: Props = $props();
  const tone = $derived(runStatusDefs[status].tone);
</script>

<div class="oai-run-step tone-{tone}" class:selected class:current>
  <button type="button" class="hit" {onclick} aria-pressed={selected} aria-current={current ? 'step' : undefined}>
    <span class="status"><RunStatus {status} showLabel={false} /></span>
    <span class="content">
      <span class="title-row">
        <span class="title">{title}</span>
        <RunType {type} {role} />
        {#if note}<span class="sep" aria-hidden="true">•</span><span class="note">{note}</span>{/if}
        {#if current}<span class="sep" aria-hidden="true">•</span><span class="current-tag">Current</span>{/if}
      </span>
      {#if description}<span class="desc">{description}</span>{/if}
    </span>
  </button>
  <div class="trail">
    {#if duration}<span class="dur">{duration}</span>{/if}
    {@render actions?.()}
    {#if onmore}<IconButton icon="ellipsis" label="More actions for {title}" variant="ghost" shape="circle" onclick={onmore} />{/if}
  </div>
</div>

<style>
  .oai-run-step { position: relative; display: flex; align-items: center; gap: 24px; padding: 8px; border-radius: 4px; }
  .oai-run-step:hover { background: var(--oai-color-hover-subtle); }
  .selected, .selected:hover { background: var(--oai-color-selected); }
  .current::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; border-radius: 4px 0 0 4px; background: var(--tone); }
  .hit { flex: 1; min-width: 0; display: flex; gap: 8px; padding: 0; border: 0; background: none; text-align: left; cursor: pointer; color: inherit; font: inherit; }
  .hit:focus-visible { outline: none; box-shadow: var(--oai-shadow-focus); border-radius: 4px; }
  .status { display: flex; padding: 5px 0; flex: none; }
  .content { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .title-row { display: flex; align-items: center; gap: 12px; min-height: 24px; flex-wrap: wrap; }
  .title { font-size: var(--oai-font-size-base); line-height: var(--oai-font-line-height-base); font-weight: var(--oai-font-weight-semibold); color: var(--oai-color-fg); }
  .sep { margin: 0 -6px; font-size: var(--oai-font-size-xs); font-weight: var(--oai-font-weight-semibold); color: var(--oai-color-fg-alt); }
  .note, .desc, .dur { font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); color: var(--oai-color-fg-alt); }
  .current-tag { font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); font-weight: var(--oai-font-weight-semibold); color: var(--tone); }
  .trail { display: flex; align-items: center; gap: 8px; flex: none; }
  .tone-neutral { --tone: var(--oai-color-fg-alt); }
  .tone-warning { --tone: var(--oai-status-warning-fg); }
  .tone-info { --tone: var(--oai-status-info-fg); }
  .tone-success { --tone: var(--oai-status-success-fg); }
  .tone-danger { --tone: var(--oai-status-danger-fg); }
  .tone-purple { --tone: var(--oai-status-purple-fg); }
</style>
