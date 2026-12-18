<!--
  Avatar — Figma: Avatar (106:879).
  Type: initials | image | icon. Size: 48 | 36 | 32 | 24 (Figma has 24, 36 and 48; 32 is kept for existing uses).
  Initials below 48px use the agent aqua (color/agent-accent).
-->
<script lang="ts">
  import Icon from './Icon.svelte';
  type Props = { name: string; src?: string; type?: 'initials' | 'image' | 'icon'; size?: 48 | 36 | 32 | 24 };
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
  .initials.s48 { background: var(--oai-color-muted); color: var(--oai-color-fg-muted); box-shadow: var(--oai-shadow-control); }
  .s36 { width: 36px; height: 36px; font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); }
  .s24 { width: 24px; height: 24px; font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); }
  .initials.s32, .initials.s36, .initials.s24 { background: var(--oai-color-agent-accent); color: var(--oai-color-fg-inverse); box-shadow: var(--oai-shadow-control); }
  .image { background: var(--oai-color-input-border); padding: 2px; }
  .image.s48 { background: var(--oai-color-bg); border: 1px solid var(--oai-color-fg); }
  .image img { width: 100%; height: 100%; border-radius: 999px; object-fit: cover; background: var(--oai-color-muted); }
  .icon { background: var(--oai-color-input-border); color: var(--oai-color-fg); }
</style>
