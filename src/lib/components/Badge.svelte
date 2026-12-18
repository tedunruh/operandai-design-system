<!--
  Badge — Figma: Badge (106:870).
  "Status only (run, task or process state). Do not use for type, actor, counts, versions or assignee — use Meta."
  Tone: neutral | outline | dark | success | warning | danger | info | agent. Size: default (24px pill) | large (32px, 8px radius).
  For run/task/process status prefer StatusBadge, which picks the tone for you.
  Pass `onclick` to make it a button (e.g. "1 agent question" opens the Question sheet). With `expanded`, it shows a
  ring in its own tone while the thing it opened is showing.
-->
<script lang="ts" module>
  export type BadgeTone = 'neutral' | 'outline' | 'dark' | 'success' | 'warning' | 'danger' | 'info' | 'agent';
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';
  type Props = { tone?: BadgeTone; size?: 'default' | 'large'; children?: Snippet; class?: string; onclick?: (e: MouseEvent) => void; expanded?: boolean; controls?: string };
  let { tone = 'neutral', size = 'default', children, class: cls = '', onclick, expanded, controls }: Props = $props();
</script>

{#if onclick}
  <button type="button" class="oai-badge as-button {tone === 'dark' ? 'is-dark' : tone} {size} {cls}" class:expanded {onclick}
    aria-expanded={expanded} aria-controls={controls}>{@render children?.()}</button>
{:else}
  <span class="oai-badge {tone === 'dark' ? 'is-dark' : tone} {size} {cls}">{@render children?.()}</span>
{/if}

<style>
  .as-button { font-family: inherit; cursor: pointer; }
  .as-button:hover { filter: brightness(0.97); }
  .as-button:focus-visible { outline: none; box-shadow: var(--oai-shadow-focus); }
  /* Open: a ring in the badge's own text color, 2px out, so it works on any surface. */
  .as-button.expanded { outline: 1.5px solid currentColor; outline-offset: 2px; }
  .oai-badge {
    display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;
    height: 24px; padding: 3px 10px; border-radius: 999px; border: 1px solid transparent;
    font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); font-weight: var(--oai-font-weight-medium);
  }
  .large { height: 32px; padding: 6px 10px; gap: 8px; border-radius: 8px; border: 0;
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-semibold); }

  .neutral { background: var(--oai-color-muted); color: var(--oai-color-fg); border-color: var(--oai-color-input-border); }
  .outline { background: var(--oai-color-bg); color: var(--oai-color-fg); border-color: var(--oai-color-input-border); }
  /* is-dark, not dark: .dark is the dark-mode switch in tokens.css. */
  .is-dark { background: var(--oai-color-fg); color: var(--oai-color-fg-inverse); }
  .large.is-dark { background: color-mix(in srgb, var(--oai-color-fg) 60%, transparent); }

  .success { background: var(--oai-status-success-bg); color: var(--oai-status-success-fg); border-color: color-mix(in srgb, var(--oai-status-success-fg) 20%, transparent); }
  .warning { background: var(--oai-status-warning-bg); color: var(--oai-status-warning-fg); border-color: color-mix(in srgb, var(--oai-status-warning-fg) 20%, transparent); }
  .danger  { background: var(--oai-status-danger-bg);  color: var(--oai-status-danger-fg);  border-color: color-mix(in srgb, var(--oai-status-danger-fg) 20%, transparent); }
  .info    { background: var(--oai-status-info-bg);    color: var(--oai-status-info-fg);    border-color: color-mix(in srgb, var(--oai-status-info-fg) 20%, transparent); }
  .agent   { background: var(--oai-color-agent-bg);  color: var(--oai-color-agent-fg); border-color: color-mix(in srgb, var(--oai-color-agent-accent) 20%, transparent); }

  .large.success { background: color-mix(in srgb, var(--oai-status-success-bg) 60%, transparent); }
  .large.warning { background: color-mix(in srgb, var(--oai-status-warning-bg) 60%, transparent); }
  .large.danger  { background: color-mix(in srgb, var(--oai-status-danger-bg) 60%, transparent); }
  .large.info    { background: color-mix(in srgb, var(--oai-status-info-bg) 60%, transparent); }
  .large.agent   { background: var(--oai-color-agent-bg); }
</style>
