<!--
  Right panel — Figma: Right Panel (813:44588). The detail panel beside a run or task.
  A canvas card (20px radius, sheet border, sheet shadow) inset 16px inside a 638px column.
  Header: title (text-base/medium) with an optional description under it, an optional badge right after the
  title, then Maximize and Hide panel. Task and Run add a Tab list. The body is a slot (`children`).
  Type sets the body spacing: step detail (24px gap, 20/16 padding) | task and run (36px gap, 16/16/24 padding).
  `actions` sit in a footer that fades the body out behind it (Task).
  Opening, closing and resizing it sideways uses the layout motion: 1000ms ease-in-and-out, panel and
  content together (Motion guideline).
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import IconButton from './IconButton.svelte';
  import TabList from './TabList.svelte';
  type Props = {
    type?: 'step' | 'task' | 'run';
    title: string;
    description?: string;
    badge?: Snippet;
    tabs?: { value: string; label: string }[];
    tab?: string;
    onmaximize?: () => void;
    onhide?: () => void;
    actions?: Snippet;
    children?: Snippet;
  };
  let { type = 'task', title, description, badge, tabs, tab = $bindable(tabs?.[0]?.value), onmaximize, onhide, actions, children }: Props = $props();
</script>

<aside class="oai-right-panel" aria-label={title}>
  <div class="card">
    <header>
      <div class="lead">
        <h2>{title}</h2>
        {#if description}<p>{description}</p>{/if}
      </div>
      <div class="badge">{@render badge?.()}</div>
      {#if onmaximize}<IconButton icon="maximize-2" label="Maximize panel" variant="ghost" onclick={onmaximize} />{/if}
      {#if onhide}<IconButton icon="panel-right" label="Hide panel" variant="ghost" onclick={onhide} />{/if}
    </header>
    {#if tabs?.length}<div class="tabs"><TabList {tabs} bind:value={tab} label="Panel sections" /></div>{/if}
    <div class="body {type}">{@render children?.()}</div>
    {#if actions}<footer>{@render actions()}</footer>{/if}
  </div>
</aside>

<style>
  .oai-right-panel { display: flex; width: 638px; max-width: 100%; height: 100%; padding: 16px; box-sizing: border-box; }
  .card { position: relative; flex: 1; min-width: 0; display: flex; flex-direction: column; border-radius: 20px; overflow: hidden;
    background: var(--oai-color-canvas); border: 1px solid var(--oai-color-border); box-shadow: var(--oai-shadow-sheet); }
  header { display: flex; align-items: flex-start; gap: 14px; padding: 16px; }
  .lead { flex: none; max-width: 60%; padding: 7px 0; display: flex; flex-direction: column; gap: 2px; }
  h2 { margin: 0; font-size: var(--oai-font-size-base); line-height: var(--oai-font-line-height-base); font-weight: var(--oai-font-weight-semibold); color: var(--oai-color-fg); }
  p { margin: 0; font-size: var(--oai-font-size-base); line-height: var(--oai-font-line-height-base); font-weight: var(--oai-font-weight-normal); color: var(--oai-color-fg-alt); }
  .badge { flex: 1; min-width: 0; display: flex; align-items: flex-start; gap: 10px; padding: 4px 0; }
  .tabs { display: flex; align-items: center; padding: 0 16px; }
  .body { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; }
  .body.step { gap: 24px; padding: 20px 16px; }
  .body.task, .body.run { gap: 36px; padding: 16px 16px 24px; }
  footer { position: relative; display: flex; align-items: center; gap: 8px; padding: 16px; }
  footer::before { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 105px; pointer-events: none;
    background: linear-gradient(to bottom, color-mix(in srgb, var(--oai-color-canvas) 30%, transparent) 0%, var(--oai-color-canvas) 29%); }
  footer > :global(*) { position: relative; }
</style>
