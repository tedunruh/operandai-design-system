<!--
  Composer — Figma: Composer (132:238). Bottom of the agent chat.
  Optional question sheet on top (pass `sheet`), a toolbar of context badges (pass `toolbar`, e.g. a neutral badge and an
  agent badge), then the chat row: input, Attach (ghost icon button), Send (dark icon button).
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Input from './Input.svelte';
  import IconButton from './IconButton.svelte';
  type Props = { placeholder?: string; value?: string; sheet?: Snippet; toolbar?: Snippet; onsend?: (text: string) => void; onattach?: () => void };
  let { placeholder = 'Ask the agent anything…', value = $bindable(''), sheet, toolbar, onsend, onattach }: Props = $props();

  function send(e: SubmitEvent) {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    onsend?.(text);
    value = '';
  }
</script>

<div class="oai-composer">
  {@render sheet?.()}
  {#if toolbar}<div class="toolbar">{@render toolbar()}</div>{/if}
  <form class="chat-row" onsubmit={send}>
    <Input class="grow" label="Message" hideLabel {placeholder} bind:value />
    <IconButton icon="paperclip" label="Attach a file" variant="ghost" onclick={onattach} />
    <IconButton icon="send" label="Send" variant="dark" type="submit" disabled={!value.trim()} />
  </form>
</div>

<style>
  .oai-composer { display: flex; flex-direction: column; gap: 4px; padding-bottom: 32px; }
  .toolbar { display: flex; align-items: center; gap: 8px; padding: 4px 0; }
  .chat-row { display: flex; align-items: center; gap: 8px; }
  .chat-row :global(.grow) { flex: 1; }
</style>
