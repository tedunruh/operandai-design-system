<!--
  Question sheet — the card above the composer in Figma: Composer (132:238).
  The agent asks a question; numbered options the person can pick (keys 1–9 also pick), then actions.
  White card = the person takes action here (Keel K2). Offers the next step instead of making people find it (K5).
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  type Option = { value: string; label: string; description?: string };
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
          <span class="label">{o.label}</span>
          {#if o.description}<span class="desc">{o.description}</span>{/if}
        </span>
      </button>
    {/each}
  </div>
  {#if actions}<footer>{@render actions()}</footer>{/if}
</section>

<style>
  .oai-question-sheet { display: flex; flex-direction: column; gap: 4px; padding: 20px 16px 24px 20px; background: var(--oai-color-bg);
    border: 1px solid var(--oai-proposed-sheet-border); border-radius: 20px; box-shadow: var(--oai-shadow-sheet); }
  header { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
  h2 { flex: 1; margin: 0; font-size: var(--oai-font-size-2xl); line-height: 34px; font-weight: var(--oai-font-weight-normal); color: var(--oai-color-primary); }
  .close { display: flex; padding: 4px; border: 0; background: transparent; color: var(--oai-color-fg-alt); cursor: pointer; border-radius: 6px; }
  .close:hover { background: var(--oai-color-muted); }
  .options { display: flex; flex-direction: column; gap: 4px; }
  .option { display: flex; align-items: center; gap: 16px; padding: 12px; border: 1px solid var(--oai-proposed-sheet-border); border-radius: var(--oai-radius-small);
    background: transparent; cursor: pointer; text-align: left; }
  .option:hover { background: var(--oai-color-canvas); }
  .option.selected { border-color: var(--oai-color-border-strong); }
  .num { width: 32px; height: 32px; flex: none; display: flex; align-items: center; justify-content: center; border-radius: 999px;
    background: var(--oai-proposed-option-number-bg); color: var(--oai-color-primary); font-size: 14px; line-height: 20px; font-weight: var(--oai-font-weight-medium); }
  .selected .num { background: var(--oai-color-fg); color: var(--oai-color-on-dark); }
  .text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .label { font-size: 16px; line-height: 24px; font-weight: var(--oai-font-weight-medium); color: var(--oai-color-primary); }
  .desc { font-size: 13px; line-height: 1.5; color: var(--oai-color-fg-alt); }
  footer { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding-top: 8px; }
</style>
