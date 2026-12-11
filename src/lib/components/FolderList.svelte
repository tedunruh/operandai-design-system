<!--
  Folder list — Figma: Folder list (615:32221). Fixed views on top, a divider, a "Folders" label, then folders
  with their child folders indented. 2px gap between rows.
-->
<script lang="ts">
  import FolderItem from './FolderItem.svelte';
  import type { IconName } from '../icons/icons.js';
  type Folder = { id: string; label: string; count?: number; icon?: IconName; children?: Folder[] };
  type Props = { views?: Folder[]; folders?: Folder[]; selected?: string; heading?: string; onselect?: (id: string) => void };
  let { views = [], folders = [], selected = $bindable(), heading = 'Folders', onselect }: Props = $props();
  let open = $state<Record<string, boolean>>({});
  function pick(id: string) { selected = id; onselect?.(id); }
</script>

<div class="oai-folder-list">
  {#each views as v (v.id)}
    <FolderItem label={v.label} count={v.count} icon={v.icon ?? 'folder'} active={selected === v.id} onclick={() => pick(v.id)} />
  {/each}
  {#if views.length && folders.length}<hr />{/if}
  {#if folders.length}<p class="heading">{heading}</p>{/if}
  {#each folders as f (f.id)}
    <FolderItem label={f.label} count={f.count} icon={f.icon ?? 'folder'} active={selected === f.id} expanded={!!open[f.id]}
      onclick={() => { if (f.children?.length) open[f.id] = !open[f.id]; pick(f.id); }} />
    {#if open[f.id]}
      {#each f.children ?? [] as c (c.id)}
        <FolderItem level={1} label={c.label} count={c.count} icon={c.icon ?? 'folder'} active={selected === c.id} onclick={() => pick(c.id)} />
      {/each}
    {/if}
  {/each}
</div>

<style>
  .oai-folder-list { display: flex; flex-direction: column; gap: 2px; width: 240px; }
  hr { width: 100%; height: 1px; margin: 0; border: 0; background: color-mix(in srgb, var(--oai-color-fg) 10%, transparent); }
  .heading { margin: 0; padding: 12px 0 4px 12px; font-size: 12px; line-height: 14px; font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg-alt); }
</style>
