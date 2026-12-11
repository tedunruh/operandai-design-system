<!--
  Inline filter — Figma: Inline filter (314:2831).
  "Inline label + Select for one filter. Label sits to the left, not above. Use one per filter inside a Search bar."
-->
<script lang="ts">
  import Select from './Select.svelte';
  type Props = { label: string; options: { value: string; label: string }[]; value?: string; placeholder?: string };
  let { label, options, value = $bindable(''), placeholder }: Props = $props();
</script>

<Select inline {label} {options} {placeholder} bind:value />
