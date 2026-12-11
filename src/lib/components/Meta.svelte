<!--
  Meta — Figma: Meta (263:2538).
  "Secondary info (type, actor, count, version, assignee). Leading icon slot and Label text.
  Tone sets colour; status itself uses Status badge."
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import type { IconName } from '../icons/icons.js';
  type Props = { tone?: 'neutral' | 'warning' | 'info' | 'success' | 'danger' | 'purple'; icon?: IconName; children?: Snippet };
  let { tone = 'neutral', icon, children }: Props = $props();
</script>

<span class="oai-meta {tone}">
  {#if icon}<Icon name={icon} size={14} />{/if}
  <span>{@render children?.()}</span>
</span>

<style>
  .oai-meta { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap;
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); }
  .neutral { color: var(--oai-color-fg-alt); }
  .warning { color: var(--oai-status-warning-fg); }
  .info { color: var(--oai-status-info-fg); }
  .success { color: var(--oai-status-success-fg); }
  .danger { color: var(--oai-status-danger-fg); }
  .purple { color: var(--oai-status-purple-fg); }
</style>
