<!--
  Status badge — Figma: Status badge (266:2672, Component Architecture page; used by Global search dialog).
  "Pick the status; the colour comes with it." Blue = being worked on. Orange = a person is needed.
  Red = stopped by a problem. Green = finished or available. Grey = no longer relevant. (Keel K3)
-->
<script lang="ts" module>
  import type { BadgeTone } from './Badge.svelte';
  export const statusTone = {
    Running: 'info',
    Claimed: 'info',
    'Waiting on a person': 'warning',
    Unclaimed: 'warning',
    'Paused · action required': 'danger',
    Failed: 'danger',
    'Failed step': 'danger',
    Completed: 'success',
    Active: 'success',
    Cancelled: 'neutral'
  } as const satisfies Record<string, BadgeTone>;
  export type Status = keyof typeof statusTone;
</script>

<script lang="ts">
  import Badge from './Badge.svelte';
  let { status, size = 'default' }: { status: Status; size?: 'default' | 'large' } = $props();
</script>

<Badge tone={statusTone[status]} {size}>{status}</Badge>
