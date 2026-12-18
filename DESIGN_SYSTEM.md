# Operandai design system: guide for people and for Claude

This one file describes the Operandai design system: what it's for, the rules it follows, every token and every component. Give it to Claude (or a teammate) before asking for any Operandai screen, component or code, and the work will use the real system instead of guesses.

- **Figma (source of truth):** CRAFT file, *Design System* page. Every component below names its Figma node.
- **Code:** `tedunruh/operandai-design-system`, Svelte 5 + SvelteKit. Tokens are generated from `/tokens`.
- **Living style guide:** https://tedunruh.github.io/operandai-design-system/ (rebuilt on every push to `main`).

Parts of this file are generated from the code (marked *generated*), so it stays in sync. Run `npm run tokens` after changing tokens, components or `keel.json`. Edit the hand-written parts directly.

## Using this file with Claude

- **Claude Projects:** add `DESIGN_SYSTEM.md` to the project's knowledge, by uploading it or through the GitHub integration (pick just this file from the repo).
- **Claude Code:** `CLAUDE.md` at the repo root points here, so it's read when working in the repo.
- **Claude Design / artifacts:** attach this file, or import the design system from the GitHub repo, so designs use the real tokens and components.

## Rules for anyone building with the system

1. **Figma is the source of truth. Match it, invent nothing.** Use the components and tokens that exist. If something is missing, say so and flag it as an open item; don't make up a component, color, size or label.
2. **Tokens only.** Components use `var(--oai-*)` values, never raw hex or new sizes. Everything is namespaced `oai` (`--oai-color-bg`, `.oai-button`, `bg-oai-bg` in Tailwind).
3. **Show components the way they work in code.** One live, interactive instance beats several static copies of its states (one Sidebar you can collapse, not an expanded and a collapsed one side by side). True variants (Button primary vs. secondary) can sit side by side.
4. **No borders or cards that the component doesn't have.** Don't wrap a component in a box to present it. The page background is `color/bg`.
5. **Status names come from the status sets** below. Pick the status and the color comes with it (K3). Never show status by color alone (K4).
6. **Layouts are fluid.** Pages fill the window width; nothing has a fixed page width. Columns use `fr` tracks, and long text ends in "…".

## Principles (the Keel)

<!-- generated:principles -->
<!-- Written by scripts/build-guide.mjs. Edit the source, not this block. -->

**Throughline:** Improve each module's key flows while refining one shared design system, so HIOps, Process Designer and Analytics feel like one product.

- **K1 One system across modules.** The three modules were built separately and drifted apart. Every module draws from the same tokens and components, so a person moving between them sees one product.
- **K2 Surfaces say who acts.** Background surfaces hold information and context. White card surfaces are where a person takes action. Aqua/green highlights are what the agent surfaces as important to you.
- **K3 Status color has one meaning.** Blue means being worked on (Running, Claimed). Orange means a person is needed (Waiting, Unclaimed). Red means stopped by a problem. Green means finished or available. Grey means no longer relevant. Pick the status and the color comes with it.
- **K4 Never color alone.** Status is shown by shape and words as well as color (WCAG 1.4.1). A status dot always has an accessible name and popover text.
- **K5 Lead the person to the next step.** Usability is the core driver. The interface offers the next best action instead of making people go find it.
- **K6 Neutral foundation, brand later.** The foundation is neutral and pulled from the live HIOps stylesheet (Tailwind defaults). Brand direction from the pitch deck is not locked in yet, so no brand color or logo is baked into the system.

<!-- /generated:principles -->

## Foundations in practice

### Surfaces and color
- **Page background:** `color/bg` (off-white `#f6f5f3`, dark `#1d1d1d`). **Cards and panels** where a person acts: `color/canvas`.
- **Sidebar:** always dark, in both themes. It pins itself to light-mode values with `data-theme="light"`, which already *are* its dark look. Any subtree can do the same.
- **Dark mode:** set `data-theme="dark"` (or class `.dark`) on `<html>`.
- **Agent highlights** (things the agent surfaces for you): `color/agent-bg`, `agent-fg`, `agent-accent` (K2).
- **Borders, lightest to darkest on the page:** `color/border` (near-black 10%), `input-border` (near-black 17%), `input-border-hover` (40%), `border-strong` (#222). Menus, dropdowns, cards and ghost buttons use `input-border`.
- **Grays are cool.** New grays come from the cool (zinc) family to fit the project's color motif. Text runs `fg`, `fg-alt`, `fg-subtle`, `fg-muted`, with `fg-inverse` on dark fills.
- **Code and JSON:** mono font; keys `color/code-key`, strings `code-string`, numbers `code-number`; punctuation `color/fg`.

### Type
- **Two prefixes, by size.** 20px and up every style is a heading; 18px and below is text.
  - **`heading/` (Lucida Grande, `--oai-font-family-heading`), regular weight only:** `heading/xl` 20px (Agent card headline, this guide's section headings), `heading/2xl` 24px (Composer question, panel task title, Summary section titles), `heading/3xl` 30px (Detail header, Agent card values, "Start a run"), `heading/4xl` 36px, `heading/5xl` 48px (Collection page titles, Summary tile numbers).
  - **`text-` (system sans, SF Pro on Mac):** everything 18px and below.
- **Weights for `text-`:** **normal** for body text; **medium** for controls such as buttons, menu items, tabs and form labels; **semibold** for section labels, headings and names. No bold: symbols such as the • between meta items, step status marks and avatar initials use semibold. Headings and code are regular only.
- **The text styles (24 in Figma):** 11px medium and semibold; 12px (`xs`), 13px, 14px (`sm`), 16px (`base`) and 18px (`lg`) normal, medium and semibold; headings at 20, 24, 30, 36 and 48px; code at 12 and 13px. Nothing smaller than 11px. 11px and 13px are under review.
- Sizes and line heights are the Tailwind defaults (see the token tables), plus 11px and 13px.

### Interaction
- **Hover:** one fill everywhere on light surfaces, `color/hover-subtle` (Folder items, Tabs, Menu items, ghost buttons, search results, Run rows). Filled buttons darken instead; the Sidebar has its own `sidebar-hover`; the Summary tile uses `muted-hover`.
- **Selected:** `color/selected` (active Folder item, chosen option in a Select). A selected Summary tile gets the strong border; tiles are single-select and clicking the selected one again clears it.
- **Focus:** `shadow-focus` ring on every focusable control.
- **Menus and selects:** Selects open the Dropdown menu (never the system menu), 4px below the field and the same width. Arrow keys move, Enter picks, Esc/Tab/click outside closes.
- **Popovers:** the Nav popover opens on hover after ~300ms or on focus, 4px off the sidebar's edge and centered on the row; closes on leave, blur or Esc.
- **Dialogs:** close with an X button *and* Esc.
- **Buttons that open something** (e.g. the "1 agent question" Badge) show a ring in their own color while it's open, and toggle it closed.

### Motion
- **Sideways layout changes** (a panel opening, closing or resizing; the Sidebar collapsing): **1000ms, ease-in-and-out**, with the panel and the content moving together at the same pace.
- **The Sidebar's wordmark and collapse button** fade in (150ms) only after the expand has finished, so nothing slides over the logo.
- **The Panel toggle** fades in once the panel has left.
- **Vertical sheets** (the Question sheet in the Composer): **800ms, ease-in-and-out**; the Composer stays anchored at the bottom.
- **Reduced motion:** no animation.

### Layout
- **Sidebar:** 252px, collapsing to 73px.
- **Collection page main column:** 36px top/bottom, 64px left/right padding, 24px gap.
- **Detail page main column:** 36px / 48px; Right panel 638px.
- **Spacing:** the `space/*` scale and its named aliases (`inset-*`, `gap-*`, `page`) match Figma value for value.

## Status sets

- **Run status** (`RunStatus`, used in run steps, notifications and popovers): Done, Running, Needs you, Stuck, Failed, Retried, Queued, Skipped. Each has an icon and a tone; the icon and word always show together.
- **Run and task status** (`StatusBadge`, used in run lists): Running, Waiting on a person, Stopped needs a person, Paused, Cancelling, Completed, Failed, Cancelled, Terminated, Abandoned, plus task statuses Claimed, Unclaimed, Failed step, Active. These replace the older mock labels "Action required" and "Needs human".

## Page views

Whole screens built only from the library. They are the reference for how the pieces fit together.

- **Run collection:** `/views/runs`. Collection page with the Runs list: summary tiles that filter, chips, live search, lazy-load row.
- **Run detail:** `/views/run`. Detail page with a run's steps: select a step to show it in the Step panel; the panel slides out and back.

## Tokens (generated)

<!-- generated:tokens -->
<!-- Written by scripts/build-guide.mjs. Edit the source, not this block. -->

### Color

| Variable | Light | Dark | Use |
|---|---|---|---|
| `--oai-color-bg` | `#f6f5f3` | `#1d1d1d` | Page background behind cards: information and context. |
| `--oai-color-canvas` | `#fafafa` | `#151515` | Card and panel surface (right panel, composer, sheets): where a person takes action. |
| `--oai-color-fg` | `#18181b` | `#e5e7eb` | Primary text and icons. Also the fill of the dark Primary button, table headers and selected chips. |
| `--oai-color-fg-alt` | `#525252` | `#a3aab8` | Secondary text: descriptions, meta, timestamps. |
| `--oai-color-fg-subtle` | `#18181b99` | `#e5e7eb99` | Tertiary text, quieter than fg-alt; card eyebrows (e.g. VERSION 1). |
| `--oai-color-muted` | `#f4f4f5` | `#3e3d3b` | Quiet fill: Secondary button, neutral badge, hover on outline controls, numbered option circle in the Composer. |
| `--oai-color-muted-hover` | `#e4e4e7` | `#30302f` | Hover fill for muted and ghost controls; Summary tile hover; track behind progress and time bars and the Switch. |
| `--oai-color-fg-muted` | `#18181b73` | `#e5e7eb80` | Low-emphasis text: step descriptions, durations, helper text, input placeholders. |
| `--oai-color-border` | `#18181b1a` | `#ffffff14` | Default hairline border and row dividers; Composer question sheet and option borders. |
| `--oai-color-border-strong` | `#222222` | `#e5e7eb80` | Strong border: focus ring on tiles, default Secondary button. |
| `--oai-color-border-on-dark` | `#f5f5f51a` | `#171e2b1a` | Hairline on dark surfaces and border on dark-filled controls (Dark icon button). |
| `--oai-color-input-border` | `#18181b2b` | `#ffffff24` | Input and select border; cards, popovers, table rows, outline badge, secondary and ghost buttons. |
| `--oai-color-input-border-hover` | `#18181b66` | `#ffffff47` | Input border on hover and focus. |
| `--oai-color-fg-inverse` | `#ffffff` | `#18181b` | Text and icons on dark or primary fills (Primary and Destructive buttons, dark badge, tooltip). |
| `--oai-color-destructive` | `#f43f5e` | `#f43f5e` | Destructive action fill and input error border. |
| `--oai-color-destructive-hover` | `#e11d48` | `#fb7185` | Destructive action hover. |
| `--oai-color-agent-bg` | `#e1f1f0` | `#0f2b29` | Agent surface: agent badge fill. Aqua = what the agent surfaces. |
| `--oai-color-agent-fg` | `#147a73` | `#5eead4` | Agent text on agent-bg. |
| `--oai-color-agent-accent` | `#169b92` | `#169b92` | Agent aqua accent: agent badge border (at 20%), initials avatar. |
| `--oai-color-sidebar-bg` | `#121316` | `#121316` | Sidebar fill. Dark in both modes. |
| `--oai-color-sidebar-hover` | `#c5c5c51a` | `#c5c5c51a` | Nav item hover on the sidebar. |
| `--oai-color-sidebar-active` | `#c5c5c533` | `#c5c5c533` | Nav item active on the sidebar. |
| `--oai-color-sidebar-search-bg` | `#ffffff0f` | `#ffffff0f` | Global search field on the sidebar. |
| `--oai-color-sidebar-search-border` | `#ffffff1f` | `#ffffff1f` | Global search border and shortcut key outline. |
| `--oai-color-sidebar-muted-fg` | `#a1a1a6` | `#a1a1a6` | Placeholder and shortcut text on the sidebar. |
| `--oai-color-selected` | `#cbcbcb4d` | `#ffffff1a` | Selected filter chip, active folder row, summary tile fill. |
| `--oai-color-hover-subtle` | `#cbcbcb1a` | `#ffffff0d` | Folder row and chip hover. |
| `--oai-color-code-key` | `#a63b0b` | `#f0a27a` | JSON keys in code and Step outputs. Hard-coded in Figma (Step output viewer), not a variable there yet. *(dark value provisional)* |
| `--oai-color-code-string` | `#09664b` | `#6fd3ab` | String values in code and Step outputs. Hard-coded in Figma, not a variable there yet. *(dark value provisional)* |
| `--oai-color-code-number` | `#651fff` | `#b39dff` | Numbers in code and Step outputs. Hard-coded in Figma, not a variable there yet. *(dark value provisional)* |
| `--oai-status-info-bg` | `#e0f2fe` | `#0c2a3f` | Being worked on: Running, Claimed, active step. |
| `--oai-status-info-bg-subtle` | `#e0f2fe99` | `#0c2a3f` | Lighter info fill (60%), as on large Badges in Figma: Running and active. |
| `--oai-status-info-fg` | `#0369a1` | `#38bdf8` |  |
| `--oai-status-warning-bg` | `#ffedd5` | `#3a2410` | A person is needed: Waiting on a person, Unclaimed. |
| `--oai-status-warning-bg-subtle` | `#ffedd599` | `#3a2410` | Lighter warning fill (60%), as on large Badges in Figma: Waiting on a person. |
| `--oai-status-warning-fg` | `#af6300` | `#fb923c` | A person is needed. Amber (was #c2410c orange), matched to the Waiting on a person status dot. |
| `--oai-status-danger-bg` | `#ffe4e6` | `#3b111c` | Stopped by a problem: Failed, Stopped, needs a person, Abandoned. |
| `--oai-status-danger-bg-subtle` | `#ffe4e699` | `#3b111c` | Lighter danger fill (60%), as on large Badges in Figma: Failed and stopped. |
| `--oai-status-danger-fg` | `#be123c` | `#fb7185` |  |
| `--oai-status-success-bg` | `#dcfce7` | `#0f2e1f` | Finished or available: Completed, Active, Done. |
| `--oai-status-success-bg-subtle` | `#dcfce799` | `#0f2e1f` | Lighter success fill (60%), as on large Badges in Figma: Done and Completed. |
| `--oai-status-success-fg` | `#15803d` | `#4ade80` |  |
| `--oai-status-purple-bg` | `#faf5ff` | `#3b0764` | Meta tone for who started a run. Not a status. |
| `--oai-status-purple-fg` | `#7e22ce` | `#d8b4fe` |  |

### Spacing

| Variable | Value | Use |
|---|---|---|
| `--oai-space-2` | `2px` | Tailwind 0.5. Hairline gaps: title above description, items in a nav section. |
| `--oai-space-4` | `4px` | Tailwind 1. Tight stacks: text in a card body, sidebar views, option list. |
| `--oai-space-6` | `6px` | Tailwind 1.5. Label above a field, small chip vertical padding, compact rows. |
| `--oai-space-8` | `8px` | Tailwind 2. Icon beside a label, chips in a set, toolbar items. |
| `--oai-space-10` | `10px` | Tailwind 2.5. Icon inside an input, step row vertical padding. |
| `--oai-space-12` | `12px` | Tailwind 3. Popover and nav item padding, step row gap. |
| `--oai-space-16` | `16px` | Tailwind 4. Control horizontal padding, gap between a label and its value. |
| `--oai-space-20` | `20px` | Tailwind 5. Default button horizontal padding, summary tile padding. |
| `--oai-space-24` | `24px` | Tailwind 6. Card padding, row horizontal padding, gap between groups. |
| `--oai-space-32` | `32px` | Tailwind 8. Sidebar and app bar vertical padding, wide gaps. |
| `--oai-space-36` | `36px` | Tailwind 9. Gap between table columns. |
| `--oai-space-48` | `48px` | Tailwind 12. Gap between page sections. |
| `--oai-space-inset-control` | `16px` | Default: horizontal padding inside inputs, selects, small buttons and filter chips. |
| `--oai-space-inset-button` | `20px` | Default: horizontal padding inside a default-size button. |
| `--oai-space-inset-popover` | `12px` | Default: padding inside popovers, nav items and option rows. |
| `--oai-space-inset-card` | `24px` | Default: padding inside cards; horizontal padding of table and run rows. |
| `--oai-space-gap-stack` | `4px` | Default: gap between stacked lines of text (title, description, meta). |
| `--oai-space-gap-inline` | `8px` | Default: gap between an icon and its label, or items in a row of chips or buttons. |
| `--oai-space-gap-group` | `16px` | Default: gap between related controls, or a label and its value. |
| `--oai-space-gap-section` | `24px` | Default: gap between groups inside a view (summary tiles, sidebar sections). |
| `--oai-space-gap-columns` | `36px` | Default: gap between table columns (Table header, Run row). |
| `--oai-space-page` | `32px` | Default: outer padding of a view (sidebar top and bottom, Detail app bar). |

### Radius

| Variable | Value | Use |
|---|---|---|
| `--oai-radius-input` | `9px` | Buttons, icon buttons, inputs, selects, nav items, global search. |
| `--oai-radius-small` | `10px` | Small containers such as option rows and search results. |
| `--oai-radius-card` | `16px` | Cards, popovers and dialogs. |
| `--oai-radius-full` | `999px` | Pills: default badges, filter chips, avatars. Used in components; not yet a Figma variable. |

### Type: families and weights

| Variable | Value | Use |
|---|---|---|
| `--oai-font-family-sans` | `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` | Tailwind font-sans. Renders as SF Pro on Mac, Segoe UI on Windows. |
| `--oai-font-family-heading` | `"Lucida Grande", "Lucida Sans Unicode", "Lucida Sans", ui-sans-serif, system-ui, sans-serif` | Headings: every style from 20px up (20, 24, 30, 36 and 48px), regular weight only, never bold. Lucida Grande is on every Mac; other systems fall back to Lucida Sans, then the system sans. |
| `--oai-font-family-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` | Tailwind font-mono. Figma uses IBM Plex Mono as a stand-in because SF Mono isn't available there. |
| `--oai-font-weight-normal` | `400` | .font-normal |
| `--oai-font-weight-medium` | `500` | .font-medium |
| `--oai-font-weight-semibold` | `600` | .font-semibold |

### Type: sizes and line heights

| Variable | Value | Use |
|---|---|---|
| `--oai-font-size-xs` | `12px` | .text-xs: 0.75rem |
| `--oai-font-size-sm` | `14px` | .text-sm: 0.875rem |
| `--oai-font-size-base` | `16px` | .text-base: 1rem |
| `--oai-font-size-lg` | `18px` | .text-lg: 1.125rem |
| `--oai-font-size-xl` | `20px` | .text-xl: 1.25rem |
| `--oai-font-size-2xl` | `24px` | .text-2xl: 1.5rem |
| `--oai-font-size-3xl` | `30px` | .text-3xl: 1.875rem |
| `--oai-font-size-4xl` | `36px` | .text-4xl: 2.25rem |
| `--oai-font-size-5xl` | `48px` | .text-5xl: 3rem |
| `--oai-font-size-11px` | `11px` | One-off .text-[11px]; inherits line-height 1.5. |
| `--oai-font-size-13px` | `13px` | One-off .text-[13px]; inherits line-height 1.5. Used for nav children and dense rows. |
| `--oai-font-line-height-xs` | `16px` | .text-xs line-height: 1rem |
| `--oai-font-line-height-sm` | `20px` | .text-sm line-height: 1.25rem |
| `--oai-font-line-height-base` | `24px` | .text-base line-height: 1.5rem |
| `--oai-font-line-height-lg` | `28px` | .text-lg line-height: 1.75rem |
| `--oai-font-line-height-xl` | `28px` | .text-xl line-height: 1.75rem |
| `--oai-font-line-height-2xl` | `32px` | .text-2xl line-height: 2rem |
| `--oai-font-line-height-3xl` | `36px` | .text-3xl line-height: 2.25rem |
| `--oai-font-line-height-4xl` | `40px` | .text-4xl line-height: 2.5rem |
| `--oai-font-line-height-5xl` | `48px` | .text-5xl line-height: 3rem |
| `--oai-font-line-height-inherit` | `1.5` | html default; used by the one-off pixel sizes. |

### Shadows

| Variable | Value | Use |
|---|---|---|
| `--oai-shadow-control` | `0 1px 0 0 #0000000a` | Primary button and avatar lift. |
| `--oai-shadow-field` | `0 1px 0 1px #00000008` | Inputs, selects, outline icon buttons. |
| `--oai-shadow-ghost` | `inset 0 0 0 0 #0000000a` | Ghost button and ghost icon button (effectively flat). |
| `--oai-shadow-card` | `0 1px 3px 0 #0000000f` | Process card. |
| `--oai-shadow-popover` | `0 4px 16px 0 #00000014` | Nav popover. |
| `--oai-shadow-sheet` | `4px 4px 24px 0 #0000000f, 0 1px 2px 0 #0000000a` | Composer question sheet. |
| `--oai-shadow-dialog` | `0 24px 60px 0 #1717173d` | Global search dialog. |
| `--oai-shadow-focus` | `0 0 0 3px #0000001a` | Focus ring on inputs and selects. |

<!-- /generated:tokens -->

## Components (generated)

Import from the package: `import { Button, RunRow } from '@operandai/design-system'`. Load `tokens.css` then `base.css` once (and `theme.css` with Tailwind v4).

<!-- generated:components -->
<!-- Written by scripts/build-guide.mjs. Edit the source, not this block. -->

### Basics and actions

#### Button

Figma: Button (103:974). From the Bits UI kit.
Variant: primary | secondary | destructive | ghost. Size: default (48px) | small (36px).
States: hover (CSS), loading (spinner + aria-busy), disabled (50% opacity; our addition, the kit has none).

```ts
HTMLButtonAttributes & {
    variant?: 'primary' | 'secondary' | 'destructive' | 'ghost';
    size?: 'default' | 'small';
    loading?: boolean;
    full?: boolean;
    children?: Snippet;
  }
```

#### IconButton

Figma: Icon button (103:1035). 40×40.
Style: outline | dark | ghost. Shape: square | circle. Disabled = 50% opacity.
`label` is required: it is the accessible name, since there is no visible text.

```ts
HTMLButtonAttributes & {
    icon: IconName;
    label: string;
    variant?: 'outline' | 'dark' | 'ghost';
    shape?: 'square' | 'circle';
  }
```

#### Icon

Icon. Paths come from the Icons frame on the CRAFT Design System page.
Inherits color from text (currentColor). Decorative by default; pass `label` to give it an accessible name.

```ts
{ name: IconName; size?: number; label?: string; class?: string }
```

#### Spinner

Loading spinner used inside Button (State=Loading).

#### Avatar

Figma: Avatar (106:879).
Type: initials | image | icon. Size: 48 | 36 | 32 | 24 (Figma has 24, 36 and 48; 32 is kept for existing uses).
Initials below 48px use the agent aqua (color/agent-accent).

```ts
{ name: string; src?: string; type?: 'initials' | 'image' | 'icon'; size?: 48 | 36 | 32 | 24 }
```

#### Tooltip

Figma: Tooltip (106:880). Dark bubble (color/fg) with fg-inverse text, 10px/16px padding, 8px radius, arrow below.
Wraps its trigger and shows above it on hover and keyboard focus. Escape hides it.
The text is also set as the trigger's accessible description.

```ts
{ text: string; children: Snippet }
```

#### Timestamp

Figma: Timestamp (645:11808).
Under 1 min "Just now"; under 60 min "N min ago"; under 24 h "N hrs ago"; under 7 days "N days ago"; else "Nov 23, 2026".
Hover/focus shows the full date and time. Uses <time datetime>. Refreshes every minute.

#### LabelValue

Figma: Label Value (634:37893).
Type: stacked (fixed-width key column) | single (key hugs) | vertical (key above value; Figma "Variant2").

```ts
{ label: string; type?: 'stacked' | 'single' | 'vertical'; keyWidth?: string; children?: Snippet }
```

#### Meta

Figma: Meta (263:2538).
"Secondary info (type, actor, count, version, assignee). Leading icon slot and Label text.
Tone sets color; status itself uses Status badge."
Size: default (14px icon, text-sm/medium) | large (20px icon, text-base/semibold).
showLabel={false} keeps only the icon on screen. The label stays as the accessible name and the tooltip,
so an icon-only Meta still says what it means (Keel K4).

```ts
{
    tone?: 'neutral' | 'warning' | 'info' | 'success' | 'danger' | 'purple';
    size?: 'default' | 'large';
    icon?: IconName;
    /** Plain-text label. Required when showLabel is false, because it becomes the accessible name. */
    label?: string;
    showLabel?: boolean;
    children?: Snippet;
  }
```

### Status

#### Badge

Figma: Badge (106:870).
"Status only (run, task or process state). Do not use for type, actor, counts, versions or assignee — use Meta."
Tone: neutral | outline | dark | success | warning | danger | info | agent. Size: default (24px pill) | large (32px, 8px radius).
For run/task/process status prefer StatusBadge, which picks the tone for you.
Pass `onclick` to make it a button (e.g. "1 agent question" opens the Question sheet). With `expanded`, it shows a
ring in its own tone while the thing it opened is showing.

```ts
{ tone?: BadgeTone; size?: 'default' | 'large'; children?: Snippet; class?: string; onclick?: (e: MouseEvent) => void; expanded?: boolean; controls?: string }
```

#### StatusBadge

Figma: Status badge (266:2672, Component Architecture page; used by Global search dialog).
"Pick the status; the color comes with it." Blue = being worked on. Orange = a person is needed.
Red = stopped by a problem. Green = finished or available. Grey = no longer relevant. (Keel K3)
Paused uses the outline tone: deliberately on hold, which K3 does not yet cover.

#### StatusDot

Figma: Status dot (237:2536 / 610:30536). 16×16.
"Shape differs as well as color (WCAG 1.4.1). Always pair with an accessible name and the popover text." (Keel K4)
running: half-filled info ring · human-input: amber ring · done: filled success · failed: red square.

```ts
{ status: 'running' | 'human-input' | 'done' | 'failed'; label?: string }
```

#### RunStatus

Figma: Run status (754:810). Built on Meta.
"Run and step status. One glyph and one or two words. Icon, tone and label are fixed per state.
Turn Show label off for icon-only markers; the label then goes in the tooltip."
Size: default (14px glyph) for lists and tables, large (20px) for the run route and page notifications.

```ts
{ status: RunStatusName; size?: 'default' | 'large'; showLabel?: boolean; /** Replaces the word, e.g. "2 tries" for Retried. */ label?: string }
```

#### RunType

Figma: Run type (750:15932). Built on Meta, always neutral.
Who does a step: Agent, Router, System, or a Human (shown by role, e.g. "Software Engineer").

```ts
{ type: RunTypeName; /** For Human steps: the role. Defaults to "Person". */ role?: string }
```

#### PageNotification

Figma: Page level notification (777:28340).
A full-width bar at the top of a detail page: large Run status, one line of text, one action on the right.
Type sets the 1.5px bottom rule: default (primary), info, warning, danger. Fill is the subtle hover gray.

```ts
{ type?: 'default' | 'info' | 'warning' | 'danger'; status: RunStatusName; message: string; action?: Snippet }
```

### Forms

#### Label

Figma: Label (105:974). text-sm/medium in color/fg.

#### Input

Figma: Input (105:884). Label above a 48px field. `multiline` shows a growing text box
(Content=Filled with long text in Figma, e.g. the Complete task form).
States: hover, focus (ring), error (destructive border), disabled (muted fill, 50% opacity).

```ts
HTMLInputAttributes & { label?: string; hideLabel?: boolean; error?: string; icon?: IconName; trailing?: Snippet; value?: string; multiline?: boolean; rows?: number }
```

#### Select

Figma: Select (105:933). The 48px field with a caret; opens the Dropdown menu (106:907) as its list,
4px below the field and the same width, in place of the system menu.
States: hover, focus, open, disabled. Placeholder shows in placeholder color until a value is picked.
Keyboard: Enter, Space or ↓ opens; ↑ ↓ move; Enter picks; Esc or Tab closes. A hidden input carries `name` for forms.

```ts
{ options: Option[]; label?: string; inline?: boolean; placeholder?: string; value?: string; id?: string; name?: string; disabled?: boolean; onchange?: (value: string) => void }
```

#### Checkbox

Figma: Checkbox (105:950). 25px box, 6px radius, input border. Checked: foreground fill with a white check.
Indeterminate: foreground fill with a dash. Label text-sm/medium, 12px gap. A native checkbox underneath keeps keyboard and form behavior.

```ts
Omit<HTMLInputAttributes, 'type'> & { label?: string; showLabel?: boolean; checked?: boolean; indeterminate?: boolean }
```

#### Radio

Figma: Radio (105:960). 21px circle with the input border. Selected: a 6px foreground ring.
Label text-sm/medium. Group radios with the same `name`, inside a fieldset with a legend.

```ts
Omit<HTMLInputAttributes, 'type'> & { label: string; group?: string; value: string }
```

#### Switch

Figma: Switch (105:973). 60×36 track, 30px thumb.
Off: track fill with a ghost border. On: foreground fill with the strong border. Disabled = 50% opacity.
`label` is the accessible name; show visible text next to it when the setting is not obvious.

```ts
{ checked?: boolean; label: string; disabled?: boolean; onchange?: (checked: boolean) => void }
```

#### InlineFilter

Figma: Inline filter (314:2831).
"Inline label + Select for one filter. Label sits to the left, not above. Use one per filter inside a Search bar."

```ts
{ label: string; options: { value: string; label: string }[]; value?: string; placeholder?: string }
```

#### CollectionSearch

Figma: Collection search (314:2840).
"Search field fills the row; inline filters sit on the right. Set the placeholder to what the page actually
searches (e.g. 'Search tasks…')." Pass filters as a snippet of InlineFilter components.

```ts
{ placeholder: string; value?: string; filters?: Snippet }
```

#### RoleAssignmentRow

Figma: Input/Role assignment row (527:8469).
"One role in a run's Role assignment: role name, pool size, what the role does or is accountable for, and an actor
select. Leave blank to route tasks to the role's pool."

```ts
{
    role: string; poolSize?: number; responsibilities?: { label: string; value: string }[];
    actors: { value: string; label: string }[]; value?: string;
    helper?: string; badge?: Snippet;
  }
```

### Navigation

#### Sidebar

Figma: Sidebar (733:13295). Dark in both themes, right border color/border.
Expanded 252px (32px top and bottom, 6px sides) / collapsed 73px (12px sides).
Top to bottom: heading (logo row + Global search, 12px apart), views (Nav items, 4px apart), the tasks
section (Task Inbox and its tasks), and the Account footer pinned to the bottom. Sections are 24px apart.
Logo row (expanded): Sidebar logo, the OPERANDAI wordmark (exported from Figma as outlined type,
assets/operandai-wordmark.svg), and Collapse sidebar on the right.
Collapsed: the Sidebar logo centered in a 44px box. Hovering or focusing it swaps the logo for the
panel toggle, and clicking it expands the sidebar again.
One sidebar, not two: `collapsed` is bindable and the toggle changes it. Nav items inside read the
state, so the same markup shows labels when expanded and icons only when collapsed (child rows hide).
The width change uses the layout motion: 1000ms ease-in-and-out (Motion guideline).
Theme: the Sidebar looks the same in light and dark mode. It pins itself to light values (data-theme="light"),
which are already its dark look.

```ts
{
    collapsed?: boolean; userName: string; views?: Snippet; children?: Snippet;
    onsearch?: () => void; ontoggle?: () => void; label?: string;
  }
```

#### SidebarLogo

Figma: Sidebar logo (313:4867). The Operandai mark, 24px.
The image is Figma's own render of the component (assets/operandai-mark@4x.png), not redrawn,
so it looks exactly as it does in Figma. Pass `label` when it stands alone (collapsed sidebar);
next to the wordmark it is decorative.

#### NavItem

Figma: Nav item (109:872). Lives on the dark Sidebar.
Type: icon+label | icon (collapsed sidebar) | child (indented 44px, 13px text, optional status dot) | more (a
"See all" child in the muted sidebar color).
State: default | hover (CSS) | active (`active` prop → aria-current="page").
Trailing slot: for parents, an expand toggle and optional action; for children, a Status dot.
Labels stay on one line and end in "…" when they don't fit, as in Figma.
Popover slot: pass a Nav popover and it opens beside the row on hover (after ~300ms) or keyboard focus, and
closes on leave, blur or Esc. It sits 4px off the sidebar's edge, centered on the row.

```ts
{ label: string; href?: string; icon?: IconName; type?: 'icon+label' | 'icon' | 'child' | 'more'; active?: boolean; trailing?: Snippet; popover?: Snippet; onclick?: (e: MouseEvent) => void }
```

#### NavPopover

Figma: Nav popover (237:2551).
"Opens on hover (after ~300ms) or keyboard focus of a nav row, and on long-press for touch. Holds the status in
words, so the dot is never the only signal. Esc closes it. Actions are optional: Claim for unclaimed tasks."
The status uses Run status, the same indicator as the run steps.
This component is the popover body; position it with your floating/popover primitive (e.g. Bits UI Popover).

```ts
{ title: string; meta?: string; status: RunStatusName | Legacy; /** Replaces the status word if needed. */ statusLabel?: string; context?: string[]; action?: Snippet }
```

#### AccountFooter

Figma: Account footer (604:30196). Avatar + name at the bottom of the Sidebar; avatar only when collapsed.

#### GlobalSearch

Figma: Global search (379:4005).
"Opens the global Command K search. Sits at the top of the sidebar on every screen;
collapses to the search icon when the sidebar is collapsed."

#### GlobalSearchDialog

Figma: Global search dialog (383:4347). Opened from Global search (⌘K).
"Before typing: needs your attention, my tasks, recent, quick actions. Typing searches tasks, runs, processes and files,
grouped by type." Keyboard: ↑ ↓ to move, Enter to open, Esc to close. The X button also closes it. Uses <dialog> for focus trapping.

```ts
{ open?: boolean; sections: SearchSection[]; query?: string; scopeNote?: string; onselect?: (r: SearchResult) => void }
```

#### BackHeader

Figma: Back header (217:1418). Top of a Detail page: shows where you are and takes you back one level.
A back link (arrow + parent name, e.g. "Runs"), then a "/" divider, the current page in semibold, and an optional
link in the info color (e.g. the run this belongs to).

```ts
{ back: Link; title: string; link?: Link }
```

#### Tab

Figma: Tab (106:848). 32px, 16px sides, text-sm/semibold.
Active: 12% foreground fill with the control shadow. Inactive: subtle text. Hover: full text.
Use inside TabList, which handles arrow keys and selection.

```ts
{ active?: boolean; id?: string; controls?: string; onclick?: () => void; onkeydown?: (e: KeyboardEvent) => void; children?: Snippet }
```

#### TabList

Figma: Tab list (106:849). A row of Tabs, 16px apart.
Left and right arrow keys move between tabs (WAI-ARIA tabs pattern). Bind `value` to the selected tab.

```ts
{ tabs: Item[]; value?: string; label?: string; onchange?: (value: string) => void }
```

#### FolderItem

Figma: Folder item (615:32155). Rows in a FolderList.
Level: top (12px inset, chevron shown) | 1 (32px inset, chevron hidden). State: default | hover | active.

```ts
{ label: string; count?: number; level?: 0 | 1; active?: boolean; icon?: IconName; expanded?: boolean; onclick?: () => void }
```

#### FolderList

Figma: Folder list (615:32221). Fixed views on top, a divider, a "Folders" label, then folders
with their child folders indented. 2px gap between rows.

```ts
{ views?: Folder[]; folders?: Folder[]; selected?: string; heading?: string; onselect?: (id: string) => void }
```

#### MenuItem

Figma: Menu item (106:906). 40px row, 12px sides, 5px radius, text-sm/medium.
Highlighted (hover or keyboard focus) uses color/hover-subtle. Optional shortcut keys as small key caps. Disabled = 50% opacity.
Inside a Select it is a listbox option (role="option"); the chosen one shows color/selected, like the active Folder item.

```ts
{ label: string; shortcut?: string[]; disabled?: boolean; selected?: boolean; role?: 'menuitem' | 'option'; id?: string; onselect?: () => void }
```

#### DropdownMenu

Figma: Dropdown menu (106:907). 4px padding, 12px radius, border and popover shadow.
Items are Menu items; pass `'separator'` for a divider. Up and down arrows move between items, Escape closes.
`role="listbox"` turns it into the options list of a Select; `fill` makes it as wide as its container.

```ts
{ items: Item[]; label?: string; role?: 'menu' | 'listbox'; id?: string; fill?: boolean; onclose?: () => void }
```

### Collections

#### SummaryTile

Figma: Summary tile (610:30608). Big number + label. States: default, hover, focus (strong border).
Clickable when given href or onclick (e.g. to filter the list below).

```ts
{ value: string | number; label: string; href?: string; onclick?: () => void; selected?: boolean }
```

#### SummaryRow

Figma: Summary row (610:30637). Summary tiles side by side, 24px apart, equal width.

#### FilterChip

Figma: Filter chip (514:8207). Size: default (29px) | 40. Optional count.
Use inside FilterChipSet, which handles single selection.

```ts
HTMLButtonAttributes & { label: string; selected?: boolean; count?: number; size?: 'default' | '40' }
```

#### FilterChipSet

Figma: Filter chip set (515:8248). A row of FilterChips with 8px gap; one selected at a time.

```ts
{ options: Option[]; value?: string; size?: 'default' | '40'; label?: string; onchange?: (value: string) => void }
```

#### CollectionToolbar

Figma: Collection toolbar (802:40527). Sits above a collection's list or grid.
Left: filter chips (FilterChipSet at size 40). A 24px divider. Right: search, then an optional labelled filter.
Run and Task variants differ only in the chips passed in.

```ts
{ chips?: Snippet; search?: Snippet; filter?: Snippet; label?: string }
```

#### TableHeader

Figma: Header (313:4857). Column titles above Run rows / Collection lists.
text-sm/semibold in color/fg, bottom border input-border, 6px 24px padding, 36px column gap.
Pass the same `columns` template you give RunRow so the columns line up.

```ts
{ titles: string[]; columns?: string }
```

#### RunRow

Figma: Run row (419:6510).
"One run (an instance of a process): where it is now, status, how long it has waited and on whom, who started it."
Columns: Run (name, optional assignment Meta, process) · Status · Where it is · Waiting · last column
(open tasks as a purple Meta, as in Figma, or who started it). Use with TableHeader and the same `columns`.
Hover fills the row with color/hover-subtle.

```ts
{
    name: string; process: string; status: Status;
    stepType?: string; stepIcon?: IconName; stepName?: string;
    waited?: string; waitingOn?: string; startedBy?: string; assignment?: string; openTasks?: string;
    href?: string; columns?: string; actions?: Snippet;
  }
```

#### ProcessCard

Figma: Process card (614:31695). A process in the Process Catalog.
Eyebrow (version), status badge, overflow menu, title, description, full-width Start button.

```ts
{ title: string; description?: string; eyebrow?: string; status?: Status; actionLabel?: string; pinned?: boolean; onaction?: () => void; onpin?: () => void; onmenu?: () => void }
```

### Detail

#### DetailHeader

Figma: Detail Header (763:25033). The top of a run or task detail page.
Title (30px) with a status badge and a small icon action, a description, actions on the right,
and a summary row underneath (progress on the left, time on the right).

```ts
{ title: string; description?: string; badge?: Snippet; titleAction?: Snippet; actions?: Snippet; progress?: Snippet; time?: Snippet }
```

#### RunStep

Figma: Run step (786:30246). One step in a run's step list. Replaces Step row.
Run status glyph, title, Run type, optional extra meta, description, duration and a More actions button.
Clicking the row opens the step in the right panel, so the row itself is the button; there is no expand.
selected: the step open in the panel (color/selected fill).
current: the step the run is on now. A 3px bar on the left and a "Current" tag, so it reads apart from
selection (the two can be the same row). Color follows the step's status tone.

```ts
{
    title: string;
    status: RunStatusName;
    type: RunTypeName;
    role?: string;
    description?: string;
    duration?: string;
    /** Extra meta after the type, e.g. "escalate". */
    note?: string;
    selected?: boolean;
    current?: boolean;
    onclick?: () => void;
    onmore?: () => void;
    actions?: Snippet;
  }
```

#### RightPanel

Figma: Right Panel (813:44588). The detail panel beside a run or task.
A canvas card (20px radius, sheet border, sheet shadow) inset 16px inside a 638px column.
Header: title (text-base/medium) with an optional description under it, an optional badge right after the
title, then Maximize and Hide panel. Task and Run add a Tab list. The body is a slot (`children`).
Type sets the body spacing: step detail (24px gap, 20/16 padding) | task and run (36px gap, 16/16/24 padding).
`actions` sit in a footer that fades the body out behind it (Task).
Opening, closing and resizing it sideways uses the layout motion: 1000ms ease-in-and-out, panel and
content together (Motion guideline).

```ts
{
    type?: 'step' | 'task' | 'run';
    title: string;
    description?: string;
    badge?: Snippet;
    tabs?: { value: string; label: string }[];
    tab?: string;
    onmaximize?: () => void;
    onhide?: () => void;
    actions?: Snippet;
    children?: Snippet;
  }
```

#### AgentCard

Figma: Agent card (813:45143). What the agent wants you to know, in agent aqua (Keel K2).
Eyebrow ("Why you received this task"), a 20px title, then a white box with the agent's confidence,
the kind of problem (Meta) and its explanation.

```ts
{ eyebrow?: string; title: string; confidence?: string; problem?: string; children?: Snippet }
```

### Chat

#### AIChat

Figma: AI Chat (819:54398). A message from the Operandai agent: avatar on the left, name, body,
then an optional status line (Meta) and timestamp underneath, indented to the text.
The counterpart of Human chat, which sits on the right.

```ts
{ name?: string; sentAt?: Date | string; status?: Snippet; children?: Snippet }
```

#### HumanChat

Figma: Human chat (648:12414). A message the person sent: right-aligned white bubble,
avatar on the right, timestamp underneath. (White = the person acting, Keel K2.)

#### Composer

Figma: Composer (132:238). Bottom of the agent chat.
Optional question sheet on top (pass `sheet`). Under it, a canvas card (20px radius, 16px padding) holding:
a toolbar of context badges (`toolbar`), the chat row (input, Attach, Send), then a tools row with
agent tools on the left (`tools`: search, add, participants) and status on the right (`status`: the model badge).

```ts
{ placeholder?: string; value?: string; sheet?: Snippet; toolbar?: Snippet; tools?: Snippet; status?: Snippet; onsend?: (text: string) => void; onattach?: () => void }
```

#### QuestionSheet

the card above the composer in Figma: Composer (132:238).
The agent asks a question; numbered options the person can pick (keys 1–9 also pick), then actions.
Canvas card with the sheet border and shadow, 16px padding. Offers the next step instead of making people find it (K5).

```ts
{ question: string; options: Option[]; value?: string; onclose?: () => void; actions?: Snippet }
```

### Page templates

#### CollectionPage

Figma: Collection page (802:37714). A full page: Sidebar on the left, then the main column
(36px 64px padding, 24px gap) with the page title in display type, an optional summary line with the
Operandguy mark (text-2xl), the summary tiles, and the page's own content (the "Detail content" slot).
A ghost Panel toggle sits top right (hidden in Figma's Runs page; pass `onpanel` to show it).

```ts
{
    title: string;
    summaryText?: string;
    summary?: Snippet;
    sidebar?: Snippet;
    onpanel?: () => void;
    children?: Snippet;
  }
```

#### DetailPage

Figma: Detail page (813:46272). Sidebar on the left; the main column (36px 48px padding, 24px gap)
with a Back header, Detail header, an optional Page notification and the page's own content (the "Detail content"
slot); a 638px Right panel on the right.
The panel opens and closes sideways with the layout motion (1000ms ease-in-and-out): the panel slides out to the
right while the main column widens with it. While it is closed, the ghost Panel toggle (top right) brings it back.

```ts
{
    sidebar?: Snippet;
    back?: Snippet;
    header?: Snippet;
    notification?: Snippet;
    panel?: Snippet;
    /** Whether the right panel is open. */
    panelOpen?: boolean;
    children?: Snippet;
  }
```

<!-- /generated:components -->

## Open items

The decisions still to settle in Figma are listed in the README under "Open items to settle in Figma".
