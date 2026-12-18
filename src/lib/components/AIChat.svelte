<!--
  AI chat — Figma: AI Chat (819:54398). A message from the Operandai agent: avatar on the left, name, body,
  then an optional status line (Meta) and timestamp underneath, indented to the text.
  The counterpart of Human chat, which sits on the right.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Avatar from './Avatar.svelte';
  import Timestamp from './Timestamp.svelte';
  type Props = { name?: string; sentAt?: Date | string; status?: Snippet; children?: Snippet };
  let { name = 'Operandai agent', sentAt, status, children }: Props = $props();
</script>

<div class="oai-ai-chat">
  <div class="row">
    <Avatar {name} type="icon" size={32} />
    <div class="message">
      <span class="name">{name}</span>
      <div class="body">{@render children?.()}</div>
    </div>
  </div>
  {#if status || sentAt}
    <div class="foot">
      {@render status?.()}
      {#if sentAt}<Timestamp date={sentAt} />{/if}
    </div>
  {/if}
</div>

<style>
  .oai-ai-chat { display: flex; flex-direction: column; gap: 12px; max-width: 760px; }
  .row { display: flex; align-items: flex-start; gap: 12px; }
  .row :global(.oai-avatar) { background: var(--oai-color-muted-hover); }
  .message { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; padding: 6px 0; }
  .name { font-size: var(--oai-font-size-13px); line-height: 1.5; font-weight: var(--oai-font-weight-semibold); color: var(--oai-color-fg); }
  .body { max-width: 556px; font-size: var(--oai-font-size-base); line-height: 1.6; color: var(--oai-color-fg); }
  .foot { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 0 48px; }
</style>
