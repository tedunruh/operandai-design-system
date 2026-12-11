<!-- Loading spinner used inside Button (State=Loading). -->
<script lang="ts">
  let { size = 20 }: { size?: number } = $props();
</script>

<svg class="oai-spinner" width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
  <path d="M17.5 10a7.5 7.5 0 1 1-7.5-7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
</svg>

<style>
  .oai-spinner { flex: none; animation: oai-spin 0.8s linear infinite; }
  @keyframes oai-spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .oai-spinner { animation-duration: 2.4s; } }
</style>
