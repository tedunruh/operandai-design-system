<!--
  Icon button — Figma: Icon button (103:1035). 40×40.
  Style: outline | dark | ghost. Shape: square | circle. Disabled = 50% opacity.
  `label` is required: it is the accessible name, since there is no visible text.
-->
<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import Icon from './Icon.svelte';
  import type { IconName } from '../icons/icons.js';

  type Props = HTMLButtonAttributes & {
    icon: IconName;
    label: string;
    variant?: 'outline' | 'dark' | 'ghost';
    shape?: 'square' | 'circle';
  };
  let { icon, label, variant = 'outline', shape = 'square', type = 'button', class: cls = '', ...rest }: Props = $props();
</script>

<button {type} class="oai-icon-button {variant === 'dark' ? 'is-dark' : variant} {shape} {cls}" aria-label={label} title={label} {...rest}>
  <Icon name={icon} />
</button>

<style>
  .oai-icon-button {
    display: inline-flex; align-items: center; justify-content: center;
    width: 40px; height: 40px; padding: 0;
    border-radius: var(--oai-radius-input); border: 1px solid transparent; cursor: pointer;
    transition: background-color 120ms ease;
  }
  .circle { border-radius: 999px; }
  .outline { background: var(--oai-color-bg); border-color: var(--oai-color-input-border); color: var(--oai-color-fg-alt); box-shadow: var(--oai-shadow-field); }
  .outline:hover:not(:disabled) { background: var(--oai-color-hover-subtle); }
  /* is-dark, not dark: .dark is the dark-mode switch in tokens.css. */
  .is-dark { background: var(--oai-color-fg); border-color: var(--oai-color-border-on-dark); color: var(--oai-color-fg-inverse); box-shadow: var(--oai-shadow-field); }
  .ghost { background: transparent; color: var(--oai-color-fg-alt); }
  .ghost:hover:not(:disabled) { background: var(--oai-color-hover-subtle); }
  .oai-icon-button:disabled { opacity: 0.5; cursor: not-allowed; }
</style>
