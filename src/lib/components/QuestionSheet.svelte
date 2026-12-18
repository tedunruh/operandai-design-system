<!--
  Question sheet — the card above the composer in Figma: Composer (132:238).
  The agent asks a question; numbered options the person can pick (keys 1–9 also pick), then actions.
  Canvas card with the sheet border and shadow, 16px padding. Offers the next step instead of making people find it (K5).
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import Badge from './Badge.svelte';
  type Option = { value: string; label: string; description?: string; recommended?: boolean };
  type Props = { question: string; options: Option[]; value?: string; onclose?: () => void; actions?: Snippet };
  let { question, options, value = $bindable(), onclose, actions }: Props = $props();
  const uid = $props.id();

  function onkeydown(e: KeyboardEvent) {
    const n = Number(e.key);
    if (n >= 1 && n <= options.length && !(e.target instanceof HTMLInputElement)) value = options[n - 1]!.value;
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions (renders as <a> or <button>; keys 1–9 pick an option) -->
<section class="oai-question-sheet" aria-labelledby="q-{uid}" {onkeydown}>
  <header>
    <h2 id="q-{uid}">{question}</h2>
    {#if onclose}<button type="button" class="close" aria-label="Close" onclick={onclose}><Icon name="x" /></button>{/if}
  </header>
  <div role="radiogroup" aria-labelledby="q-{uid}" class="options">
    {#each options as o, i (o.value)}
      <button type="button" role="radio" aria-checked={value === o.value} class="option" class:selected={value === o.value} onclick={() => (value = o.value)}>
        <span class="num">{i + 1}</span>
        <span class="text">
          <span class="label-row"><span class="label">{o.label}</span>{#if o.recommended}<Badge tone="agent">✦ Recommended</Badge>{/if}</span>
          {#if o.description}<span class="desc">{o.description}</span>{/if}
        </span>
      </button>
    {/each}
  </div>
  {#if actions}<footer>{@render actions()}</footer>{/if}
</section>

<style>
  .oai-question-sheet { display: flex; flex-direction: column; gap: 4px; padding: 16px; background: var(--oai-color-canvas);
    border: 1px solid var(--oai-color-border); border-radius: 20px; box-shadow: var(--oai-shadow-sheet); }
  header { display: flex; align-items: center; gap: 12px; }
  h2 { flex: 1; margin: 0; font-family: var(--oai-font-family-heading); font-size: var(--oai-font-size-2xl); line-height: 34px; font-weight: var(--oai-font-weight-normal); color: var(--oai-color-fg); }
  .close { display: flex; padding: 4px; border: 0; background: transparent; color: var(--oai-color-fg-alt); cursor: pointer; border-radius: 6px; }
  .close:hover { background: var(--oai-color-hover-subtle); }
  .options { display: flex; flex-direction: column; gap: 4px; }
  .option { display: flex; align-items: center; gap: 16px; padding: 12px; border: 1px solid var(--oai-color-border); border-radius: var(--oai-radius-small);
    background: transparent; cursor: pointer; text-align: left; }
  .option:hover { background: var(--oai-color-hover-subtle); }
  .option.selected { border-color: var(--oai-color-border-strong); }
  .num { width: 32px; height: 32px; flex: none; display: flex; align-items: center; justify-content: center; border-radius: 999px;
    background: var(--oai-color-muted); color: var(--oai-color-fg); font-size: 14px; line-height: 20px; font-weight: var(--oai-font-weight-medium); }
  .selected .num { background: var(--oai-color-fg); color: var(--oai-color-fg-inverse); }
  .text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .label-row { display: flex; align-items: center; gap: 8px; }
  .label-row :global(.oai-badge) { font-weight: var(--oai-font-weight-semibold); }
  .label { font-size: 16px; line-height: 24px; font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg); }
  .desc { font-size: 13px; line-height: 1.5; color: var(--oai-color-fg-alt); }
  footer { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 4px 0; }
</style>
