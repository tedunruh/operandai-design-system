# Operandai design system

**Style guide:** https://tedunruh.github.io/operandai-design-system/ (rebuilt automatically on every push to `main`)

These are tokens and Svelte 5 components built from the **Design System** page of the CRAFT Figma file. The Figma page is the source of truth, and this repo is its code twin.

Everything is namespaced with **`oai`**. That covers CSS variables (`--oai-color-bg`), component classes (`.oai-button`) and Tailwind utilities (`bg-oai-bg`), so nothing clashes with Skeleton, Tailwind or app styles.

## How it's built (CRAFT, Fidelity phase)

```
keel.json          The story: throughline + principles (K1–K6). Tokens point at these by id.
tokens/            DTCG JSON, one file per foundation
  color.json       Figma collection "Bits UI · HIOps": light $value, dark in $extensions.mode.dark
  typography.json  Figma collection "Typography" (Tailwind defaults from the HIOps stylesheet)
  radius.json      radius/input, radius/small, radius/card (+ full for pills)
  effects.json     Shadows as drawn on the components
scripts/build-tokens.mjs   tokens → src/lib/styles/tokens.css, theme.css, src/lib/tokens.json
src/lib/components/        Svelte components, one per Figma component set
src/lib/icons/icons.ts     Icons exported from the Icons frame
src/routes/+page.svelte    Living catalog of every token and component
```

The ladder runs **keel → tokens → components → patterns**. Components only use `var(--oai-*)` tokens, never raw values.

## Use it

```css
/* app.css */
@import '@operandai/design-system/tokens.css';
@import '@operandai/design-system/base.css';
/* With Tailwind v4 (Skeleton v3): */
@import 'tailwindcss';
@import '@operandai/design-system/theme.css'; /* bg-oai-bg, text-oai-fg-alt, bg-oai-status-info-bg, rounded-oai-input… */
```

```svelte
<script>
  import { Button, StatusBadge, RunRow } from '@operandai/design-system';
</script>

<Button variant="primary">Claim</Button>
<StatusBadge status="Waiting on a person" />
```

Dark mode: set `data-theme="dark"` (or a `.dark` class) on `<html>`.

## Commands

| | |
|---|---|
| `npm run dev` | Build tokens, open the catalog at localhost:5173 |
| `npm run tokens` | Rebuild CSS from `/tokens` only |
| `npm run build` | Tokens + static catalog (`/build`) + package (`/dist`) |
| `npm run check` | Type-check |

## Components → Figma

| Component | Figma node |
|---|---|
| Button | Button `103:974` |
| IconButton | Icon button `103:1035` |
| Badge | Badge `106:870` |
| StatusBadge | Status badge `266:2672` |
| StatusDot | Status dot `237:2536` |
| Meta | Meta `263:2538` |
| Avatar | Avatar `106:879` |
| Timestamp | Timestamp `645:11808` |
| FilterChip, FilterChipSet | Filter chip `514:8207`, Filter chip set `515:8248` |
| LabelValue | Label Value `634:37893` |
| Input, Select, Label | Input `105:884`, Select `105:933`, Label `105:974` (Component Architecture page, used on this page) |
| InlineFilter, CollectionSearch | Inline filter `314:2831`, Collection search `314:2840` |
| StepRow | Step row `73:101` |
| NavItem, AccountFooter, GlobalSearch, Sidebar | Nav item `109:872`, Account footer `604:30196`, Global search `379:4005`, Sidebar `172:1185` |
| NavPopover | Nav popover `237:2551` |
| FolderItem, FolderList | Folder item `615:32155`, Folder list `615:32221` |
| SummaryTile, SummaryRow | Summary tile `610:30608`, Summary row `610:30637` |
| TableHeader, RunRow | Header `313:4857`, Run row `419:6510` |
| ProcessCard | Process card `614:31695` |
| DetailAppBar | Detail app bar/Default `217:1418` |
| HumanChat | Human chat `648:12414` |
| QuestionSheet, Composer | Composer `132:238` |
| RoleAssignmentRow | Input/Role assignment row `527:8469` |
| GlobalSearchDialog | Global search dialog `383:4347` |

The App shell frames on the page (Collection · Runs, Collection · Process Catalog, Detail · Run) are views built from these components. They aren't components themselves.

## Open items to settle in Figma

- **Dark values marked provisional.** The colours that used to be hand-typed on components are now real variables in Figma and in `color.json`: agent, sidebar, selected/hover fills, Composer sheet, eyebrow, and `status/warning-subtle`. Figma never had dark values for them, so the ones flagged `darkProvisional` are first guesses based on the nearest existing dark tokens. Confirm them when dark mode gets real attention.
- **Warning is amber.** `status/warning-fg` is now `#af6300`, the colour of the Waiting on a person dot (it was `#c2410c`). Its dark value, `#fb923c`, is unchanged.
- **Spacing.** There are no spacing variables in Figma. Components use the Tailwind 4px scale directly.
- **Small inconsistencies, copied from Figma as they are.** Destructive Small is 40px tall, while the other small buttons are 36px; code uses 36px. Destructive and default Secondary buttons have a `border-strong` outline. Small Secondary buttons use `border-soft`.
- **Logo.** There is no Operandai logo in the system. The Sidebar shows a plain `LOGO` placeholder until brand is settled (Keel K6).
- **Fonts.** Figma shows SF Pro and IBM Plex Mono as stand-ins. Code uses the system stacks (`font-sans` / `font-mono`) the same way the app does.
