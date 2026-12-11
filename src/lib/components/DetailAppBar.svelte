<!--
  Detail app bar — Figma: Detail app bar/Default (217:1418). Top of a Detail page.
  Breadcrumb (parent as a nav-style link, "/" divider, current page in semibold), then Expand and Panel toggle on the right.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import IconButton from './IconButton.svelte';
  import type { IconName } from '../icons/icons.js';
  type Props = { parent: { label: string; href: string; icon?: IconName }; title: string; onexpand?: () => void; onpanel?: () => void; panelOpen?: boolean; actions?: Snippet };
  let { parent, title, onexpand, onpanel, panelOpen = true, actions }: Props = $props();
</script>

<header class="oai-detail-app-bar">
  <nav aria-label="Breadcrumb">
    <ol>
      <li><a href={parent.href}>{#if parent.icon}<Icon name={parent.icon} />{/if}<span>{parent.label}</span></a></li>
      <li aria-current="page"><span class="sep" aria-hidden="true">/</span><span class="current">{title}</span></li>
    </ol>
  </nav>
  <div class="spacer"></div>
  {@render actions?.()}
  {#if onexpand}<IconButton icon="maximize-2" label="Expand" variant="ghost" onclick={onexpand} />{/if}
  {#if onpanel}<IconButton icon="panel-right" label={panelOpen ? 'Hide panel' : 'Show panel'} variant="ghost" aria-pressed={panelOpen} onclick={onpanel} />{/if}
</header>

<style>
  .oai-detail-app-bar { display: flex; align-items: center; gap: 16px; padding: 32px 0; }
  ol { display: flex; align-items: center; margin: 0; padding: 0; list-style: none; }
  li { display: flex; align-items: center; gap: 12px; white-space: nowrap; }
  a { display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: var(--oai-radius-input); color: var(--oai-color-fg-alt); text-decoration: none;
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); }
  a:hover { background: var(--oai-color-muted); }
  .sep { font-size: 13px; line-height: 1.5; color: var(--oai-color-muted-fg); }
  .current { font-size: 13px; line-height: 1.5; font-weight: var(--oai-font-weight-semibold); color: var(--oai-color-fg); }
  .spacer { flex: 1; }
</style>
