<!--
  Button — Figma: Button (103:974). From the Bits UI kit.
  Variant: primary | secondary | destructive | ghost. Size: default (48px) | small (36px).
  States: hover (CSS), loading (spinner + aria-busy), disabled (50% opacity; our addition, the kit has none).
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import Spinner from './Spinner.svelte';

  type Props = HTMLButtonAttributes & {
    variant?: 'primary' | 'secondary' | 'destructive' | 'ghost';
    size?: 'default' | 'small';
    loading?: boolean;
    full?: boolean;
    children?: Snippet;
  };
  let { variant = 'primary', size = 'default', loading = false, full = false, disabled, type = 'button', children, class: cls = '', ...rest }: Props = $props();
</script>

<button
  {type}
  class="oai-button {variant} {size} {cls}"
  class:full
  class:loading
  disabled={disabled || loading}
  aria-busy={loading || undefined}
  {...rest}
>
  {#if loading}<Spinner size={size === 'small' ? 18 : 20} />{/if}
  {@render children?.()}
</button>

<style>
  .oai-button {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    height: 48px; padding: 0 20px;
    border-radius: var(--oai-radius-input); border: 1px solid transparent;
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium);
    white-space: nowrap; cursor: pointer;
    transition: background-color 120ms ease, border-color 120ms ease;
  }
  .small { height: 36px; padding: 0 16px; }
  .full { width: 100%; }

  .primary { background: var(--oai-color-fg); color: var(--oai-color-on-dark); font-weight: var(--oai-font-weight-semibold); box-shadow: var(--oai-shadow-control); }
  .primary:hover:not(:disabled), .primary.loading { background: var(--oai-color-fg-alt); }
  .primary.loading { background: var(--oai-color-fg); }

  .secondary { background: var(--oai-color-muted); color: var(--oai-color-fg); border-color: var(--oai-color-border-strong); }
  .secondary.small { border-color: var(--oai-color-border-soft); }
  .secondary:hover:not(:disabled), .secondary.loading { background: var(--oai-color-muted-hover); }

  .destructive { background: var(--oai-color-destructive); color: var(--oai-color-on-dark); border-color: var(--oai-color-border-strong); }
  .destructive:hover:not(:disabled), .destructive.loading { background: var(--oai-color-destructive-hover); }

  .ghost { background: transparent; color: var(--oai-color-fg); border-color: var(--oai-color-border-ghost); }
  .ghost:hover:not(:disabled), .ghost.loading { background: var(--oai-color-muted-hover); }

  .oai-button:disabled { cursor: not-allowed; }
  .oai-button:disabled:not(.loading) { opacity: 0.5; }
  .primary:disabled:not(.loading) { background: var(--oai-color-bg); color: var(--oai-color-fg); border-color: var(--oai-color-border-strong); }
  .primary.small:disabled:not(.loading) { border-color: var(--oai-color-border-soft); }
</style>
