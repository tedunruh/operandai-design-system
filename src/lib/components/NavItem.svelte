<!--
  Nav item — Figma: Nav item (109:872). Lives on the dark Sidebar.
  Type: icon+label | icon (collapsed sidebar) | child (indented 44px, 13px text, optional status dot).
  State: default | hover (CSS) | active (`active` prop → aria-current="page").
  Trailing slot: for parents, an expand toggle and optional action; for children, a Status dot.
  Labels stay on one line and fade out instead of wrapping or showing "…".
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import type { IconName } from '../icons/icons.js';

  type Props = { label: string; href?: string; icon?: IconName; type?: 'icon+label' | 'icon' | 'child'; active?: boolean; trailing?: Snippet; onclick?: (e: MouseEvent) => void };
  let { label, href, icon, type = 'icon+label', active = false, trailing, onclick }: Props = $props();
</script>

<!-- svelte-ignore a11y_no_static_element_interactions (renders as <a> or <button>; keys 1–9 pick an option) -->
<svelte:element
  this={href ? 'a' : 'button'}
  {href}
  type={href ? undefined : 'button'}
  class="oai-nav-item t-{type === 'icon+label' ? 'parent' : type}"
  class:active
  aria-current={active ? 'page' : undefined}
  aria-label={type === 'icon' ? label : undefined}
  title={type === 'icon' ? label : undefined}
  {onclick}
>
  {#if icon && type !== 'child'}<Icon name={icon} />{/if}
  {#if type !== 'icon'}<span class="label">{label}</span>{/if}
  {@render trailing?.()}
</svelte:element>

<style>
  .oai-nav-item { display: flex; align-items: center; gap: 10px; width: 100%; padding: 12px; border: 0; border-radius: var(--oai-radius-input);
    background: transparent; color: var(--oai-color-canvas); text-decoration: none; cursor: pointer; text-align: left;
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); }
  .oai-nav-item:hover { background: var(--oai-proposed-sidebar-hover); }
  .active { background: var(--oai-proposed-sidebar-active); }
  .t-icon { width: 44px; height: 44px; justify-content: center; }
  .t-child { padding: 6px 12px 6px 44px; font-size: 13px; line-height: 1.5; font-weight: var(--oai-font-weight-normal); color: var(--oai-color-muted-hover); }
  .label { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden;
    mask-image: linear-gradient(to right, #000 calc(100% - 24px), transparent); -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 24px), transparent); }
</style>
