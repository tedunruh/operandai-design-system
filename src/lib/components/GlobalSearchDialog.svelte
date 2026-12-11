<!--
  Global search dialog — Figma: Global search dialog (383:4347). Opened from Global search (⌘K).
  "Before typing: needs your attention, my tasks, recent, quick actions. Typing searches tasks, runs, processes and files,
  grouped by type." Keyboard: ↑ ↓ to move, Enter to open, Esc to close. Uses <dialog> for focus trapping.
-->
<script lang="ts">
  import Icon from './Icon.svelte';
  import StatusBadge, { type Status } from './StatusBadge.svelte';

  export type SearchResult = { id: string; kind: 'Task' | 'Run' | 'Process' | 'File'; title: string; subtitle?: string; status?: Status; href?: string };
  export type SearchSection = { heading: string; results: SearchResult[] };
  type Props = { open?: boolean; sections: SearchSection[]; query?: string; scopeNote?: string; onselect?: (r: SearchResult) => void };
  let { open = $bindable(false), sections, query = $bindable(''), scopeNote = 'Searches everything in Operandai', onselect }: Props = $props();

  let dialog: HTMLDialogElement | undefined = $state();
  let active = $state(0);
  const flat = $derived(sections.flatMap((s) => s.results));

  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) { dialog.showModal(); active = 0; }
    if (!open && dialog.open) dialog.close();
  });

  function choose(r: SearchResult | undefined) { if (!r) return; onselect?.(r); open = false; }
  function onkeydown(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, flat.length - 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(flat[active]); }
  }
</script>

<dialog bind:this={dialog} class="oai-search-dialog" aria-label="Search" onclose={() => (open = false)} onclick={(e) => { if (e.target === dialog) open = false; }}>
  <div class="search">
    <Icon name="search" />
    <!-- svelte-ignore a11y_autofocus -->
    <input autofocus type="search" placeholder="Search tasks, runs, processes and files…" bind:value={query} {onkeydown}
      role="combobox" aria-expanded="true" aria-controls="oai-search-results" aria-activedescendant={flat[active] ? `r-${flat[active]!.id}` : undefined} />
    <kbd>esc</kbd>
  </div>
  <div class="results" id="oai-search-results" role="listbox">
    {#each sections as s}
      {#if s.results.length}
        <div class="heading" role="presentation">{s.heading}</div>
        {#each s.results as r (r.id)}
          {@const i = flat.indexOf(r)}
          <div id="r-{r.id}" role="option" tabindex="-1" aria-selected={i === active} class="result" class:active={i === active}
            onmousemove={() => (active = i)} onclick={() => choose(r)} onkeydown={() => {}}>
            <span class="glyph" aria-hidden="true">{r.kind[0]}</span>
            <span class="text"><span class="title">{r.title}</span>{#if r.subtitle}<span class="sub">{r.kind} · {r.subtitle}</span>{/if}</span>
            {#if r.status}<StatusBadge status={r.status} />{/if}
          </div>
        {/each}
      {/if}
    {/each}
  </div>
  <footer>
    <span>↑ ↓ to move</span><span>Enter to open</span><span>Esc to close</span><span class="spacer"></span><span>{scopeNote}</span>
  </footer>
</dialog>

<style>
  .oai-search-dialog { width: 640px; max-width: calc(100vw - 32px); max-height: min(667px, calc(100vh - 64px)); padding: 0; margin: 12vh auto auto;
    background: var(--oai-color-bg); color: var(--oai-color-fg); border: 1px solid var(--oai-color-border-soft); border-radius: var(--oai-radius-card); box-shadow: var(--oai-shadow-dialog);
    display: none; flex-direction: column; overflow: hidden; }
  .oai-search-dialog[open] { display: flex; }
  .oai-search-dialog::backdrop { background: color-mix(in srgb, var(--oai-color-fg) 24%, transparent); }
  .search { display: flex; align-items: center; gap: 10px; height: 56px; padding: 0 16px; border-bottom: 1px solid var(--oai-color-border-soft); color: var(--oai-color-fg-alt); }
  input { flex: 1; border: 0; outline: 0; background: transparent; font: inherit; font-size: var(--oai-font-size-base); line-height: var(--oai-font-line-height-base); color: var(--oai-color-fg); }
  input::placeholder { color: var(--oai-color-fg-alt); }
  kbd, footer { font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); color: var(--oai-color-fg-alt); }
  kbd { font: inherit; font-size: 11px; font-weight: var(--oai-font-weight-medium); padding: 2px 6px; border: 1px solid var(--oai-color-border-soft); border-radius: 6px; }
  .results { flex: 1; overflow: auto; padding: 8px; }
  .heading { padding: 10px 10px 4px; font-size: 11px; line-height: 17px; font-weight: var(--oai-font-weight-semibold); color: var(--oai-color-fg-alt); text-transform: uppercase; }
  .result { display: flex; align-items: center; gap: 12px; padding: 6px 10px; border-radius: var(--oai-radius-small); cursor: pointer; }
  .result.active { background: var(--oai-color-muted); }
  .glyph { width: 28px; height: 28px; flex: none; display: flex; align-items: center; justify-content: center; border-radius: 8px; background: var(--oai-color-muted);
    font-size: 11px; font-weight: var(--oai-font-weight-semibold); color: var(--oai-color-fg-alt); }
  .text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .title { font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); }
  .sub { font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); color: var(--oai-color-fg-alt); }
  .title, .sub { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  footer { display: flex; gap: 16px; padding: 10px 16px; border-top: 1px solid var(--oai-color-border-soft); }
  .spacer { flex: 1; }
</style>
