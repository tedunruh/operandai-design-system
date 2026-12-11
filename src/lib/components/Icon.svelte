<!--
  Icon. Paths come from the Icons frame on the CRAFT Design System page.
  Inherits colour from text (currentColor). Decorative by default; pass `label` to give it an accessible name.
-->
<script lang="ts">
  import { icons, type IconName } from '../icons/icons.js';

  type Props = { name: IconName; size?: number; label?: string; class?: string };
  let { name, size, label, class: cls = '' }: Props = $props();
  const def = $derived(icons[name]);
  const px = $derived(size ?? def.size);
</script>

<svg
  class="oai-icon {cls}"
  width={px}
  height={px}
  viewBox="0 0 {def.size} {def.size}"
  fill="none"
  stroke="currentColor"
  stroke-width={'stroke' in def ? def.stroke : 1.67}
  stroke-linecap="round"
  stroke-linejoin="round"
  role={label ? 'img' : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : 'true'}
>
  {@html def.body}
</svg>

<style>
  .oai-icon { flex: none; display: block; }
</style>
