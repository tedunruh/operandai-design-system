<!--
  Run row — Figma: Run row (419:6510).
  "One run (an instance of a process): where it is now, status, how long it has waited and on whom, who started it."
  Columns: Run (name, optional assignment Meta, process) · Status · Where it is · Waiting · last column
  (open tasks as a purple Meta, as in Figma, or who started it). Use with TableHeader and the same `columns`.
  Hover fills the row with color/hover-subtle.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import StatusBadge, { type Status } from './StatusBadge.svelte';
  import Meta from './Meta.svelte';
  import type { IconName } from '../icons/icons.js';

  type Props = {
    name: string; process: string; status: Status;
    stepType?: string; stepIcon?: IconName; stepName?: string;
    waited?: string; waitingOn?: string; startedBy?: string; assignment?: string; openTasks?: string;
    href?: string; columns?: string; actions?: Snippet;
  };
  let { name, process, status, stepType, stepIcon, stepName, waited, waitingOn, startedBy, assignment, openTasks, href, columns = '360fr 343fr 343fr 343fr 150fr', actions }: Props = $props();
</script>

<div class="oai-run-row" role="row" style:grid-template-columns={columns}>
  <div class="cell stack" role="cell">
    <span class="name-row">
      {#if href}<a class="primary lg" {href}>{name}</a>{:else}<span class="primary lg">{name}</span>{/if}
      {#if assignment}<Meta>{assignment}</Meta>{/if}
    </span>
    <span class="secondary">{process}</span>
  </div>
  <div class="cell" role="cell"><StatusBadge {status} size="large" /></div>
  <div class="cell stack gap6" role="cell">
    {#if stepType}<Meta icon={stepIcon}>{stepType}</Meta>{/if}
    {#if stepName}<span class="secondary xs">{stepName}</span>{/if}
  </div>
  <div class="cell stack gap6" role="cell">
    {#if waited}<span class="primary">{waited}</span>{/if}
    {#if waitingOn}<span class="secondary xs">{waitingOn}</span>{/if}
  </div>
  <div class="cell" role="cell">
    {#if openTasks}<Meta tone="purple">{openTasks}</Meta>{:else if startedBy}<Meta tone="purple" icon="user">{startedBy}</Meta>{/if}
    {@render actions?.()}
  </div>
</div>

<style>
  .oai-run-row { display: grid; align-items: center; column-gap: 36px; padding: 18px 24px; border-bottom: 1px solid var(--oai-color-input-border); }
  /* Hover: the same hover-subtle fill as Folder items and every other list row. */
  .oai-run-row:hover { background: var(--oai-color-hover-subtle); }
  .cell { min-width: 0; display: flex; align-items: center; }
  .stack { flex-direction: column; align-items: flex-start; gap: 4px; }
  .gap6 { gap: 6px; }
  .name-row { display: flex; align-items: center; gap: 8px; min-width: 0; max-width: 100%; }
  .primary { font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg); text-decoration: none; }
  .primary.lg { font-size: var(--oai-font-size-base); line-height: var(--oai-font-line-height-base); font-weight: var(--oai-font-weight-semibold); }
  a.primary:hover { text-decoration: underline; }
  .secondary { font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg-alt); }
  .secondary.xs { font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); }
  .primary, .secondary { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
</style>
