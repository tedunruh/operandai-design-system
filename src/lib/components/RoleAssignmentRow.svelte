<!--
  Role assignment row — Figma: Input/Role assignment row (527:8469).
  "One role in a run's Role assignment: role name, pool size, what the role does or is accountable for, and an actor
  select. Leave blank to route tasks to the role's pool."
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import LabelValue from './LabelValue.svelte';
  import Select from './Select.svelte';
  type Props = {
    role: string; poolSize?: number; responsibilities?: { label: string; value: string }[];
    actors: { value: string; label: string }[]; value?: string;
    helper?: string; badge?: Snippet;
  };
  let { role, poolSize, responsibilities = [], actors, value = $bindable(''), helper = "Leave blank to send this role's tasks to its pool", badge }: Props = $props();
</script>

<div class="oai-role-row">
  <div class="info">
    <div class="head">
      <span class="role">{role}</span>
      {#if badge}{@render badge()}{:else if poolSize !== undefined}<span class="pool">{poolSize} in pool</span>{/if}
    </div>
    <p class="helper">{helper}</p>
    {#if responsibilities.length}
      <dl>{#each responsibilities as r}<LabelValue label={r.label}>{r.value}</LabelValue>{/each}</dl>
    {/if}
  </div>
  <div class="actor"><Select label="Assign {role}" options={actors} placeholder="Pool (anyone in role)" bind:value /></div>
</div>

<style>
  .oai-role-row { display: flex; align-items: center; gap: 32px; padding: 16px 0; border-bottom: 1px solid var(--oai-color-border); }
  .info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
  .head { display: flex; align-items: center; gap: 8px; }
  .role { font-size: var(--oai-font-size-base); line-height: var(--oai-font-line-height-base); font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg); }
  .pool { font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); color: var(--oai-color-fg-alt); }
  .helper { margin: 0; font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); color: var(--oai-color-muted-fg); }
  dl { margin: 0; }
  .actor { width: 240px; flex: none; }
  .actor :global(label) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
</style>
