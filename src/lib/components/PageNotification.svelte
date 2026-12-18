<!--
  Page level notification — Figma: Page level notification (777:28340).
  A full-width bar at the top of a detail page: large Run status, one line of text, one action on the right.
  Type sets the 1.5px bottom rule: default (primary), info, warning, danger. Fill is the subtle hover gray.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import RunStatus, { type RunStatusName } from './RunStatus.svelte';
  type Props = { type?: 'default' | 'info' | 'warning' | 'danger'; status: RunStatusName; message: string; action?: Snippet };
  let { type = 'default', status, message, action }: Props = $props();
</script>

<div class="oai-page-notification {type}" role={type === 'danger' || type === 'warning' ? 'alert' : 'status'}>
  <div class="lead">
    <RunStatus {status} size="large" />
    <span class="msg">{message}</span>
  </div>
  {@render action?.()}
</div>

<style>
  .oai-page-notification { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 16px;
    background: var(--oai-color-sidebar-hover); border-bottom: 1.5px solid var(--oai-color-fg); }
  .info { border-bottom-color: var(--oai-status-info-fg); }
  .warning { border-bottom-color: var(--oai-status-warning-fg); }
  .danger { border-bottom-color: var(--oai-status-danger-fg); }
  .lead { display: flex; align-items: center; gap: 12px; min-width: 0; }
  .msg { font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg-alt); }
</style>
