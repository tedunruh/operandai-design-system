<!--
  Switch — Figma: Switch (105:973). 60×36 track, 30px thumb.
  Off: track fill with a ghost border. On: foreground fill with the strong border. Disabled = 50% opacity.
  `label` is the accessible name; show visible text next to it when the setting is not obvious.
-->
<script lang="ts">
  type Props = { checked?: boolean; label: string; disabled?: boolean; onchange?: (checked: boolean) => void };
  let { checked = $bindable(false), label, disabled = false, onchange }: Props = $props();
</script>

<button type="button" role="switch" class="oai-switch" class:on={checked} aria-checked={checked} aria-label={label} {disabled}
  onclick={() => { checked = !checked; onchange?.(checked); }}>
  <span class="thumb"></span>
</button>

<style>
  .oai-switch { position: relative; width: 60px; height: 36px; padding: 0; flex: none; cursor: pointer; border-radius: 999px;
    background: var(--oai-color-muted-hover); border: 1px solid var(--oai-color-input-border); box-shadow: inset 0 1px 0 0 #0000000a; transition: background-color 120ms ease; }
  .on { background: var(--oai-color-fg); border-color: var(--oai-color-border-strong); }
  .thumb { position: absolute; top: 2px; left: 2px; width: 30px; height: 30px; border-radius: 999px; background: var(--oai-color-bg);
    border: 1px solid var(--oai-color-border-strong); box-sizing: border-box; transition: transform 160ms ease; }
  .on .thumb { transform: translateX(24px); }
  .oai-switch:focus-visible { outline: none; box-shadow: var(--oai-shadow-focus); }
  .oai-switch:disabled { opacity: 0.5; cursor: not-allowed; }
</style>
