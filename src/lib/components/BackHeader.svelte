<!--
  Back header — Figma: Back header (217:1418). Top of a Detail page: shows where you are and takes you back one level.
  A back link (arrow + parent name, e.g. "Runs"), then a "/" divider, the current page in semibold, and an optional
  link in the info color (e.g. the run this belongs to).
-->
<script lang="ts">
  import Icon from './Icon.svelte';
  type Link = { label: string; href: string };
  type Props = { back: Link; title: string; link?: Link };
  let { back, title, link }: Props = $props();
</script>

<nav class="oai-back-header" aria-label="Back">
  <a class="back" href={back.href}><Icon name="arrow-left" /><span>{back.label}</span></a>
  <ol>
    <li aria-current="page"><span class="sep" aria-hidden="true">/</span><span class="current">{title}</span></li>
    {#if link}<li><a class="link" href={link.href}>{link.label}</a></li>{/if}
  </ol>
</nav>

<style>
  .oai-back-header { display: flex; align-items: center; gap: 16px; height: 40px; min-width: 0; }
  a { text-decoration: none; border-radius: var(--oai-radius-input); }
  a:focus-visible { outline: none; box-shadow: var(--oai-shadow-focus); }
  .back { display: flex; align-items: center; gap: 10px; padding: 10px 0; flex: none; color: var(--oai-color-fg);
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); }
  ol { display: flex; align-items: center; gap: 12px; min-width: 0; margin: 0; padding: 0; list-style: none; }
  li { display: flex; align-items: center; gap: 12px; min-width: 0; white-space: nowrap; font-size: 13px; line-height: 1.5; }
  .sep { color: var(--oai-color-fg-muted); }
  .current { font-weight: var(--oai-font-weight-semibold); color: var(--oai-color-fg); overflow: hidden; text-overflow: ellipsis; }
  .link { color: var(--oai-status-info-fg); text-decoration: underline; overflow: hidden; text-overflow: ellipsis; }
</style>
