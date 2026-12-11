<!--
  Status dot — Figma: Status dot (237:2536 / 610:30536). 16×16.
  "Shape differs as well as colour (WCAG 1.4.1). Always pair with an accessible name and the popover text." (Keel K4)
  running: half-filled info ring · human-input: amber ring · done: filled success · failed: red square.
-->
<script lang="ts">
  type Props = { status: 'running' | 'human-input' | 'done' | 'failed'; label?: string };
  let { status, label }: Props = $props();
  const names = { running: 'Running', 'human-input': 'Waiting on a person', done: 'Done', failed: 'Failed' };
</script>

<span class="oai-status-dot" role="img" aria-label={label ?? names[status]}>
  {#if status === 'running'}
    <svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="4.25" fill="none" stroke="var(--oai-status-info-fg)" stroke-width="1.5" /><path d="M8 3a5 5 0 0 0 0 10Z" fill="var(--oai-status-info-fg)" /></svg>
  {:else if status === 'human-input'}
    <svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="4.75" fill="none" stroke="var(--oai-proposed-human-input)" stroke-width="1.5" /></svg>
  {:else if status === 'done'}
    <svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="var(--oai-status-success-fg)" /></svg>
  {:else}
    <svg width="16" height="16" viewBox="0 0 16 16"><rect x="4" y="4" width="8" height="8" fill="var(--oai-status-danger-fg)" /></svg>
  {/if}
</span>

<style>
  .oai-status-dot { display: inline-flex; width: 16px; height: 16px; flex: none; }
</style>
