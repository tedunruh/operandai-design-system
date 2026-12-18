<!--
  Agent card — Figma: Agent card (813:45143). What the agent wants you to know, in agent aqua (Keel K2).
  Eyebrow ("Why you received this task"), a 20px title, then a white box with the agent's confidence,
  the kind of problem (Meta) and its explanation.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Meta from './Meta.svelte';
  type Props = { eyebrow?: string; title: string; confidence?: string; problem?: string; children?: Snippet };
  let { eyebrow = 'Why you received this task', title, confidence, problem, children }: Props = $props();
</script>

<section class="oai-agent-card" aria-label={title}>
  <div class="head">
    <span class="eyebrow">{eyebrow}</span>
    <h3>{title}</h3>
  </div>
  {#if confidence || problem || children}
    <div class="box">
      {#if confidence || problem}
        <div class="score">
          {#if confidence}<div class="conf"><span class="k">Agent confidence</span><span class="v">{confidence}</span></div>{/if}
          {#if problem}<span class="problem"><Meta>{problem}</Meta></span>{/if}
        </div>
      {/if}
      {#if children}<div class="text">{@render children()}</div>{/if}
    </div>
  {/if}
</section>

<style>
  .oai-agent-card { display: flex; flex-direction: column; gap: 12px; padding: 16px 14px; border-radius: var(--oai-radius-card);
    background: color-mix(in srgb, var(--oai-color-agent-accent) 10%, transparent); border: 2px solid var(--oai-color-agent-accent); }
  .head { display: flex; flex-direction: column; gap: 2px; }
  .eyebrow { font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); font-weight: var(--oai-font-weight-semibold); text-transform: uppercase; letter-spacing: 0.04em; color: var(--oai-color-agent-accent); }
  h3 { margin: 0; font-family: var(--oai-font-family-heading); font-size: var(--oai-font-size-xl); line-height: var(--oai-font-line-height-xl); font-weight: var(--oai-font-weight-normal); color: var(--oai-color-fg); }
  .box { display: flex; flex-direction: column; gap: 14px; padding: 16px; border-radius: 12px; background: color-mix(in srgb, var(--oai-color-bg) 60%, transparent); }
  .score { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .problem { padding-bottom: 8px; align-self: flex-start; padding-top: 8px; }
  .conf { display: flex; flex-direction: column; }
  .k { font-size: var(--oai-font-size-11px); line-height: var(--oai-font-line-height-xs); font-weight: var(--oai-font-weight-semibold); text-transform: uppercase; letter-spacing: 0.04em; color: var(--oai-color-fg-alt); }
  .v { font-family: var(--oai-font-family-heading); font-size: var(--oai-font-size-3xl); line-height: var(--oai-font-line-height-3xl); font-weight: var(--oai-font-weight-normal); color: var(--oai-color-fg); }
  .text { font-size: var(--oai-font-size-13px); line-height: 1.5; color: var(--oai-color-fg); }
</style>
