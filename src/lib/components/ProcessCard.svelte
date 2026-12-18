<!--
  Process card — Figma: Process card (614:31695). A process in the Process Catalog.
  Eyebrow (version), status badge, overflow menu, title, description, full-width Start button.
-->
<script lang="ts">
  import StatusBadge, { type Status } from './StatusBadge.svelte';
  import IconButton from './IconButton.svelte';
  import Button from './Button.svelte';
  type Props = { title: string; description?: string; eyebrow?: string; status?: Status; actionLabel?: string; pinned?: boolean; onaction?: () => void; onpin?: () => void; onmenu?: () => void };
  let { title, description, eyebrow, status, actionLabel = 'Start process', pinned = false, onaction, onpin, onmenu }: Props = $props();
</script>

<article class="oai-process-card">
  <div class="content">
    <header>
      {#if eyebrow}<span class="eyebrow">{eyebrow}</span>{:else}<span class="eyebrow"></span>{/if}
      {#if status}<StatusBadge {status} size="large" />{/if}
      {#if onmenu}<IconButton icon="ellipsis" label="More actions for {title}" variant="ghost" onclick={onmenu} />{:else}<IconButton icon={pinned ? 'pin-filled' : 'pin'} label={pinned ? `Unpin ${title}` : `Pin ${title}`} aria-pressed={pinned} variant="ghost" onclick={onpin} />{/if}
    </header>
    <div class="body">
      <h3>{title}</h3>
      {#if description}<p>{description}</p>{/if}
    </div>
  </div>
  <Button variant="secondary" size="small" full onclick={onaction}>{actionLabel}</Button>
</article>

<style>
  .oai-process-card { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; min-height: 225px; padding: 24px;
    background: var(--oai-color-bg); border: 1px solid var(--oai-color-border); border-radius: 12px; box-shadow: var(--oai-shadow-card); }
  .content { display: flex; flex-direction: column; gap: 8px; }
  header { display: flex; align-items: center; gap: 12px; }
  .eyebrow { flex: 1; font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); font-weight: var(--oai-font-weight-semibold); color: var(--oai-color-fg-subtle); text-transform: uppercase; }
  .body { display: flex; flex-direction: column; gap: 4px; }
  h3, p { margin: 0; }
  h3 { font-size: var(--oai-font-size-base); line-height: var(--oai-font-line-height-base); font-weight: var(--oai-font-weight-semibold); color: var(--oai-color-fg); }
  p { font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg-alt); }
</style>
