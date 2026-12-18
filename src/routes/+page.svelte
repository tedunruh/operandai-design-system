<script lang="ts">
  import { tick } from 'svelte';
  import { base } from '$app/paths';
  import { jsonTokens } from './views/json';
  import { slide } from 'svelte/transition';
  import { cubicInOut } from 'svelte/easing';
  import logoMark from '$lib/assets/operandai-mark@4x.png';
  import tokens from '$lib/tokens.json';
  import keel from '../../keel.json';
  import {
    Button, IconButton, Badge, StatusBadge, StatusDot, Meta, Avatar, Timestamp, FilterChip, FilterChipSet, LabelValue,
    Input, Select, InlineFilter, CollectionSearch, NavItem, Sidebar, NavPopover, FolderList, SummaryTile, SummaryRow,
    TableHeader, RunRow, ProcessCard, BackHeader, HumanChat, QuestionSheet, Composer, RoleAssignmentRow, GlobalSearchDialog,
    RunStatus, RunType, RunStep, Tab, TabList, Tooltip, DropdownMenu, Checkbox, Radio, Switch, PageNotification,
    CollectionToolbar, RightPanel, AgentCard, AIChat, DetailHeader,
    Icon, icons, runStatuses, runStatusDefs, suggestedTiles, type IconName, type RunStatusName
  } from '$lib';

  type Tok = { type?: string; light: string; dark?: string; description?: string; keel?: string[]; darkProvisional?: boolean };
  const all = tokens as Record<string, Tok>;
  // Color tokens grouped by what they are used for, lightest to darkest within each group.
  const colorGroups = [
    { title: 'Surfaces', names: ['canvas', 'bg', 'muted'] },
    { title: 'Text', names: ['fg', 'fg-alt', 'fg-subtle', 'fg-muted', 'fg-inverse'] },
    { title: 'Borders', names: ['border', 'input-border', 'input-border-hover', 'border-strong', 'border-on-dark'] },
    { title: 'Interaction states', names: ['hover-subtle', 'muted-hover', 'selected'] },
    { title: 'Actions', names: ['destructive', 'destructive-hover'] },
    { title: 'Agent', names: ['agent-bg', 'agent-fg', 'agent-accent'] },
    { title: 'Sidebar', names: ['sidebar-bg', 'sidebar-hover', 'sidebar-active', 'sidebar-search-bg', 'sidebar-search-border', 'sidebar-muted-fg'] },
    { title: 'Code', names: ['code-key', 'code-string', 'code-number'] }
  ].map((g) => ({ ...g, names: g.names.map((n) => 'color-' + n) }));
  const statusGroup = {
    title: 'Status',
    note: 'One meaning per color (Keel K3). Purple is a meta tone, not a status.',
    names: ['info-bg', 'info-bg-subtle', 'info-fg', 'warning-bg', 'warning-bg-subtle', 'warning-fg', 'danger-bg', 'danger-bg-subtle', 'danger-fg', 'success-bg', 'success-bg-subtle', 'success-fg', 'purple-bg', 'purple-fg'].map((n) => 'status-' + n)
  };
  // Any color token not placed above still shows, under Other, so nothing goes missing.
  const placed = new Set([...colorGroups, statusGroup].flatMap((g) => g.names));
  const unplaced = Object.keys(all).filter((n) => all[n].type === 'color' && !placed.has(n));
  const swatchGroups = [...colorGroups, ...(unplaced.length ? [{ title: 'Other', names: unplaced }] : []), statusGroup]
    .map((g) => ({ ...g, names: g.names.filter((n) => all[n]) }));
  const spaceTokens = Object.entries(all).filter(([n]) => n.startsWith('space-'));
  const spaceScale = spaceTokens.filter(([n]) => /^space-\d+$/.test(n));
  const spaceDefaults = spaceTokens.filter(([n]) => !/^space-\d+$/.test(n));
  const buttonUsage = [
    { variant: 'primary', title: 'Primary', text: 'The one next step: Claim, Start run, Send answer. One per view, card or dialog.' },
    { variant: 'secondary', title: 'Secondary', text: 'Alternatives beside a Primary (Cancel, Back), or the main action when several items each have one, like Start on every Process card.' },
    { variant: 'destructive', title: 'Destructive', text: 'Removes or stops something that is hard to undo: Delete process, Cancel run. Confirm first, and say what will be lost.' },
    { variant: 'ghost', title: 'Ghost', text: 'Low-emphasis actions in busy areas: toolbars, Show more, Clear filters. Never the main action.' }
  ] as const;
  const buttonGuides = [
    { title: 'Size', points: ['Default (48px) for page and dialog actions.', 'Small (36px) inside cards, rows, popovers and sheets.', 'Keep one size within a group of buttons.'] },
    { title: 'Labels', points: ['Start with a verb and name the thing: Claim task, Delete process.', 'Sentence case, one to three words.', 'Avoid OK, Submit or Yes; say what will happen.'] },
    { title: 'States', points: ['Loading while the action runs: it keeps its width and blocks a second click.', 'Disabled only when something is missing, with the reason shown nearby.', 'Prefer an enabled button plus a clear error over a silent disabled one.'] },
    { title: 'Placement', points: ['In dialogs and sheets, Primary sits on the right and Secondary on the left.', 'Keep Destructive apart from Primary so one is not mistaken for the other.', 'A card with one action can make it full width.'] }
  ];
  const iconButtonUsage = [
    { variant: 'outline', title: 'Outline', text: 'A standalone icon action on a light surface that needs to read clearly as a button, such as Add.' },
    { variant: 'dark', title: 'Dark', text: 'The main action of a compact control, such as Send in the Composer. One per group.' },
    { variant: 'ghost', title: 'Ghost', text: 'Supporting actions in app bars, toolbars and card corners: Expand, Show panel, More actions, Attach a file.' }
  ] as const;
  const iconButtonGuides = [
    { title: 'Shape', points: ['Square by default.', 'Circle for an action that floats on its own or sits beside round elements such as avatars.'] },
    { title: 'Labels', points: ['Always give a label. It is the accessible name and the tooltip.', 'Name the action and the thing: More actions for Pricing Change Review.'] },
    { title: 'Behavior', points: ['For on/off controls such as Show panel, set aria-pressed.', 'No destructive icon buttons: use a Destructive Button with text.', 'Disabled follows the same rule as Button: show why.'] }
  ];
  // Placeholder photo for the demo (a plain gradient, not a real person).
  const samplePhoto = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fb7c9"/><stop offset="1" stop-color="#5b7489"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="#e8eef3"/><path d="M8 46c2-10 9-15 16-15s14 5 16 15z" fill="#e8eef3"/></svg>');
  const avatarUsage = [
    { type: 'image', title: 'Image', text: 'The person has a profile photo. The quickest way to recognize someone, so use it whenever a photo exists. Without one it falls back to initials.' },
    { type: 'initials', title: 'Initials', text: 'A named person with no photo: run owners, assignees, collaborators. Shown at 48px in muted gray, and at 32px in the account footer.' },
    { type: 'icon', title: 'Icon', text: 'A person whose identity does not need showing: your own messages in Chat ("You"), or someone not known yet.' }
  ] as const;
  const avatarGuides = [
    { title: 'Size', points: ['48px where the person is the subject: profile headers, an assignee picked in a detail view.', '32px in lists, rows, chat and the sidebar account footer.', 'Keep one size within a list.'] },
    { title: 'Pairing', points: ['Beside a name the avatar is a visual aid; the name carries the meaning.', 'On its own, show the full name in a tooltip or popover.', 'Use Meta with the person icon, not an Avatar, for a compact "Started by" in table cells.'] },
    { title: 'Agents', points: ['Avatars are for people. Agents are shown with the agent badge and agent colors (Keel K2).'] }
  ];
  const dateFormats = [
    { use: 'Recent', example: 'Just now · 12 min ago · 1 hr ago · 3 days ago', when: 'Under 7 days. Lists, rows, chat.' },
    { use: 'Date', example: 'Nov 23, 2026', when: '7 days or older. The default for anything shown in the product.' },
    { use: 'Short date', example: 'Nov 23', when: 'Tight spaces, and only for the current year (popovers, compact meta).' },
    { use: 'Date and time', example: 'Nov 23, 2026, 2:50 PM', when: 'Hover on a Timestamp, audit trails, run and step details.' },
    { use: 'Written in full', example: 'November 23, 2026', when: 'Sentences, documents, emails and exports read by people.' },
    { use: 'Range', example: 'Nov 23 – 25, 2026 · Nov 23 – Dec 2, 2026', when: 'Spans of days. Use an en dash with spaces; repeat only what changes.' }
  ];
  const dateGuides = [
    { title: 'Never', points: ['11/23/2026, 23/11/2026 or 2026-11-23 in anything a person reads.', 'ISO dates belong only in machine-readable places, such as the datetime attribute of <time>.'] },
    { title: 'Time', points: ['12-hour clock with AM or PM: 2:50 PM, 9:05 AM.', 'No leading zero on the hour; always two digits for minutes.', 'Show the time zone (2:50 PM CST) only when people in different zones need to coordinate.'] },
    { title: 'Behavior', points: ['Always render dates in a <time datetime> element.', 'A relative time always offers the full date and time on hover or focus.', 'Order: month, day, year, with a comma after the day.'] }
  ];
  // The decided type set: one row per size, weights as columns (see DESIGN_SYSTEM.md, Type).
  const W3 = ['normal', 'medium', 'semibold'];
  const typeSet = [
    { name: 'text-[11px]', size: '11px', lh: '1.5', w: ['medium', 'semibold'], use: 'Badges, counts, shortcut keys, small labels' },
    { name: 'text-xs', size: 'xs', w: W3, use: 'Meta, helper text, table cells' },
    { name: 'text-[13px]', size: '13px', lh: '1.5', w: W3, use: 'Sidebar, breadcrumbs, dense lists' },
    { name: 'text-sm', size: 'sm', w: W3, use: 'Main UI text, buttons, tabs, form labels' },
    { name: 'text-base', size: 'base', w: W3, use: 'Prominent labels, panel titles, card text' },
    { name: 'text-lg', size: 'lg', w: W3, use: 'Section headings' },
    { name: 'heading/xl', size: 'xl', fam: 'heading', w: ['normal'], use: 'Agent card headline' },
    { name: 'heading/2xl', size: '2xl', fam: 'heading', w: ['normal'], use: 'Composer question, panel task title' },
    { name: 'heading/3xl', size: '3xl', fam: 'heading', w: ['normal'], use: 'Detail header, Agent card values' },
    { name: 'heading/4xl', size: '4xl', fam: 'heading', w: ['normal'], use: '36px titles' },
    { name: 'heading/5xl', size: '5xl', fam: 'heading', w: ['normal'], use: 'Collection page titles, Summary tile numbers' },
    { name: 'code/12', size: 'xs', lhTok: 'xs', fam: 'mono', w: ['normal'], use: 'Code and machine output' },
    { name: 'code/13', size: '13px', lhTok: 'sm', fam: 'mono', w: ['normal'], use: 'Code and machine output' }
  ];

  let dark = $state(false);
  $effect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; });

  const ago = (mins: number) => new Date(Date.now() - mins * 60_000);
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let panelType = $state<'step' | 'task'>('step');
  const stepOutput = {
    id: '8c850567-3704-405c-a561-6751efa46d76',
    data: { base_sha: 'd572586325b7', head_sha: 'b677665e15b3', snapshot_id: 'fc7304b8-5d33-4f5a-b141-5abfbde39854', waited_seconds: 0, cold_review_status: 'ready' }
  };
  let summaryPick = $state(1);
  let questionOpen = $state(true);
  let searchOpen = $state(false);
  let chip = $state('all');
  let answer = $state<string | undefined>(undefined);
  let actor = $state('');
  let folder = $state('pinned');
  let panelTab = $state('task');
  let sidebarCollapsed = $state(false);
  let taskChip = $state('my');
  let viewTab = $state('my');
  let selectedStep = $state(1);
  let agree = $state(true);
  let notify = $state(false);
  let followUp = $state(true);
  let urgency = $state('normal');
  let menuOpen = $state(false);
  const runStatusNames = Object.keys(runStatusDefs) as RunStatusName[];
  const steps = [
    { title: 'Evaluator Router', status: 'Done', type: 'Router', description: 'Routes the run on the evaluator’s verdict.', duration: '1s' },
    { title: 'Evaluate Code', status: 'Retried', type: 'Agent', note: '2 tries', description: 'Agent checks the finding responses against the new commit.', duration: '1m 18s' },
    { title: 'Resolve PR Findings Issue', status: 'Needs you', type: 'Human', role: 'Software Engineer', description: 'A person helps a step that got stuck or wasn’t confident enough to carry on.', duration: '3h' },
    { title: 'Cleanup Agent Workspace', status: 'Queued', type: 'System', description: 'Removes the run’s working copy of the code.' }
  ] as const;

  // Left-nav pages. Each shows on its own; Basics also lists its parts.
  const pages = [
    { id: 'basics', label: 'Basics', parts: [
      { id: 'keel', label: 'Keel' }, { id: 'color', label: 'Color' }, { id: 'type', label: 'Typography' }, { id: 'spacing', label: 'Spacing' },
      { id: 'radius', label: 'Radius & shadow' }, { id: 'icons', label: 'Icons' }
    ] },
    { id: 'actions', label: 'Actions', parts: [
      { id: 'button', label: 'Button' }, { id: 'icon-button', label: 'Icon button' }
    ] },
    { id: 'status', label: 'Status', parts: [
      { id: 'avatar', label: 'Avatar' }, { id: 'badge', label: 'Badge' }, { id: 'status-badge', label: 'Status badge' }, { id: 'status-dot', label: 'Status dot' }, { id: 'run-status', label: 'Run status' }, { id: 'run-type', label: 'Run type' }, { id: 'meta', label: 'Meta' }, { id: 'tooltip', label: 'Tooltip' }, { id: 'timestamp', label: 'Timestamp' }
    ] },
    { id: 'forms', label: 'Forms', parts: [
      { id: 'input-select', label: 'Input & select' }, { id: 'collection-search', label: 'Collection search' }, { id: 'filter-chips', label: 'Filter chips' }, { id: 'label-value', label: 'Label value' }, { id: 'role-assignment-row', label: 'Role assignment row' }, { id: 'choices', label: 'Checkbox, radio & switch' }
    ] },
    { id: 'nav', label: 'Navigation', parts: [
      { id: 'sidebar', label: 'Sidebar' }, { id: 'back-header', label: 'Back header' }, { id: 'tabs', label: 'Tabs' }, { id: 'folder-list', label: 'Folder list' }, { id: 'dropdown-menu', label: 'Dropdown menu' }
    ] },
    { id: 'collections', label: 'Collections', parts: [
      { id: 'summary-tiles', label: 'Summary tiles' }, { id: 'collection-toolbar', label: 'Collection toolbar' }, { id: 'run-list', label: 'Run list' }, { id: 'run-step', label: 'Run step' }, { id: 'process-card', label: 'Process card' }
    ] },
    { id: 'detail', label: 'Detail', parts: [
      { id: 'detail-header', label: 'Detail header' }, { id: 'page-notification', label: 'Page notification' }, { id: 'right-panel', label: 'Right panel' }, { id: 'agent-card', label: 'Agent card' }
    ] },
    { id: 'chat', label: 'Chat', parts: [
      { id: 'ai-message', label: 'AI message' }, { id: 'human-message', label: 'Human message' }, { id: 'composer', label: 'Composer' }
    ] },
    { id: 'views', label: 'Page views', parts: [
      { id: 'run-collection', label: 'Run collection', href: '/views/runs' },
      { id: 'run-detail', label: 'Run detail', href: '/views/run' }
    ] }
  ];
  // One long page: the nav lists every section and its parts, and highlights where you are.
  const spyIds = pages.flatMap((p) => [p.id, ...p.parts.filter((s) => !('href' in s && s.href)).map((s) => s.id)]);
  const groupOf = (id: string) => pages.find((p) => p.id === id || p.parts.some((s) => s.id === id))?.id ?? 'basics';
  let page = $state('basics');
  let hash = $state('');

  // Nav search: filters the nav as you type; Enter jumps to the first match, Esc clears, / focuses.
  let q = $state('');
  let searchEl: HTMLInputElement | undefined = $state();
  const navItems = $derived.by(() => {
    const n = q.trim().toLowerCase();
    if (!n) return pages;
    return pages.flatMap((p) => {
      const hit = p.label.toLowerCase().includes(n);
      const parts = hit ? p.parts : p.parts.filter((s) => s.label.toLowerCase().includes(n));
      return hit || parts.length ? [{ ...p, parts }] : [];
    });
  });
  const hrefOf = (item: { id: string; href?: string }) => ('href' in item && item.href ? base + item.href : '#' + item.id);
  const searchKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { q = ''; return; }
    if (e.key !== 'Enter') return;
    const first = navItems[0];
    if (!first) return;
    const target = q.trim() && first.parts.length && !first.label.toLowerCase().includes(q.trim().toLowerCase()) ? first.parts[0] : first;
    e.preventDefault();
    const href = hrefOf(target);
    if (href.startsWith('#')) { location.hash = href; document.getElementById(target.id)?.scrollIntoView(); q = ''; searchEl?.blur(); }
    else location.href = href;
  };
  $effect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t?.isContentEditable)) { e.preventDefault(); searchEl?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  $effect(() => {
    let raf = 0;
    const spy = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let cur = spyIds[0];
        for (const id of spyIds) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 96) cur = id;
        }
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) cur = spyIds.at(-1) ?? cur;
        hash = cur;
        page = groupOf(cur);
        tick().then(() => {
          const side = document.querySelector('.side');
          const link = side?.querySelector('a[aria-current="location"]') ?? side?.querySelector('a[aria-current="page"]');
          if (!side || !link) return;
          const r = link.getBoundingClientRect(), sr = side.getBoundingClientRect();
          const topEdge = (side.querySelector('.side-top')?.getBoundingClientRect().bottom ?? sr.top) + 24;
          if (r.top < topEdge) side.scrollTop -= topEdge - r.top;
          else if (r.bottom > sr.bottom - 80) side.scrollTop += r.bottom - (sr.bottom - 80);
        });
      });
    };
    tick().then(() => {
      const target = location.hash.slice(1);
      if (target) document.getElementById(target)?.scrollIntoView();
      spy();
    });
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('hashchange', spy);
    return () => { window.removeEventListener('scroll', spy); window.removeEventListener('hashchange', spy); };
  });
  const navTasks: { label: string; title: string; meta: string; dot: 'human-input' | 'running'; context: string[]; claim?: boolean }[] = [
    { label: 'Process Catalog', title: 'Review Process Catalog changes', meta: 'Nov 23', dot: 'human-input', context: ['UX session 1', 'Process Catalog'] },
    { label: 'Code review · UX session 1', title: 'Code review', meta: 'Nov 23', dot: 'running', context: ['UX session 1', 'PR Findings Loop Bitbucket'] },
    { label: 'Resolve plan · Roles CRUD', title: 'Resolve PR Findings Issue', meta: 'Nov 23', dot: 'human-input', context: ['Roles CRUD', 'PR Findings Loop Bitbucket'], claim: true },
    { label: 'Requirements · Users', title: 'Confirm requirements', meta: 'Nov 22', dot: 'human-input', context: ['Users', 'Requirements Loop'] }
  ];
</script>

<div class="shell">
  <aside class="side" data-theme="light">
    <div class="side-top">
    <a class="brand" href="#basics">
      <img src={logoMark} alt="" width="24" height="24" />
      <span><span class="brand-name">OPERANDAI</span><span class="brand-sub">Design system</span></span>
    </a>
    <div class="nav-search">
      <input bind:this={searchEl} bind:value={q} onkeydown={searchKey} type="search" placeholder="Jump to…" aria-label="Find a section" aria-controls="guide-nav" autocomplete="off" spellcheck="false" />
      <kbd aria-hidden="true">/</kbd>
    </div>
    </div>
    <nav aria-label="Style guide" id="guide-nav">
      {#if !navItems.length}<p class="nav-empty">No sections match “{q}”.</p>{/if}
      <ul>
        {#each navItems as p (p.id)}
          <li>
            <a href={'#' + p.id} aria-current={page === p.id ? 'page' : undefined} class="group">{p.label}</a>
            {#if p.parts.length}
              <ul class="parts">
                {#each p.parts as part}<li><a href={hrefOf(part)} aria-current={hash === part.id ? 'location' : undefined}>{part.label}</a></li>{/each}
              </ul>
            {/if}
          </li>
        {/each}
      </ul>
    </nav>
    <div class="theme-toggle">
      <span class:on={!dark}>Light</span>
      <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode" class="switch" onclick={() => (dark = !dark)}><span class="knob"></span></button>
      <span class:on={dark}>Dark</span>
    </div>
  </aside>

  <main class="page">
  <div id="basics">
  <h1>Basics</h1>
  <p class="lede">{keel.throughline}</p>

  <section id="keel">
    <h2>Keel</h2>
    <p class="note">The story every token and component traces back to. Tokens reference these by id.</p>
    <div class="keel">
      {#each keel.principles as p}
        <div class="card"><span class="mono">{p.id}</span><h3>{p.title}</h3><p>{p.statement}</p></div>
      {/each}
    </div>
  </section>

  <section id="color">
    <h2>Color</h2>
    <p class="note">Figma collection "Bits UI · HIOps", grouped by usage.</p>
    {#each swatchGroups as g}
      <h3 class="swatch-group">{g.title}</h3>
      {#if 'note' in g}<p class="note">{g.note}</p>{/if}
      <div class="swatches">
        {#each g.names.map((n) => [n, all[n]] as const) as [name, t]}
          <div class="swatch">
            <div class="chip" style:background="var(--oai-{name})"></div>
            <div class="meta">
              <code>--oai-{name}</code>
              <span class="mono">{t.light}{t.dark ? ` / ${t.dark}` : ''}{t.darkProvisional ? ' (dark provisional)' : ''}</span>
              {#if t.description}<span class="desc">{t.description}</span>{/if}
            </div>
          </div>
        {/each}
      </div>
    {/each}
  </section>

  <section id="type">
    <h2>Typography</h2>
    <p class="note">Two prefixes, by size: <code>text-</code> for 18px and below, <code>heading/</code> for 20px and up. Code has its own mono styles. Nothing smaller than 11px.</p>

    <h3 class="swatch-group" id="type-text">Text</h3>
    <p class="note">System sans (SF Pro on Mac), 18px and below, in three weights: <b>normal</b> for body text, <b>medium</b> for controls such as buttons, tabs and form labels, <b>semibold</b> for section labels, headings and names. No bold; symbols such as the • separator use semibold. 11px and 13px are under review.</p>
    <div class="type-set">
      <span class="ts-h">Style</span><span class="ts-h">Size / line</span>{#each W3 as w}<span class="ts-h">{w}</span>{/each}
      {#each typeSet.filter((t) => t.name.startsWith('text-')) as t}
        <span><code>{t.name}</code><small>{t.use}</small></span>
        <span class="mono">{all[`font-size-${t.size}`]?.light ?? t.size} / {t.lh ?? all[`font-line-height-${t.lhTok ?? t.size}`]?.light}</span>
        {#each W3 as w}
          {#if t.w.includes(w)}
            <span class="sample" style:font-size="var(--oai-font-size-{t.size})" style:line-height={t.lh ?? `var(--oai-font-line-height-${t.lhTok ?? t.size})`} style:font-weight="var(--oai-font-weight-{w})">Aa</span>
          {:else}<span class="ts-none">—</span>{/if}
        {/each}
      {/each}
    </div>

    {#each [['type-headings', 'Headings', 'heading/', 'Lucida Grande (<code>--oai-font-family-heading</code>), 20px and up, regular weight only. Lucida Grande is on every Mac; other systems fall back to Lucida Sans.'], ['type-code', 'Code', 'code/', 'Mono for code and machine output, regular weight only. Figma uses IBM Plex Mono in place of SF Mono.']] as [id, title, prefix, note]}
      <h3 class="swatch-group" {id}>{title}</h3>
      <p class="note">{@html note}</p>
      <div class="type-set one">
        <span class="ts-h">Style</span><span class="ts-h">Size / line</span><span class="ts-h">Sample</span>
        {#each typeSet.filter((t) => t.name.startsWith(prefix)) as t}
          <span><code>{t.name}</code><small>{t.use}</small></span>
          <span class="mono">{all[`font-size-${t.size}`]?.light ?? t.size} / {t.lh ?? all[`font-line-height-${t.lhTok ?? t.size}`]?.light}</span>
          <span class="sample" style:font-size="var(--oai-font-size-{t.size})" style:line-height={t.lh ?? `var(--oai-font-line-height-${t.lhTok ?? t.size})`} style:font-weight="var(--oai-font-weight-normal)" style:font-family="var(--oai-font-family-{t.fam})">{prefix === 'code/' ? 'verdict == reconsider' : 'Roles CRUD REST APIs'}</span>
        {/each}
      </div>
    {/each}
  </section>

  <section id="spacing">
    <h2>Spacing</h2>
    <p class="note">Padding, margin and gap. Taken from what the components use; Figma has no spacing variables yet. Names are the size in px.</p>
    <h3 class="swatch-group">Scale</h3>
    <div class="space-scale">
      {#each spaceScale as [name, t]}
        <code>--oai-{name}</code>
        <span class="space-bar" style:width="var(--oai-{name})"></span>
        <span class="mono">{t.light} · {t.description?.split('. ')[0]}</span>
      {/each}
    </div>
    <h3 class="swatch-group">Defaults</h3>
    <p class="note">Pick by job. Each one is a step on the scale.</p>
    <div class="space-defaults">
      {#each spaceDefaults as [name, t]}
        <div class="space-demo"><span class="space-box" style:padding="var(--oai-{name})"><span></span></span></div>
        <div class="meta"><code>--oai-{name}</code><span class="mono">{t.light}</span><span class="desc">{(t.description ?? '').replace(/^Default: (.)/, (_, c) => c.toUpperCase())}</span></div>
      {/each}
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
    <p class="note">From the Icons frame. They take the text color. Logo marks are left out on purpose.</p>
    <div class="icons">
      {#each Object.keys(icons) as name}<div class="icon"><Icon name={name as IconName} /><code>{name}</code></div>{/each}
    </div>
  </section>

  </div>

  <section id="actions">
    <h1>Actions</h1>
    <h2 id="button">Button</h2>
    <p class="note">For actions with a text label. Lead the person to the next step (Keel K5): each view, card or dialog has at most one Primary button.</p>
    <div class="usage">
      {#each buttonUsage as u}
        <div class="usage-text"><h3>{u.title}</h3><p>{u.text}</p></div>
        <div class="row wrap">
          <Button variant={u.variant}>Button</Button><Button variant={u.variant} loading>Loading</Button><Button variant={u.variant} disabled>Button</Button>
          <Button variant={u.variant} size="small">Button</Button><Button variant={u.variant} size="small" loading>Loading</Button><Button variant={u.variant} size="small" disabled>Button</Button>
        </div>
      {/each}
    </div>
    <div class="guides">
      {#each buttonGuides as g}<div class="card"><h3>{g.title}</h3><ul>{#each g.points as pt}<li>{pt}</li>{/each}</ul></div>{/each}
    </div>

    <h2 id="icon-button">Icon button</h2>
    <p class="note">For actions whose icon is widely understood, where space is tight: app bars, toolbars, card corners, the Composer. If the meaning could be unclear, use a Button with text.</p>
    <div class="usage">
      {#each iconButtonUsage as u}
        <div class="usage-text"><h3>{u.title}</h3><p>{u.text}</p></div>
        <div class="row wrap">
          <IconButton variant={u.variant} icon="plus" label="Add" /><IconButton variant={u.variant} shape="circle" icon="plus" label="Add" />
          <IconButton variant={u.variant} icon="plus" label="Add" disabled /><IconButton variant={u.variant} shape="circle" icon="plus" label="Add" disabled />
        </div>
      {/each}
    </div>
    <div class="guides">
      {#each iconButtonGuides as g}<div class="card"><h3>{g.title}</h3><ul>{#each g.points as pt}<li>{pt}</li>{/each}</ul></div>{/each}
    </div>
  </section>

  <section id="status">
    <h1>Status</h1>
    <h2 id="avatar">Avatar</h2>
    <p class="note">Shows who did something or who something belongs to. Always pass the person's name: it is the accessible name, and the initials come from it.</p>
    <div class="usage">
      {#each avatarUsage as u}
        <div class="usage-text"><h3>{u.title}</h3><p>{u.text}</p></div>
        <div class="row wrap">
          {#if u.type === 'icon'}<Avatar name="You" type="icon" />
          {:else}<Avatar name="Ted Unruh" type={u.type} src={u.type === 'image' ? samplePhoto : undefined} size={48} /><Avatar name="Ted Unruh" type={u.type} src={u.type === 'image' ? samplePhoto : undefined} />{/if}
        </div>
      {/each}
    </div>
    <div class="guides">
      {#each avatarGuides as g}<div class="card"><h3>{g.title}</h3><ul>{#each g.points as pt}<li>{pt}</li>{/each}</ul></div>{/each}
    </div>
    <h2 id="badge">Badge</h2>
    <p class="note">Status only. For type, actor, counts, versions or assignee use Meta.</p>
    <div class="row wrap">
      {#each ['neutral', 'outline', 'dark', 'success', 'warning', 'danger', 'info', 'agent'] as const as t}<Badge tone={t}>{t}</Badge>{/each}
    </div>
    <div class="row wrap">
      {#each ['neutral', 'outline', 'dark', 'success', 'warning', 'danger', 'info', 'agent'] as const as t}<Badge tone={t} size="large">{t}</Badge>{/each}
    </div>
    <h2 id="status-badge">Status badge</h2>
    <p class="note">What each run status means. In progress runs can still change; finished runs cannot.</p>
    <div class="status-groups">
      {#each runStatuses as g}
        <div>
          <h3>{g.group}</h3>
          <dl class="status-defs">
            {#each g.items as item}
              <dt><StatusBadge status={item.status} /></dt>
              <dd>{item.definition}</dd>
            {/each}
          </dl>
        </div>
      {/each}
    </div>
    <h2 id="status-dot">Status dot</h2>
    <div class="row">
      {#each ['running', 'human-input', 'done', 'failed'] as const as s}<span class="inline"><StatusDot status={s} /> <code>{s}</code></span>{/each}
    </div>
    <h2 id="run-status">Run status</h2>
    <p class="note">Run and step status: one glyph and one or two words. The icon, tone and label come with the status, so each shape means one thing (Keel K3, K4). Default (14px) for lists and tables, large (20px) for the run route and page notifications.</p>
    <div class="status-defs-card">
      <dl class="status-defs">
        {#each runStatusNames as s}<dt><RunStatus status={s} /></dt><dd>{runStatusDefs[s].meaning}</dd>{/each}
      </dl>
    </div>
    <div class="row wrap">{#each runStatusNames as s}<RunStatus status={s} size="large" />{/each}</div>
    <p class="note">Icon only, for the run route, tables and the sidebar. The word moves into the tooltip and accessible name.</p>
    <div class="row wrap">{#each runStatusNames as s}<Tooltip text={s}><RunStatus status={s} size="large" showLabel={false} /></Tooltip>{/each}</div>
    <h2 id="run-type">Run type</h2>
    <p class="note">Who does a step. People show by role.</p>
    <div class="row wrap"><RunType type="Agent" /><RunType type="Router" /><RunType type="System" /><RunType type="Human" role="Software Engineer" /></div>
    <h2 id="meta">Meta</h2>
    <div class="row wrap">
      {#each ['neutral', 'warning', 'info', 'success', 'danger', 'purple'] as const as t}<Meta tone={t} icon="message-circle">{t}</Meta>{/each}
    </div>
    <div class="row wrap">
      {#each ['neutral', 'warning', 'info', 'success', 'danger', 'purple'] as const as t}<Meta tone={t} size="large" icon="message-circle">{t}</Meta>{/each}
    </div>
    <h2 id="tooltip">Tooltip</h2>
    <p class="note">Hover or focus the button.</p>
    <div class="row"><Tooltip text="Hide panel"><IconButton icon="panel-right" label="Hide panel" variant="ghost" /></Tooltip></div>
    <h2 id="timestamp">Timestamp</h2>
    <p class="note"><strong>Rule: the month is always a 3-letter abbreviation (Nov) or written in full (November), never a number.</strong> 03/04/2026 is March 4 in the US and 3 April in most other countries; Mar 4, 2026 means the same thing to everyone.</p>
    <div class="row wrap">
      <Timestamp date={ago(0)} /><Timestamp date={ago(59)} /><Timestamp date={ago(60 * 23)} /><Timestamp date={ago(60 * 24 * 6)} /><Timestamp date="2026-11-23T14:50:00" />
    </div>
    <p class="note">The Timestamp component picks the format for you: relative under 7 days, the date after that, and the full date and time on hover. It updates every minute.</p>
    <div class="card date-formats">
      <div class="df-head">Use</div><div class="df-head">Format</div><div class="df-head">When</div>
      {#each dateFormats as f}
        <div>{f.use}</div><div><code>{f.example}</code></div><div class="df-when">{f.when}</div>
      {/each}
    </div>
    <div class="guides">
      {#each dateGuides as g}<div class="card"><h3>{g.title}</h3><ul>{#each g.points as pt}<li>{pt}</li>{/each}</ul></div>{/each}
    </div>
  </section>

  <section id="forms">
    <h1>Forms</h1>
    <h2 id="input-select">Input &amp; select</h2>
    <div class="grid3">
      <Input label="Label" placeholder="Placeholder" />
      <Input label="Label" placeholder="Placeholder" error="This field is required." />
      <Input label="Label" placeholder="Placeholder" disabled />
      <Select label="Label" options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} />
      <Select label="Label" value="a" options={[{ value: 'a', label: 'Option A' }]} />
      <Select label="Label" disabled options={[]} />
    </div>
    <h2 id="collection-search">Collection search</h2>
    <CollectionSearch placeholder="Search runs…">
      {#snippet filters()}
        <InlineFilter label="Status" value="any" options={[{ value: 'any', label: 'Any status' }, { value: 'running', label: 'Running' }]} />
      {/snippet}
    </CollectionSearch>
    <h2 id="filter-chips">Filter chips</h2>
    <FilterChipSet bind:value={chip} options={[{ value: 'all', label: 'All' }, { value: 'needs', label: 'Needs you' }, { value: 'running', label: 'Running' }, { value: 'done', label: 'Done' }]} />
    <div style="height:12px"></div>
    <FilterChipSet size="40" bind:value={chip} options={[{ value: 'all', label: 'All', count: 17 }, { value: 'needs', label: 'Needs you', count: 3 }, { value: 'running', label: 'Running', count: 9 }, { value: 'done', label: 'Done', count: 5 }]} />
    <h2 id="label-value">Label value</h2>
    <dl class="plain-dl" style="max-width:400px">
      <LabelValue label="Process">Requirements to Pull Request</LabelValue>
      <LabelValue label="Label" type="single">Value</LabelValue>
      <LabelValue label="Label" type="vertical">Value</LabelValue>
    </dl>
    <h2 id="role-assignment-row">Role assignment row</h2>
    <div style="max-width:680px">
      <RoleAssignmentRow role="Software Engineer" bind:value={actor}
        responsibilities={[{ label: 'Label', value: 'Value' }, { label: 'Label', value: 'Value' }]}
        actors={[{ value: 'jamie', label: 'Jamie Robertson' }, { value: 'yufeng', label: 'Yufeng Lin' }]} />
    </div>
    <h2 id="choices">Checkbox, radio &amp; switch</h2>
    <div class="row top">
      <div class="stack">
        <Checkbox label="Accept terms and conditions" bind:checked={agree} />
        <Checkbox label="Notify the reviewer" bind:checked={notify} />
        <Checkbox label="Some steps selected" indeterminate />
        <Checkbox label="Disabled" disabled />
      </div>
      <fieldset class="stack plain">
        <legend class="note">Urgency</legend>
        <Radio name="urgency" label="Normal" value="normal" bind:group={urgency} />
        <Radio name="urgency" label="High" value="high" bind:group={urgency} />
        <Radio name="urgency" label="Disabled" value="off" disabled bind:group={urgency} />
      </fieldset>
      <div class="stack">
        <span class="inline"><Switch label="Follow up automatically" bind:checked={followUp} /> Follow up automatically</span>
        <span class="inline"><Switch label="Email me" /> Email me</span>
        <span class="inline"><Switch label="Disabled" disabled /> Disabled</span>
      </div>
    </div>
  </section>

  <section id="nav">
    <h1>Navigation</h1>
    <h2 id="sidebar">Sidebar</h2>
    <p class="note">One sidebar. Use the panel button to collapse it; when collapsed, hover the logo to get the button back and expand it. Hover or tab to a task under Task Inbox to open its Nav popover.</p>
    <div class="row top">
      <div class="sidebar-frame">
        <Sidebar userName="Jamie Robertson" bind:collapsed={sidebarCollapsed} onsearch={() => (searchOpen = true)}>
          {#snippet views()}
            <NavItem icon="house" label="Home" />
            <NavItem icon="gallery-vertical-end" label="Process Catalog" />
            <NavItem icon="play" label="Runs" />
          {/snippet}
          <NavItem icon="inbox" label="Task Inbox" active />
          {#each navTasks as t (t.label)}
            <NavItem type="child" label={t.label}>
              {#snippet trailing()}<StatusDot status={t.dot} />{/snippet}
              {#snippet popover()}
                <NavPopover title={t.title} meta={t.meta} status={t.dot} context={t.context}>
                  {#snippet action()}{#if t.claim}<Button variant="secondary" size="small">Claim</Button>{/if}{/snippet}
                </NavPopover>
              {/snippet}
            </NavItem>
          {/each}
          <NavItem type="more" label="See all" />
        </Sidebar>
      </div>
    </div>
    <h2 id="back-header">Back header</h2>
    <BackHeader back={{ label: 'Runs', href: '#collections' }} title="UX session 1" link={{ label: 'Org CRUD REST APIs', href: '#run-list' }} />
    <h2 id="tabs">Tabs</h2>
    <p class="note">Left and right arrow keys move between tabs.</p>
    <TabList label="Runs" bind:value={viewTab} tabs={[{ value: 'my', label: 'My runs' }, { value: 'active', label: 'Active' }, { value: 'history', label: 'History' }]} />
    <h2 id="folder-list">Folder list</h2>
    <FolderList bind:selected={folder}
      views={[{ id: 'pinned', label: 'Pinned', count: 2 }]}
      folders={[{ id: 'eng', label: 'Engineering', count: 2, children: [{ id: 'research', label: 'Research', count: 2 }] }, { id: 'ops', label: 'Operations', count: 2 }, { id: 'itm', label: 'Idea to Market', count: 2 }]} />
    <h2 id="dropdown-menu">Dropdown menu</h2>
    <div class="row top">
      <DropdownMenu label="Run actions" items={[
        { label: 'Open task', shortcut: ['⌘', 'O'] }, { label: 'Copy run link', shortcut: ['⌘', 'L'] }, { label: 'Diagnose' }, 'separator', { label: 'Cancel run', disabled: true }
      ]} />
    </div>
  </section>

  <section id="collections">
    <h1>Collections</h1>
    <h2 id="summary-tiles">Summary tiles</h2>
    <p class="note">The suggested counts above a run list: {suggestedTiles.join(', ')}. Click a tile to filter by it; the selected one gets the strong border. Click it again to clear.</p>
    <SummaryRow label="Run summary">
      {#each [11, 4, 2] as n, i}
        <SummaryTile value={n} label={suggestedTiles[i]} selected={summaryPick === i} onclick={() => (summaryPick = summaryPick === i ? -1 : i)} />
      {/each}
    </SummaryRow>
    <h2 id="collection-toolbar">Collection toolbar</h2>
    <CollectionToolbar>
      {#snippet chips()}<FilterChipSet size="40" bind:value={chip} options={[{ value: 'all', label: 'All', count: 17 }, { value: 'needs', label: 'Needs you', count: 3 }, { value: 'running', label: 'Running', count: 9 }]} />{/snippet}
      {#snippet search()}<Input label="Search runs" hideLabel placeholder="Search by run or process name…" />{/snippet}
    </CollectionToolbar>
    <div style="height:16px"></div>
    <CollectionToolbar>
      {#snippet chips()}<FilterChipSet size="40" bind:value={taskChip} options={[{ value: 'my', label: 'My tasks', count: 17 }, { value: 'unclaimed', label: 'Unclaimed tasks', count: 56 }, { value: 'closed', label: 'Closed tasks', count: 73 }, { value: 'all', label: 'All tasks' }]} />{/snippet}
      {#snippet search()}<Input label="Search tasks" hideLabel placeholder="Search tasks…" />{/snippet}
      {#snippet filter()}<Select label="Type" inline value="all" options={[{ value: 'all', label: 'All types' }, { value: 'human', label: 'Human' }]} />{/snippet}
    </CollectionToolbar>
    <h2 id="run-list">Run list (Header + Run row)</h2>
    <div role="table" aria-label="Runs">
      <TableHeader titles={['Run', 'Status', 'Where it is', 'Waiting', 'Started']} />
      <RunRow name="Org CRUD REST APIs" assignment="Assigned to me" process="Requirements to Pull Request" status="Stopped, needs a person" stepType="System" stepIcon="plug" stepName="Create feature branch" waited="4 days ago" waitingOn="by you" openTasks="1 open task" href="#collections" />
      <RunRow name="PR Findings Loop" assignment="Assigned to me" process="PR Findings Loop Bitbucket" status="Waiting on a person" stepType="Human" stepIcon="user" stepName="Resolve PR Findings Issue" waited="3 min ago" waitingOn="by you" openTasks="1 open task" href="#collections" />
    </div>
    <h2 id="run-step">Run step</h2>
    <p class="note">Click a row to open it in the right panel (grey = selected). The left bar and “Current” tag mark the step the run is on, so it reads apart from selection. Replaces Step row.</p>
    <div style="max-width:664px">
      {#each steps as st, i}
        <RunStep {...st} selected={selectedStep === i} current={st.status === 'Needs you'} onclick={() => (selectedStep = i)} onmore={() => {}} />
      {/each}
    </div>
    <h2 id="process-card">Process card</h2>
    <div class="grid3">
      <ProcessCard eyebrow="Version 1" status="Active" title="Pricing Change Review" description="Model and review a pricing change." onpin={() => {}} />
    </div>
  </section>

  <section id="detail">
    <h1>Detail</h1>
    <h2 id="detail-header">Detail header</h2>
    <DetailHeader title="UX session 1" description="PR Findings Loop Bitbucket · Started by Jeff">
      {#snippet badge()}<RunStatus status="Needs you" />{/snippet}
      {#snippet titleAction()}<IconButton icon="folder" label="Move to folder" variant="ghost" />{/snippet}
      {#snippet actions()}<Button variant="ghost" size="small">Diagnose</Button><Button variant="ghost" size="small">Pause</Button><IconButton icon="ellipsis" label="Run actions" variant="ghost" />{/snippet}
      {#snippet progress()}8 of 13 steps complete{/snippet}
      {#snippet time()}<Meta tone="success">In sync</Meta> Total time: 334h 34m 48s{/snippet}
    </DetailHeader>
    <h2 id="page-notification">Page notification</h2>
    <div class="stack wide">
      <PageNotification type="warning" status="Needs you" message="Stuck on step, Resolve PR Findings Issue">{#snippet action()}<Button variant="ghost" size="small">Open task</Button>{/snippet}</PageNotification>
      <PageNotification type="danger" status="Failed" message="Create Feature Branch failed: the branch is already checked out">{#snippet action()}<Button variant="ghost" size="small">Diagnose</Button>{/snippet}</PageNotification>
      <PageNotification type="info" status="Running" message="Develop Code is running, try 3" />
      <PageNotification status="Queued" message="Waiting for a runner" />
    </div>
    <h2 id="right-panel">Right panel</h2>
    <p class="note">Two panels: Step panel and Task panel. The Task panel's tabs switch between Task, Run, Activity, Code and Artifacts (the last three empty for now). The panel keeps one full height whatever it shows. The body is a slot. Opens, closes and resizes sideways with the layout motion: 1000ms ease-in-and-out, panel and content together.</p>
    <TabList label="Right panel type" bind:value={panelType} tabs={[{ value: 'step', label: 'Step panel' }, { value: 'task', label: 'Task panel' }]} />
    <div class="panel-col">
      {#if panelType === 'step'}
        <RightPanel type="step" title="Resolve PR Findings Issue" onmaximize={() => {}} onhide={() => {}}>
          {#snippet badge()}<Badge tone="success" size="large">Success</Badge>{/snippet}
          <dl class="plain-dl">
            <LabelValue label="Started">Nov 23, 2026, 2:35 PM</LabelValue>
            <LabelValue label="Completed">Nov 23, 2026, 2:35 PM</LabelValue>
            <LabelValue label="Duration">0s</LabelValue>
          </dl>
          <div class="panel-block">
            <span class="panel-section">Step outputs</span>
            <pre class="output">{#each jsonTokens(stepOutput) as t}{#if t.k}<span class="j-{t.k}">{t.v}</span>{:else}{t.v}{/if}{/each}</pre>
          </div>
          <div class="panel-block">
            <span class="panel-section">Knowledge used</span>
            <p class="panel-text">This step didn’t read or search any knowledge.</p>
          </div>
        </RightPanel>
      {:else}
        {#snippet completeTask()}<Button size="small">Complete task</Button>{/snippet}
        <RightPanel type={panelTab === 'run' ? 'run' : 'task'} title="Org CRUD REST APIs" description="Requirements to Pull Request" bind:tab={panelTab}
          tabs={[{ value: 'task', label: 'Task' }, { value: 'run', label: 'Run' }, { value: 'activity', label: 'Activity' }, { value: 'code', label: 'Code' }, { value: 'artifacts', label: 'Artifacts' }]}
          onmaximize={() => {}} onhide={() => {}} actions={panelTab === 'task' ? completeTask : undefined}>
          {#if panelTab === 'task'}
            <AgentCard title="Evaluate Develop Code stopped" confidence="0%" problem="External dependency">
              Checked platform_action tool availability: the “Available actions” list is empty. Tried several action names (list-comments, get-pr, list-actions); all…
            </AgentCard>
            <div class="task-form">
              <div><h3 class="form-title">Complete task</h3><p class="form-sub">Filled in by the agent from your answer. Check it, then complete.</p></div>
              <LabelValue label="Decision" type="vertical">Waiting for your response in chat</LabelValue>
              <Input label="What went wrong" multiline rows={4} value="The Bitbucket integration is not configured for this environment. The automated review loop could not read PR 18’s review comments or record finding decisions because the required platform actions (list-comments, get-pr) aren’t available." />
              <Input label="Instructions for retry" multiline rows={1} value="No verdict: the tool had no available actions." />
              <Input label="Chat summary" multiline rows={1} value="Explained the stall; recommended a retry." />
              <div class="files"><LabelValue label="Files you changed" type="vertical">Upload changed files while working through this problem.</LabelValue><Button variant="secondary" size="small">Upload file</Button></div>
              <Input label="Notes (optional)" multiline rows={1} />
            </div>
          {:else if panelTab === 'run'}
            <div class="run-head"><span>Run Details</span><a href="#run-step">Full map ↗</a></div>
            <div class="run-steps">
              <span class="panel-section pad">Previous run steps</span>
              <RunStep title="Resolve PR Findings Issue" status="Stuck" type="Agent" description="Agent works through the reviewer’s open findings on the PR" duration="1m 18s" />
              <RunStep title="Evaluate Code" status="Stuck" type="Agent" note="escalate" description="Agent checks the finding responses against the new commit" duration="1m 18s" />
              <RunStep title="Evaluator Router" status="Done" type="Router" description="A person helps a step that got stuck or wasn’t confident enough to carry on." duration="1m 18s" />
              <span class="panel-section pad">This run step</span>
              <RunStep title="Resolve PR Findings Issue" status="Needs you" type="Human" role="Software Engineer" description="A person helps a step that got stuck or wasn’t confident enough to carry on." duration="1m 18s" selected current />
              <span class="panel-section pad">Next run steps</span>
              <RunStep title="Resolve PR Findings Issue" status="Queued" type="Router" description="A person helps a step that got stuck or wasn’t confident enough to carry on." />
              <RunStep title="Cleanup Agent Workspace" status="Queued" type="System" description="Removes the run’s working copy of the code." />
            </div>
          {/if}
        </RightPanel>
      {/if}
    </div>
    <h2 id="agent-card">Agent card</h2>
    <div style="max-width:540px">
      <AgentCard title="Evaluate Develop Code stopped" confidence="0%" problem="Missing integration">
        Checked platform_action tool availability: the “Available actions” list is empty, so the PR can’t be read.
      </AgentCard>
    </div>
  </section>

  <section id="chat">
    <h1>Chat</h1>
    <h2 id="ai-message">AI message</h2>
    <div class="chat-demo">
      <AIChat sentAt={ago(12)}>
        The review loop stopped because it can’t read PR #18: the Bitbucket integration isn’t set up for this tenant.
        {#snippet status()}<RunStatus status="Stuck" />{/snippet}
      </AIChat>
    </div>
    <h2 id="human-message">Human message</h2>
    <div class="chat-demo">
      <HumanChat sentAt={ago(4)}>I would like to see more about option 2</HumanChat>
    </div>
    <h2 id="composer">Composer</h2>
    <p class="note">"1 agent question" opens and closes the Question sheet above the input; the sheet's X closes it too. The sheet slides down into the Composer (800ms ease-in-out) and the Composer stays anchored at the bottom, the way it sits in a chat.</p>
    <div class="chat-demo composer-stage">
      <Composer>
        {#snippet sheet()}
          {#if questionOpen}<div id="composer-question" transition:slide={{ duration: reduceMotion ? 0 : 800, easing: cubicInOut }}>
          <QuestionSheet question="How do you want to handle this PR?" bind:value={answer} onclose={() => (questionOpen = false)}
            options={[
              { value: 'approve', label: 'Approve', description: 'You will manually review and merge PR #18 in Bitbucket yourself', recommended: true },
              { value: 'revise', label: 'Revise', description: 'Have platform team add Bitbucket integration, then retry.' },
              { value: 'reject', label: 'Reject', description: 'Close this run entirely. The PR needs to be rethought or the branch isn’t ready.' }
            ]}>
            {#snippet actions()}<Button variant="secondary" size="small">I will answer in chat</Button><Button size="small">Send answers</Button>{/snippet}
          </QuestionSheet>
          </div>{/if}
        {/snippet}
        {#snippet toolbar()}<Badge tone="neutral">Checks 0 of 1</Badge><Badge tone="agent" onclick={() => (questionOpen = !questionOpen)} expanded={questionOpen} controls="composer-question">1 agent question</Badge>{/snippet}
        {#snippet tools()}<IconButton icon="search" label="Search the conversation" variant="ghost" /><IconButton icon="plus" label="Add" variant="ghost" />{/snippet}
        {#snippet status()}<Badge tone="neutral">claude-opus-4.5</Badge>{/snippet}
      </Composer>
    </div>
  </section>

  <section id="views">
    <h1>Page views</h1>
    <p class="note">Whole screens built only from the library. Each opens full screen as a working view; its back button returns here.</p>
    <ul class="view-list">
      <li id="run-collection"><a href="{base}/views/runs"><span class="view-name">Run collection</span><span class="view-desc">Figma: Collection page (802:37714) with the Runs content. Sidebar collapse and task popovers, summary tiles that filter, chips, live search, lazy-load row.</span></a></li>
      <li id="run-detail"><a href="{base}/views/run"><span class="view-name">Run detail</span><span class="view-desc">Figma: Detail page (813:46272) with a run's steps. Click a step to show it in the Step panel; hide the panel and bring it back (1000ms layout motion); Pause and Resume.</span></a></li>
    </ul>
  </section>
  </main>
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
  :global(body) { margin: 0; background: var(--oai-color-bg); }
  .shell { display: grid; grid-template-columns: 240px minmax(0, 1fr); min-height: 100vh; }
  /* Styled like the Sidebar component (733:13295): dark fill, light text, its hover and active fills. */
  .side { position: sticky; top: 0; height: 100vh; overflow-y: auto; display: flex; flex-direction: column; gap: 24px; align-items: flex-start;
    padding: 32px 6px; border-right: 1px solid var(--oai-color-border); background: var(--oai-color-sidebar-bg); color: var(--oai-color-canvas); }
  .side-top { position: sticky; top: -32px; z-index: 2; align-self: stretch; display: flex; flex-direction: column; gap: 24px;
    margin: -32px -6px -12px; padding: 32px 6px 12px; background: var(--oai-color-sidebar-bg); }
  .side-top::after { content: ''; position: absolute; left: 0; right: 0; top: 100%; height: 16px; pointer-events: none;
    background: linear-gradient(var(--oai-color-sidebar-bg), transparent); }
  .brand { display: flex; align-items: center; gap: 10px; padding: 0 12px; color: var(--oai-color-canvas); text-decoration: none; }
  .brand img { display: block; flex: none; }
  .brand > span { display: flex; flex-direction: column; }
  .brand-name { font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-semibold); letter-spacing: 0.08em; }
  .brand-sub { font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); font-weight: var(--oai-font-weight-normal); color: var(--oai-color-muted-hover); }
  .side nav { align-self: stretch; flex: 1; }
  .nav-search { position: relative; align-self: stretch; }
  .nav-search input { box-sizing: border-box; width: 100%; height: 36px; padding: 0 32px 0 12px; border: 1px solid var(--oai-color-border-on-dark); border-radius: var(--oai-radius-input);
    background: var(--oai-color-sidebar-hover); color: var(--oai-color-canvas); font: inherit; font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); }
  .nav-search input::placeholder { color: var(--oai-color-sidebar-muted-fg); }
  .nav-search input:focus-visible { outline: 2px solid var(--oai-color-canvas); outline-offset: 1px; }
  .nav-search input::-webkit-search-cancel-button { display: none; }
  .nav-search kbd { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); padding: 0 6px; border: 1px solid var(--oai-color-border-on-dark); border-radius: 4px;
    font: inherit; font-size: var(--oai-font-size-11px); line-height: 1.5; color: var(--oai-color-sidebar-muted-fg); pointer-events: none; }
  .nav-search input:focus + kbd, .nav-search input:not(:placeholder-shown) + kbd { display: none; }
  .nav-empty { margin: 0; padding: 8px 12px; font-size: var(--oai-font-size-sm); color: var(--oai-color-sidebar-muted-fg); }
  .side ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
  .side a:not(.brand) { display: block; padding: 8px 12px; border-radius: var(--oai-radius-input); color: var(--oai-color-canvas); font-size: var(--oai-font-size-sm); text-decoration: none; }
  .side a:not(.brand):hover { background: var(--oai-color-sidebar-hover); }
  .side a[aria-current='page'] { background: var(--oai-color-sidebar-active); font-weight: var(--oai-font-weight-medium); }
  .side .parts { margin: 2px 0 6px 12px; padding-left: 8px; border-left: 1px solid var(--oai-color-border-on-dark); }
  .side .parts a { color: var(--oai-color-muted-hover); font-size: 13px; padding: 6px 12px; }
  .side .parts a[aria-current='location'] { color: var(--oai-color-canvas); }
  .page { min-width: 0; max-width: 1240px; padding: 40px 40px 120px; }
  .page [id] { scroll-margin-top: 24px; }
  .page > section + section, .page > div[id] + section { margin-top: 96px; padding-top: 48px; border-top: 1px solid var(--oai-color-border); }
  .shell { background: var(--oai-color-bg); }
  .swatch-group { margin: 28px 0 10px; font-size: var(--oai-font-size-lg); font-weight: var(--oai-font-weight-semibold); }
  .theme-toggle { display: flex; align-items: center; gap: 8px; padding: 0 12px; font-size: var(--oai-font-size-sm); color: var(--oai-color-sidebar-muted-fg); }
  .theme-toggle .on { color: var(--oai-color-canvas); font-weight: var(--oai-font-weight-medium); }
  .switch { position: relative; width: 36px; height: 20px; padding: 0; border: 0; border-radius: 999px; cursor: pointer;
    background: var(--oai-color-sidebar-hover); transition: background 0.15s; }
  .switch[aria-checked='true'] { background: var(--oai-color-sidebar-active); }
  .switch:focus-visible { outline: none; box-shadow: var(--oai-shadow-focus); }
  .knob { position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: var(--oai-color-canvas); transition: transform 0.15s; }
  .switch[aria-checked='true'] .knob { transform: translateX(16px); }
  @media (prefers-reduced-motion: reduce) { .switch, .knob { transition: none; } }
  .page > section { padding-top: 0; }
  @media (max-width: 800px) {
    .shell { grid-template-columns: minmax(0, 1fr); }
    .side { position: static; height: auto; border-right: 0; padding: 16px; gap: 12px; }
    .side > nav > ul { flex-direction: row; flex-wrap: wrap; }
    .side .parts { display: none; }
    .side-top { position: static; margin: 0; padding: 0; gap: 12px; }
    .side-top::after { display: none; }
    .page { padding: 24px 16px 80px; }
  }
  h1 { margin: 0; font-family: var(--oai-font-family-heading); font-size: var(--oai-font-size-4xl); line-height: var(--oai-font-line-height-4xl); font-weight: var(--oai-font-weight-normal); }
  .lede { margin: 8px 0 0; max-width: 720px; color: var(--oai-color-fg-alt); }
  section { padding-top: 24px; scroll-margin-top: 16px; }
  h2[id] { scroll-margin-top: 24px; }
  section > h1 + h2, #basics > .lede + section > h2:first-child { margin-top: 16px; }
  h2 { margin: 32px 0 12px; font-family: var(--oai-font-family-heading); font-size: var(--oai-font-size-xl); line-height: var(--oai-font-line-height-xl); font-weight: var(--oai-font-weight-normal); }
  h3 { margin: 6px 0 4px; font-size: var(--oai-font-size-base); }
  .note { margin: -4px 0 16px; color: var(--oai-color-fg-alt); font-size: var(--oai-font-size-sm); }
  code, .mono { font-family: var(--oai-font-family-mono); font-size: 12px; }
  .row { display: flex; align-items: center; gap: 16px; margin-bottom: 12px; }
  .row.top { align-items: flex-start; gap: 32px; }
  .wrap { flex-wrap: wrap; }
  .inline { display: inline-flex; align-items: center; gap: 6px; }
  .stack { display: flex; flex-direction: column; gap: 16px; align-items: flex-start; }
  .stack.wide { align-items: stretch; max-width: 900px; }
  fieldset.plain { border: 0; margin: 0; padding: 0; }
  .status-defs-card { padding: 16px 20px; margin-bottom: 16px; max-width: 640px; }
  /* One fixed, full height for every panel and tab, tall enough for the Task form, so the panel never collapses. */
  .view-list { list-style: none; margin: 16px 0 0; padding: 0; display: flex; flex-direction: column; gap: 8px; max-width: 640px; }
  .view-list a { display: flex; flex-direction: column; gap: 4px; padding: 16px; border-radius: var(--oai-radius-input); border: 1px solid var(--oai-color-input-border); text-decoration: none; color: var(--oai-color-fg); }
  .view-list a:hover { background: var(--oai-color-hover-subtle); }
  .view-list a:focus-visible { outline: none; box-shadow: var(--oai-shadow-focus); }
  .view-name { font-size: var(--oai-font-size-base); line-height: var(--oai-font-line-height-base); font-weight: var(--oai-font-weight-semibold); }
  .view-desc { font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg-alt); }
  .panel-col { margin-top: 16px; height: 1170px; }
  .plain-dl { margin: 0; display: flex; flex-direction: column; gap: 8px; }
  .panel-block { display: flex; flex-direction: column; gap: 8px; }
  .panel-section { display: block; padding: 4px 0; font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); font-weight: var(--oai-font-weight-semibold); text-transform: uppercase; letter-spacing: 0.04em; color: var(--oai-color-fg-muted); }
  .panel-section.pad { padding: 4px 8px; }
  /* Syntax colors from Figma's Step output viewer. */
  .j-key { color: var(--oai-color-code-key); }
  .j-string { color: var(--oai-color-code-string); }
  .j-number { color: var(--oai-color-code-number); }
  .output { margin: 0; padding: 12px 13px; border-radius: 4px; background: color-mix(in srgb, var(--oai-color-sidebar-hover) 10%, transparent); border: 1px solid var(--oai-color-input-border); font-family: var(--oai-font-family-mono); font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); color: var(--oai-color-fg); overflow: auto; }
  .panel-text { margin: 16px 0; font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg); }
  .task-form { display: flex; flex-direction: column; gap: 12px; }
  .form-title { margin: 0; font-family: var(--oai-font-family-heading); font-size: var(--oai-font-size-3xl); line-height: var(--oai-font-line-height-3xl); font-weight: var(--oai-font-weight-normal); color: var(--oai-color-fg); }
  .form-sub { margin: 0; font-size: var(--oai-font-size-13px); line-height: var(--oai-font-line-height-sm); color: var(--oai-color-fg-alt); }
  .files { display: flex; flex-direction: column; gap: 2px; align-items: flex-start; }
  .run-head { display: flex; justify-content: space-between; align-items: center; padding-top: 6px; font-size: var(--oai-font-size-sm); font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg); }
  .run-head a { font-size: var(--oai-font-size-13px); font-weight: var(--oai-font-weight-normal); color: var(--oai-status-info-fg); text-decoration: none; }
  .run-steps { display: flex; flex-direction: column; gap: 24px; }
  .chat-demo { max-width: 760px; display: flex; flex-direction: column; gap: 16px; }
  /* The Composer sits at the bottom of a chat: keep its bottom edge still when the sheet opens or closes. */
  .composer-stage { justify-content: flex-end; min-height: 540px; }
  .grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
  .card { background: var(--oai-color-bg); border: 1px solid var(--oai-color-input-border); border-radius: var(--oai-radius-card); }
  .card { padding: 16px; }
  .card p { margin: 0; color: var(--oai-color-fg-alt); font-size: var(--oai-font-size-sm); }
  .pad { padding: 0 24px; }
  .status-groups { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-bottom: 12px; }
  .status-groups h3 { margin: 0 0 12px; font-size: var(--oai-font-size-base); }
  .status-defs { display: grid; grid-template-columns: max-content 1fr; gap: 10px 16px; align-items: center; margin: 0; }
  .status-defs dd { margin: 0; color: var(--oai-color-fg-alt); font-size: var(--oai-font-size-sm); }
  .keel { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  .swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px; }
  .swatch { display: flex; gap: 12px; align-items: flex-start; }
  .swatch .chip { width: 48px; height: 48px; flex: none; border-radius: 10px; border: 1px solid var(--oai-color-border);
    background-image: linear-gradient(45deg, #0000 0 0); }
  .swatch .meta { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .swatch .desc { font-size: var(--oai-font-size-xs); color: var(--oai-color-fg-alt); }
  .type-set { display: grid; grid-template-columns: minmax(0, 2fr) 110px repeat(3, minmax(0, 1fr)); align-items: stretch; column-gap: 0; }
  .type-set > span { display: flex; flex-direction: column; justify-content: center; padding: 10px 16px 10px 0; border-bottom: 1px solid var(--oai-color-border); min-width: 0; }
  .type-set small { display: block; color: var(--oai-color-fg-alt); font-size: var(--oai-font-size-xs); line-height: var(--oai-font-line-height-xs); }
  .ts-h { font-size: var(--oai-font-size-xs); color: var(--oai-color-fg-alt); text-transform: capitalize; }
  .ts-none { color: var(--oai-color-fg-alt); }
  .type-set.one { grid-template-columns: minmax(0, 2fr) 110px minmax(0, 3fr); }
  .type-set .sample { white-space: nowrap; overflow: hidden; text-overflow: clip; }
  .sample { white-space: nowrap; overflow: hidden; }
  .space-scale { display: grid; grid-template-columns: max-content 48px 1fr; gap: 10px 16px; align-items: center; }
  .space-bar { display: block; height: 16px; background: var(--oai-color-agent-accent); border-radius: 2px; }
  .space-defaults { display: grid; grid-template-columns: 112px 1fr; gap: 12px 16px; align-items: center; }
  .space-demo { display: flex; }
  .space-box { display: inline-flex; background: var(--oai-color-agent-bg); border: 1px dashed var(--oai-color-agent-accent); border-radius: 4px; }
  .space-box > span { width: 24px; height: 16px; background: var(--oai-color-bg); border: 1px solid var(--oai-color-input-border); border-radius: 2px; }
  .space-defaults .meta { display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: baseline; }
  .space-defaults .desc { flex-basis: 100%; color: var(--oai-color-fg-alt); font-size: var(--oai-font-size-sm); }
  .usage { display: grid; grid-template-columns: minmax(0, 240px) minmax(0, 1fr); gap: 20px 24px; align-items: center; margin-bottom: 24px; }
  .usage-text h3 { margin: 0 0 2px; }
  .usage-text p { margin: 0; color: var(--oai-color-fg-alt); font-size: var(--oai-font-size-sm); }
  .guides { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-bottom: 12px; }
  .guides h3 { margin: 0 0 8px; }
  .guides ul { margin: 0; padding-left: 18px; color: var(--oai-color-fg-alt); font-size: var(--oai-font-size-sm); }
  .guides li + li { margin-top: 6px; }
  @media (max-width: 800px) { .usage { grid-template-columns: minmax(0, 1fr); } }
  .date-formats { display: grid; grid-template-columns: max-content max-content minmax(0, 1fr); gap: 10px 24px; align-items: baseline; margin: 8px 0 16px; font-size: var(--oai-font-size-sm); }
  .df-head { font-weight: var(--oai-font-weight-semibold); padding-bottom: 4px; border-bottom: 1px solid var(--oai-color-border); }
  .df-when { color: var(--oai-color-fg-alt); }
  @media (max-width: 800px) { .date-formats { grid-template-columns: minmax(0, 1fr); } .df-head { display: none; } }
  .radius, .shadow { width: 140px; height: 80px; display: flex; align-items: flex-end; padding: 10px; background: var(--oai-color-bg); border: 1px solid var(--oai-color-input-border); }
  .shadow { border-radius: var(--oai-radius-small); border-color: transparent; }
  .icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px; color: var(--oai-color-fg-alt); }
  .icon { display: flex; align-items: center; gap: 10px; padding: 8px; }
  .sidebar-frame { height: 736px; }
</style>
