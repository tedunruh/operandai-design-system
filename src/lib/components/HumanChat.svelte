<!--
  Human chat — Figma: Human chat (648:12414). A message the person sent: right-aligned white bubble,
  avatar on the right, timestamp underneath. (White = the person acting, Keel K2.)
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Avatar from './Avatar.svelte';
  import Timestamp from './Timestamp.svelte';
  let { author = 'You', sentAt, children }: { author?: string; sentAt?: Date | string; children?: Snippet } = $props();
</script>

<div class="oai-human-chat">
  <div class="row">
    <div class="bubble">{@render children?.()}</div>
    <Avatar name={author} type="icon" size={32} />
  </div>
  {#if sentAt}<div class="time"><Timestamp date={sentAt} /></div>{/if}
</div>

<style>
  .oai-human-chat { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
  .row { display: flex; align-items: center; justify-content: flex-end; gap: 14px; max-width: 100%; }
  .bubble { padding: 8px 18px; border-radius: 8px; background: var(--oai-color-bg); color: var(--oai-color-primary);
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); max-width: 560px; }
  .row :global(.oai-avatar) { background: var(--oai-color-muted-hover); }
  .time { padding: 0 48px; }
</style>
