<!--
  Timestamp — Figma: Timestamp (645:11808).
  Under 1 min "Just now"; under 60 min "N min ago"; under 24 h "N hrs ago"; under 7 days "N days ago"; else "Nov 23, 2026".
  Hover/focus shows the full date and time. Uses <time datetime>. Refreshes every minute.
-->
<script lang="ts">
  import { relativeTime, fullTime } from '../time.js';
  let { date }: { date: Date | string } = $props();
  const d = $derived(typeof date === 'string' ? new Date(date) : date);
  let now = $state(new Date());
  $effect(() => {
    const id = setInterval(() => (now = new Date()), 60_000);
    return () => clearInterval(id);
  });
</script>

<time class="oai-timestamp" datetime={d.toISOString()} title={fullTime(d)}>{relativeTime(d, now)}</time>

<style>
  .oai-timestamp { color: var(--oai-color-fg-alt); font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); white-space: nowrap; }
</style>
