<!--
  Tooltip — Figma: Tooltip (106:880). Dark bubble (color/fg) with fg-inverse text, 10px/16px padding, 8px radius, arrow below.
  Wraps its trigger and shows above it on hover and keyboard focus. Escape hides it.
  The text is also set as the trigger's accessible description.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  type Props = { text: string; children: Snippet };
  let { text, children }: Props = $props();
  const id = 'oai-tip-' + Math.random().toString(36).slice(2, 8);
  let open = $state(false);
</script>

<span class="oai-tooltip" role="presentation" aria-describedby={id}
  onmouseenter={() => (open = true)} onmouseleave={() => (open = false)}
  onfocusin={() => (open = true)} onfocusout={() => (open = false)}
  onkeydown={(e) => { if (e.key === 'Escape') open = false; }}>
  {@render children()}
  <span class="bubble" class:open role="tooltip" {id}>{text}</span>
</span>

<style>
  .oai-tooltip { position: relative; display: inline-flex; }
  .bubble { position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%); z-index: 20; pointer-events: none;
    visibility: hidden; opacity: 0; transition: opacity 120ms ease; white-space: nowrap;
    padding: 10px 16px; border-radius: 8px; border: 1px solid var(--oai-color-border-on-dark); box-shadow: var(--oai-shadow-popover);
    background: var(--oai-color-fg); color: var(--oai-color-fg-inverse); font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-normal); }
  .bubble::after { content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 7px solid transparent; border-top-color: var(--oai-color-fg); border-bottom: 0; }
  .open { visibility: visible; opacity: 1; }
</style>
