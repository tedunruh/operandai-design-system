<!--
  Avatar — Figma: Avatar (106:879).
  Type: initials | image | icon. Size: 48 | 32.
  The 32px initials avatar uses the agent aqua (proposed-agent-accent) as drawn in Figma.
-->
<script lang="ts">
  import Icon from './Icon.svelte';
  type Props = { name: string; src?: string; type?: 'initials' | 'image' | 'icon'; size?: 48 | 32 };
  let { name, src, type = 'initials', size = 32 }: Props = $props();
  const initials = $derived(name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join(''));
</script>

<span class="oai-avatar s{size} {type}" role="img" aria-label={name}>
  {#if type === 'image' && src}
    <img {src} alt="" />
  {:else if type === 'icon'}
    <Icon name="user" size={16} />
  {:else}
    {initials}
  {/if}
</span>

<style>
  .oai-avatar { display: inline-flex; align-items: center; justify-content: center; flex: none; border-radius: 999px; overflow: hidden; font-weight: var(--oai-font-weight-medium); }
  .s48 { width: 48px; height: 48px; font-size: var(--oai-font-size-lg); line-height: var(--oai-font-line-height-lg); }
  .s32 { width: 32px; height: 32px; font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); }
  .initials.s48 { background: var(--oai-color-muted); color: var(--oai-color-placeholder); box-shadow: var(--oai-shadow-control); }
  .initials.s32 { background: var(--oai-proposed-agent-accent); color: var(--oai-color-primary-fg); box-shadow: var(--oai-shadow-control); }
  .image { background: var(--oai-color-border-soft); padding: 2px; }
  .image.s48 { background: var(--oai-color-bg); border: 1px solid var(--oai-color-fg); }
  .image img { width: 100%; height: 100%; border-radius: 999px; object-fit: cover; background: var(--oai-color-muted); }
  .icon { background: var(--oai-color-border-soft); color: var(--oai-color-fg); }
</style>
