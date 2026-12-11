<script lang="ts">
  import tokens from '$lib/tokens.json';
  import keel from '../../keel.json';
  import {
    Button, IconButton, Badge, StatusBadge, StatusDot, Meta, Avatar, Timestamp, FilterChip, FilterChipSet, LabelValue,
    Input, Select, InlineFilter, CollectionSearch, StepRow, NavItem, Sidebar, NavPopover, FolderList, SummaryTile, SummaryRow,
    TableHeader, RunRow, ProcessCard, DetailAppBar, HumanChat, QuestionSheet, Composer, RoleAssignmentRow, GlobalSearchDialog,
    Icon, icons, statusTone, type IconName, type Status
  } from '$lib';

  type Tok = { type?: string; light: string; dark?: string; description?: string; keel?: string[] };
  const all = tokens as Record<string, Tok>;
  const groups = [
    { title: 'Colour', prefix: 'color-', note: 'Figma collection "Bits UI · HIOps".' },
    { title: 'Status', prefix: 'status-', note: 'One meaning per colour (Keel K3).' },
    { title: 'Proposed', prefix: 'proposed-', note: 'Used on Figma components but not bound to a variable yet. Each should become a Figma variable or be swapped for an existing token.' }
  ];
  const typeScale = ['6xl', '5xl', '4xl', '3xl', '2xl', 'xl', 'lg', 'base', 'sm', 'xs'];

  let dark = $state(false);
  $effect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; });

  const ago = (mins: number) => new Date(Date.now() - mins * 60_000);
  let searchOpen = $state(false);
  let chip = $state('all');
  let answer = $state<string | undefined>('retry');
  let actor = $state('');
  let folder = $state('pinned');
</script>

<div class="page">
  <header class="top">
    <div>
      <h1>Operandai design system</h1>
      <p class="lede">{keel.throughline}</p>
    </div>
    <Button variant="secondary" size="small" onclick={() => (dark = !dark)}>{dark ? 'Light' : 'Dark'} mode</Button>
  </header>

  <nav class="toc" aria-label="Contents">
    <a href="#keel">Keel</a><a href="#colour">Colour</a><a href="#type">Typography</a><a href="#radius">Radius &amp; shadow</a><a href="#icons">Icons</a>
    <a href="#actions">Actions</a><a href="#status">Status</a><a href="#forms">Forms</a><a href="#nav">Navigation</a><a href="#collections">Collections</a><a href="#detail">Detail &amp; chat</a>
  </nav>

  <section id="keel">
    <h2>Keel</h2>
    <p class="note">The story every token and component traces back to. Tokens reference these by id.</p>
    <div class="keel">
      {#each keel.principles as p}
        <div class="card"><span class="mono">{p.id}</span><h3>{p.title}</h3><p>{p.statement}</p></div>
      {/each}
    </div>
  </section>

  <section id="colour">
    {#each groups as g}
      <h2>{g.title}</h2>
      <p class="note">{g.note}</p>
      <div class="swatches">
        {#each Object.entries(all).filter(([n, t]) => n.startsWith(g.prefix) && t.type === 'color') as [name, t]}
          <div class="swatch">
            <div class="chip" style:background="var(--oai-{name})"></div>
            <div class="meta">
              <code>--oai-{name}</code>
              <span class="mono">{t.light}{t.dark ? ` / ${t.dark}` : ''}</span>
              {#if t.description}<span class="desc">{t.description}</span>{/if}
            </div>
          </div>
        {/each}
      </div>
    {/each}
  </section>

  <section id="type">
    <h2>Typography</h2>
    <p class="note">System sans (SF Pro on Mac). Sizes and line heights are the Tailwind defaults used in HIOps.</p>
    {#each typeScale as s}
      <div class="type-row">
        <code>text-{s}</code><span class="mono">{all[`font-size-${s}`]?.light} / {all[`font-line-height-${s}`]?.light}</span>
        <span style:font-size="var(--oai-font-size-{s})" style:line-height="var(--oai-font-line-height-{s})" style:font-weight="600" class="sample">Roles CRUD REST APIs</span>
      </div>
    {/each}
    <div class="type-row"><code>weights</code><span></span>
      <span class="sample">{#each ['normal', 'medium', 'semibold', 'bold'] as w}<span style:font-weight="var(--oai-font-weight-{w})" style="margin-right:24px">{w}</span>{/each}</span>
    </div>
  </section>

  <section id="radius">
    <h2>Radius &amp; shadow</h2>
    <div class="row wrap">
      {#each ['input', 'small', 'card', 'full'] as r}<div class="radius" style:border-radius="var(--oai-radius-{r})"><code>radius-{r}</code></div>{/each}
    </div>
    <div class="row wrap" style="margin-top:24px">
      {#each ['control', 'field', 'card', 'popover', 'sheet', 'dialog', 'focus'] as s}<div class="shadow" style:box-shadow="var(--oai-shadow-{s})"><code>shadow-{s}</code></div>{/each}
    </div>
  </section>

  <section id="icons">
    <h2>Icons</h2>
    <p class="note">From the Icons frame. They take the text colour. Logo marks are left out on purpose.</p>
    <div class="icons">
      {#each Object.keys(icons) as name}<div class="icon"><Icon name={name as IconName} /><code>{name}</code></div>{/each}
    </div>
  </section>

  <section id="actions">
    <h2>Button</h2>
    {#each ['primary', 'secondary', 'destructive', 'ghost'] as const as v}
      <div class="row">
        <Button variant={v}>Button</Button><Button variant={v} loading>Loading</Button><Button variant={v} disabled>Button</Button>
        <Button variant={v} size="small">Button</Button><Button variant={v} size="small" loading>Loading</Button><Button variant={v} size="small" disabled>Button</Button>
      </div>
    {/each}
    <h2>Icon button</h2>
    {#each ['outline', 'dark', 'ghost'] as const as v}
      <div class="row">
        <IconButton variant={v} icon="plus" label="Add" /><IconButton variant={v} shape="circle" icon="plus" label="Add" />
        <IconButton variant={v} icon="plus" label="Add" disabled /><IconButton variant={v} shape="circle" icon="plus" label="Add" disabled />
      </div>
    {/each}
  </section>

  <section id="status">
    <h2>Badge</h2>
    <p class="note">Status only. For type, actor, counts, versions or assignee use Meta.</p>
    <div class="row wrap">
      {#each ['neutral', 'outline', 'dark', 'success', 'warning', 'danger', 'info', 'agent'] as const as t}<Badge tone={t}>{t}</Badge>{/each}
    </div>
    <div class="row wrap">
      {#each ['neutral', 'outline', 'dark', 'success', 'warning', 'danger', 'info', 'agent'] as const as t}<Badge tone={t} size="large">{t}</Badge>{/each}
    </div>
    <h2>Status badge</h2>
    <div class="row wrap">{#each Object.keys(statusTone) as s}<StatusBadge status={s as Status} />{/each}</div>
    <h2>Status dot</h2>
    <div class="row">
      {#each ['running', 'human-input', 'done', 'failed'] as const as s}<span class="inline"><StatusDot status={s} /> <code>{s}</code></span>{/each}
    </div>
    <h2>Meta</h2>
    <div class="row wrap">
      {#each ['neutral', 'warning', 'info', 'success', 'danger', 'purple'] as const as t}<Meta tone={t} icon="message-circle">{t}</Meta>{/each}
    </div>
    <h2>Step row</h2>
    <div class="panel">
      {#each ['done', 'active', 'waiting', 'failed', 'pending'] as const as st}
        <StepRow state={st} title="Step name" description="What the step does." duration="0s" />
      {/each}
    </div>
    <h2>Avatar &amp; timestamp</h2>
    <div class="row">
      <Avatar name="Ted Unruh" size={48} /><Avatar name="Ted Unruh" /><Avatar name="Ted Unruh" type="image" size={48} /><Avatar name="Ted Unruh" type="image" /><Avatar name="You" type="icon" />
      <Timestamp date={ago(0)} /><Timestamp date={ago(59)} /><Timestamp date={ago(60 * 23)} /><Timestamp date={ago(60 * 24 * 6)} /><Timestamp date="2026-11-23T14:50:00" />
    </div>
  </section>

  <section id="forms">
    <h2>Input &amp; select</h2>
    <div class="grid3">
      <Input label="Label" placeholder="Placeholder" />
      <Input label="Label" placeholder="Placeholder" error="This field is required." />
      <Input label="Label" placeholder="Placeholder" disabled />
      <Select label="Label" options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} />
      <Select label="Label" value="a" options={[{ value: 'a', label: 'Option A' }]} />
      <Select label="Label" disabled options={[]} />
    </div>
    <h2>Collection search</h2>
    <CollectionSearch placeholder="Search runs…">
      {#snippet filters()}
        <InlineFilter label="Status" value="any" options={[{ value: 'any', label: 'Any status' }, { value: 'running', label: 'Running' }]} />
      {/snippet}
    </CollectionSearch>
    <h2>Filter chips</h2>
    <FilterChipSet bind:value={chip} options={[{ value: 'all', label: 'All' }, { value: 'needs', label: 'Needs you' }, { value: 'running', label: 'Running' }, { value: 'done', label: 'Done' }]} />
    <div style="height:12px"></div>
    <FilterChipSet size="40" bind:value={chip} options={[{ value: 'all', label: 'All', count: 17 }, { value: 'needs', label: 'Needs you', count: 3 }, { value: 'running', label: 'Running', count: 9 }, { value: 'done', label: 'Done', count: 5 }]} />
    <h2>Label value</h2>
    <dl class="panel pad" style="max-width:400px">
      <LabelValue label="Process">Requirements to Pull Request</LabelValue>
      <LabelValue label="Label" type="single">Value</LabelValue>
      <LabelValue label="Label" type="vertical">Value</LabelValue>
    </dl>
    <h2>Role assignment row</h2>
    <div style="max-width:680px">
      <RoleAssignmentRow role="Software Engineer" bind:value={actor}
        responsibilities={[{ label: 'Label', value: 'Value' }, { label: 'Label', value: 'Value' }]}
        actors={[{ value: 'jamie', label: 'Jamie Robertson' }, { value: 'yufeng', label: 'Yufeng Lin' }]} />
    </div>
  </section>

  <section id="nav">
    <h2>Sidebar</h2>
    <div class="row top">
      <div class="sidebar-frame">
        <Sidebar userName="Jamie Robertson" onsearch={() => (searchOpen = true)}>
          {#snippet views()}
            <NavItem icon="inbox" label="Tasks" active />
            <NavItem icon="book-open" label="Process Catalog" />
            <NavItem icon="play" label="Runs" />
          {/snippet}
          <NavItem type="child" label="Resolve PR Findings Issue">{#snippet trailing()}<StatusDot status="human-input" />{/snippet}</NavItem>
          <NavItem type="child" label="Org CRUD REST APIs">{#snippet trailing()}<StatusDot status="running" />{/snippet}</NavItem>
          <NavItem type="child" label="Creditor Group CRUD">{#snippet trailing()}<StatusDot status="done" />{/snippet}</NavItem>
        </Sidebar>
      </div>
      <div class="sidebar-frame">
        <Sidebar collapsed userName="Jamie Robertson" onsearch={() => (searchOpen = true)}>
          {#snippet views()}
            <NavItem type="icon" icon="inbox" label="Tasks" active />
            <NavItem type="icon" icon="book-open" label="Process Catalog" />
            <NavItem type="icon" icon="play" label="Runs" />
          {/snippet}
        </Sidebar>
      </div>
      <div class="stack">
        <NavPopover title="Resolve PR Findings Issue" meta="Nov 23" status="human-input" statusLabel="Waiting on you" context={['UX session 1', 'PR Findings Loop Bitbucket']}>
          {#snippet action()}<Button variant="secondary" size="small">Claim</Button>{/snippet}
        </NavPopover>
        <Button variant="secondary" size="small" onclick={() => (searchOpen = true)}>Open global search (⌘K)</Button>
        <FolderList bind:selected={folder}
          views={[{ id: 'pinned', label: 'Pinned', count: 2 }]}
          folders={[{ id: 'eng', label: 'Engineering', count: 2, children: [{ id: 'research', label: 'Research', count: 2 }] }, { id: 'ops', label: 'Operations', count: 2 }, { id: 'itm', label: 'Idea to Market', count: 2 }]} />
      </div>
    </div>
  </section>

  <section id="collections">
    <h2>Summary tiles</h2>
    <SummaryRow label="Run summary">
      <SummaryTile value={11} label="Agents working" onclick={() => {}} />
      <SummaryTile value={11} label="Agents working" onclick={() => {}} selected />
      <SummaryTile value={11} label="Agents working" />
    </SummaryRow>
    <h2>Run list (Header + Run row)</h2>
    <div class="panel" role="table" aria-label="Runs">
      <TableHeader titles={['Run', 'Status', 'Where it is', 'Waiting', 'Started']} />
      <RunRow name="Org CRUD REST APIs" process="Requirements to Pull Request" status="Paused · action required" stepType="Human" stepIcon="user" stepName="Create feature branch" waited="4 days ago" waitingOn="by you" startedBy="Jamie Robertson" href="#collections" />
    </div>
    <h2>Process card</h2>
    <div class="grid3">
      <ProcessCard eyebrow="Version 1" status="Active" title="Pricing Change Review" description="Model and review a pricing change." />
    </div>
  </section>

  <section id="detail">
    <h2>Detail app bar</h2>
    <div class="panel pad"><DetailAppBar parent={{ label: 'Runs', href: '#collections', icon: 'play' }} title="UX session 1" onexpand={() => {}} onpanel={() => {}} /></div>
    <h2>Chat</h2>
    <div class="chat">
      <HumanChat sentAt={ago(4)}>I would like to see more about option 2</HumanChat>
      <Composer>
        {#snippet sheet()}
          <QuestionSheet question="How do you want to handle this PR?" bind:value={answer} onclose={() => {}}
            options={[
              { value: 'retry', label: 'Retry', description: 'You will manually review and merge PR #18 in Bitbucket yourself' },
              { value: 'revise', label: 'Revise', description: 'Have platform team add Bitbucket integration, then retry.' },
              { value: 'other', label: 'Other', description: 'Have platform team add Bitbucket integration, then retry.' }
            ]}>
            {#snippet actions()}<Button variant="secondary" size="small">Button</Button><Button size="small">Button</Button>{/snippet}
          </QuestionSheet>
        {/snippet}
        {#snippet toolbar()}<Badge tone="neutral">Badge</Badge><Badge tone="agent">Badge</Badge>{/snippet}
      </Composer>
    </div>
  </section>
</div>

<GlobalSearchDialog bind:open={searchOpen} sections={[
  { heading: 'Needs your attention', results: [
    { id: '1', kind: 'Task', title: 'Resolve implementation issue · Org CRUD', subtitle: 'Org CRUD REST APIs · blocked on you', status: 'Claimed' },
    { id: '2', kind: 'Task', title: 'Resolve issue · Creditor', subtitle: 'Creditor Group CRUD REST APIs · 6 days', status: 'Unclaimed' },
    { id: '3', kind: 'Run', title: 'Creditor Group CRUD', subtitle: 'Requirements to Pull Request', status: 'Waiting on a person' }
  ] },
  { heading: 'Recent', results: [
    { id: '4', kind: 'Run', title: 'Org CRUD REST APIs', subtitle: 'opened 10 min ago', status: 'Running' },
    { id: '5', kind: 'Process', title: 'Requirements to Pull Request', subtitle: '43 steps' },
    { id: '6', kind: 'File', title: 'implementation-plan.md', subtitle: 'Org CRUD REST APIs' }
  ] }
]} />

<style>
  .page { max-width: 1240px; margin: 0 auto; padding: 48px 32px 120px; }
  .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; }
  h1 { margin: 0; font-size: var(--oai-font-size-4xl); line-height: var(--oai-font-line-height-4xl); font-weight: var(--oai-font-weight-bold); }
  .lede { margin: 8px 0 0; max-width: 720px; color: var(--oai-color-fg-alt); }
  .toc { display: flex; flex-wrap: wrap; gap: 4px 16px; margin: 24px 0 8px; padding: 12px 0; border-bottom: 1px solid var(--oai-color-border); position: sticky; top: 0; background: var(--oai-color-canvas); z-index: 1; }
  .toc a { color: var(--oai-color-fg-alt); font-size: var(--oai-font-size-sm); text-decoration: none; }
  .toc a:hover { color: var(--oai-color-fg); }
  section { padding-top: 24px; scroll-margin-top: 56px; }
  h2 { margin: 32px 0 12px; font-size: var(--oai-font-size-xl); line-height: var(--oai-font-line-height-xl); font-weight: var(--oai-font-weight-semibold); }
  h3 { margin: 6px 0 4px; font-size: var(--oai-font-size-base); }
  .note { margin: -4px 0 16px; color: var(--oai-color-fg-alt); font-size: var(--oai-font-size-sm); }
  code, .mono { font-family: var(--oai-font-family-mono); font-size: 12px; }
  .row { display: flex; align-items: center; gap: 16px; margin-bottom: 12px; }
  .row.top { align-items: flex-start; gap: 32px; }
  .wrap { flex-wrap: wrap; }
  .inline { display: inline-flex; align-items: center; gap: 6px; }
  .stack { display: flex; flex-direction: column; gap: 16px; align-items: flex-start; }
  .grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
  .card, .panel { background: var(--oai-color-bg); border: 1px solid var(--oai-color-border-soft); border-radius: var(--oai-radius-card); }
  .card { padding: 16px; }
  .card p { margin: 0; color: var(--oai-color-fg-alt); font-size: var(--oai-font-size-sm); }
  .pad { padding: 0 24px; }
  .keel { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  .swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px; }
  .swatch { display: flex; gap: 12px; align-items: flex-start; }
  .swatch .chip { width: 48px; height: 48px; flex: none; border-radius: 10px; border: 1px solid var(--oai-color-border);
    background-image: linear-gradient(45deg, #0000 0 0); }
  .swatch .meta { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .swatch .desc { font-size: var(--oai-font-size-xs); color: var(--oai-color-fg-alt); }
  .type-row { display: grid; grid-template-columns: 120px 120px 1fr; align-items: baseline; gap: 16px; padding: 8px 0; border-bottom: 1px solid var(--oai-color-border); }
  .sample { white-space: nowrap; overflow: hidden; }
  .radius, .shadow { width: 140px; height: 80px; display: flex; align-items: flex-end; padding: 10px; background: var(--oai-color-bg); border: 1px solid var(--oai-color-border-soft); }
  .shadow { border-radius: var(--oai-radius-small); border-color: transparent; }
  .icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px; color: var(--oai-color-fg-alt); }
  .icon { display: flex; align-items: center; gap: 10px; padding: 8px; }
  .sidebar-frame { height: 640px; border-radius: 12px; overflow: hidden; }
  .chat { max-width: 760px; display: flex; flex-direction: column; gap: 16px; padding: 24px; background: var(--oai-color-canvas); border: 1px solid var(--oai-color-border); border-radius: var(--oai-radius-card); }
</style>
