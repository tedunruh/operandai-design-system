<!--
  Page view: Run detail — Figma: Detail page (813:46272) holding a run's steps.
  Built only from library components. Working parts: Sidebar; click a step to select it and show it in the Step
  panel; hide the panel (it slides out at the 1000ms layout pace) and bring it back with the Panel toggle; Pause
  becomes Resume.
-->
<script lang="ts">
  import { base } from '$app/paths';
  import { DetailPage, BackHeader, DetailHeader, Icon, Tooltip, IconButton, Button, Meta, PageNotification, RunStep, RightPanel, Badge, LabelValue } from '$lib';
  import type { RunStatusName, RunTypeName } from '$lib';
  import AppSidebar from './AppSidebar.svelte';
  import { jsonTokens } from './json';

  type Step = { title: string; status: RunStatusName; type: RunTypeName; role?: string; note?: string; description: string; duration?: string; started?: string; completed?: string; output?: unknown };
  const output = {
    id: '8c850567-3704-405c-a561-6751efa46d76',
    data: { base_sha: 'd572586325b7', head_sha: 'b677665e15b3', snapshot_id: 'fc7304b8-5d33-4f5a-b141-5abfbde39854', waited_seconds: 0, cold_review_status: 'ready' }
  };
  // Steps from Figma. The run is stopped on the fourth step, so that is the current one.
  const steps: Step[] = [
    { title: 'Resolve PR Findings Issue', status: 'Stuck', type: 'Agent', description: 'Agent works through the reviewer’s open findings on the PR', duration: '1m 18s', started: 'Nov 23, 2026, 2:35 PM', completed: 'Nov 23, 2026, 2:36 PM', output },
    { title: 'Evaluate Code', status: 'Stuck', type: 'Agent', note: 'escalate', description: 'Agent checks the finding responses against the new commit', duration: '1m 18s', started: 'Nov 23, 2026, 2:36 PM', completed: 'Nov 23, 2026, 2:37 PM', output },
    { title: 'Evaluator Router', status: 'Done', type: 'Router', description: 'A person helps a step that got stuck or wasn’t confident enough to carry on.', duration: '1m 18s', started: 'Nov 23, 2026, 2:35 PM', completed: 'Nov 23, 2026, 2:35 PM', output },
    { title: 'Resolve PR Findings Issue', status: 'Needs you', type: 'Human', role: 'Software Engineer', description: 'A person helps a step that got stuck or wasn’t confident enough to carry on.', duration: '1m 18s', started: 'Nov 23, 2026, 2:37 PM' },
    { title: 'Resolve PR Findings Issue', status: 'Queued', type: 'Router', description: 'A person helps a step that got stuck or wasn’t confident enough to carry on.' },
    { title: 'Cleanup Agent Workspace', status: 'Queued', type: 'System', description: 'Removes the run’s working copy of the code.' }
  ];
  const current = 3;

  let selected = $state(2);
  let panelOpen = $state(true);
  let paused = $state(false);
  const step = $derived(steps[selected]!);

  // Panel badge: Figma shows a finished step as a green "Success" badge.
  const badgeFor = (s: RunStatusName): { tone: 'success' | 'warning' | 'danger' | 'neutral'; label: string } =>
    s === 'Done' ? { tone: 'success', label: 'Success' }
    : s === 'Failed' ? { tone: 'danger', label: 'Failed' }
    : s === 'Queued' ? { tone: 'neutral', label: 'Queued' }
    : { tone: 'warning', label: s };

  // Time split bar (Figma: Time breakdown bar): agent, human, waiting, in the status colors.
  const timeSplit = [
    { share: 24, color: 'var(--oai-status-info-fg)' },
    { share: 11, color: 'var(--oai-status-success-fg)' },
    { share: 65, color: 'var(--oai-status-warning-fg)' }
  ];

  function pick(i: number) { selected = i; panelOpen = true; }
</script>

<DetailPage bind:panelOpen>
  {#snippet sidebar()}<AppSidebar />{/snippet}
  {#snippet back()}<BackHeader back={{ label: 'Runs', href: `${base}/views/runs` }} title="UX session 1" link={{ label: 'Org CRUD REST APIs', href: `${base}/views/runs` }} />{/snippet}
  {#snippet header()}
    <DetailHeader title="UX session 1" description="PR Findings Loop Bitbucket • Started by Jeff">
      {#snippet badge()}<Badge tone="warning" size="large">Needs you</Badge>{/snippet}
      {#snippet titleAction()}<IconButton icon="folder" label="Move to folder" variant="ghost" />{/snippet}
      {#snippet actions()}
        <Button variant="ghost" size="small">Diagnose</Button>
        <Button variant="ghost" size="small" onclick={() => (paused = !paused)}>{paused ? 'Resume' : 'Pause'}</Button>
        <IconButton icon="ellipsis" label="Run actions" variant="ghost" />
      {/snippet}
      {#snippet progress()}8 of 13 steps complete{/snippet}
      {#snippet time()}
        <span class="time">
          <Meta tone="success">In sync</Meta>
          <span class="total"><b>Total time:</b> 334h 34m 48s</span>
          <span class="bar" role="img" aria-label="Time split: agent 24%, human 11%, waiting 65%">
            {#each timeSplit as t}<span class="seg" style:width="{t.share}%" style:background={t.color}></span>{/each}
          </span>
          <Tooltip text="Agent 24% · Human 11% · Waiting 65%"><button type="button" class="info" aria-label="About the time split"><Icon name="info" size={14} /></button></Tooltip>
        </span>
      {/snippet}
    </DetailHeader>
  {/snippet}
  {#snippet notification()}
    <PageNotification type="warning" status="Needs you" message="Stuck on step, Resolve PR Findings Issue">
      {#snippet action()}<Button variant="ghost" size="small" onclick={() => pick(current)}>Open Task</Button>{/snippet}
    </PageNotification>
  {/snippet}

  <div class="steps" aria-label="Run steps">
    {#each steps as s, i}
      <RunStep title={s.title} status={s.status} type={s.type} role={s.role} note={s.note} description={s.description} duration={s.duration}
        selected={selected === i} current={i === current} onclick={() => pick(i)} onmore={() => {}} />
    {/each}
  </div>

  {#snippet panel()}
    <RightPanel type="step" title={step.title} onmaximize={() => {}} onhide={() => (panelOpen = false)}>
      {#snippet badge()}{@const b = badgeFor(step.status)}<Badge tone={b.tone} size="large">{b.label}</Badge>{/snippet}
      <dl class="facts">
        <LabelValue label="Started">{step.started ?? 'Not started'}</LabelValue>
        <LabelValue label="Completed">{step.completed ?? 'Not completed'}</LabelValue>
        <LabelValue label="Duration">{step.duration ?? '0s'}</LabelValue>
      </dl>
      <div class="block">
        <span class="section">Step outputs</span>
        {#if step.output}
          <pre class="output">{#each jsonTokens(step.output) as t}{#if t.k}<span class="j-{t.k}">{t.v}</span>{:else}{t.v}{/if}{/each}</pre>
        {:else}
          <p class="text">No outputs yet.</p>
        {/if}
      </div>
      <div class="block">
        <span class="section">Knowledge used</span>
        <p class="text">This step didn’t read or search any knowledge.</p>
      </div>
    </RightPanel>
  {/snippet}
</DetailPage>

<style>
  .time { display: inline-flex; align-items: center; gap: 10px; font-size: var(--oai-font-size-xs); line-height: 16px; color: var(--oai-color-fg); }
  .total b { font-weight: var(--oai-font-weight-semibold); }
  .bar { display: inline-flex; gap: 2px; width: 240px; height: 8px; border-radius: 4px; overflow: hidden; }
  .seg { display: block; height: 100%; }
  .info { display: inline-flex; padding: 0; border: 0; background: none; cursor: default; color: var(--oai-color-fg); border-radius: 4px; }
  .info:focus-visible { outline: none; box-shadow: var(--oai-shadow-focus); }
  .steps { display: flex; flex-direction: column; gap: 24px; }
  .facts { margin: 0; display: flex; flex-direction: column; gap: 8px; }
  .block { display: flex; flex-direction: column; gap: 8px; }
  .section { display: block; padding: 4px 0; font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); font-weight: var(--oai-font-weight-semibold); text-transform: uppercase; letter-spacing: 0.04em; color: var(--oai-color-fg-muted); }
  .text { margin: 16px 0; font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg); }
  .output { margin: 0; padding: 12px 13px; border-radius: 4px; background: color-mix(in srgb, var(--oai-color-sidebar-hover) 10%, transparent); border: 1px solid var(--oai-color-input-border); font-family: var(--oai-font-family-mono); font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); color: var(--oai-color-fg); overflow: auto; }
  .j-key { color: var(--oai-color-code-key); }
  .j-string { color: var(--oai-color-code-string); }
  .j-number { color: var(--oai-color-code-number); }
</style>
