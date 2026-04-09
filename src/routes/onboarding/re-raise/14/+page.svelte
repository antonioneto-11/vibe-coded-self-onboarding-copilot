<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';

  const annotations: AnnotationEntry[] = [
    {solution: 'Re-raise fast path',              rank: 8,     theme: 3, complexity: 'High'},
    {solution: 'Deal inheritance',                rank: 6,     theme: 3, complexity: 'High'},
    {solution: 'Custom email design portability', rank: 'N/A', theme: 3, complexity: 'Medium'},
  ];
  const painPoint =
    'Returning issuers go through the same full 60–90-day process as first-timers; one customer on their 11th Reg CF round still runs the full process every time.';

  // PROTOTYPE ONLY — Volta Energy re-raise mock data
  const inherited = [
    {label: 'Company profile',         icon: 'apartment',      carried: true},
    {label: 'Corporate documents',     icon: 'description',    carried: true},
    {label: 'Prior shareholder records', icon: 'group',        carried: true},
    {label: 'Ad account access',       icon: 'campaign',       carried: true},
    {label: 'Email designs',           icon: 'mail',           carried: true},
    {label: 'Stripe payout details',   icon: 'payments',       carried: true},
  ];

  type TaskStatus = 'complete' | 'in_progress' | 'not_started';

  type Task = {label: string; status: TaskStatus; eta: string; delta?: boolean};

  const tasks: Task[] = [
    {label: 'Confirm updated offering terms',          status: 'not_started', eta: '~30 min',            delta: true},
    {label: 'Refresh bank statements (Jan–Mar 2026)',  status: 'not_started', eta: '~15 min',            delta: true},
    {label: 'Bad actor check — confirm no changes',    status: 'not_started', eta: '~5 min',             delta: true},
    {label: 'Update Form C with new perk structure',   status: 'not_started', eta: '~1 hour',            delta: true},
    {label: 'Review and approve deal page',            status: 'in_progress', eta: 'MarServ in progress'},
    {label: 'Run pre-launch QA',                       status: 'not_started', eta: '~30 min'},
  ];

  const statusColor = (s: TaskStatus): BadgeColor =>
    s === 'complete' ? BadgeColor.SUCCESS : s === 'in_progress' ? BadgeColor.INFO : BadgeColor.NEUTRAL;
  const statusLabel = (s: TaskStatus) =>
    s === 'complete' ? 'Complete' : s === 'in_progress' ? 'In progress' : 'Not started';
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <!-- Header -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-5">
      <div class="flex items-start justify-between gap-6">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">
            Welcome back, Volta Energy — let's get your next raise live
          </h1>
          <p class="mt-0.5 text-sm text-gray-500">Re-raise · Reg CF · $1.2M target</p>
        </div>
        <div class="text-right flex-shrink-0">
          <div class="flex items-center justify-end gap-1.5">
            <span class="material-symbols-outlined text-base text-gray-400">calendar_today</span>
            <span class="text-sm text-gray-600">Projected launch:</span>
            <span class="text-sm font-semibold text-gray-900">May 12, 2026</span>
          </div>
          <div class="mt-0.5 flex items-center justify-end gap-1">
            <span class="text-3xl font-bold text-gray-900">35</span>
            <span class="text-sm text-gray-500">days to launch</span>
          </div>
        </div>
      </div>

      <!-- Progress -->
      <div class="mt-4">
        <div class="mb-1.5 flex items-center justify-between">
          <span class="text-sm font-medium text-gray-700">0% complete</span>
          <span class="text-xs text-gray-400">~35 days on current pace</span>
        </div>
        <div class="h-2.5 overflow-hidden rounded-full bg-gray-100">
          <div class="h-full w-0 rounded-full bg-indigo-600"></div>
        </div>
      </div>
    </div>

    <div class="p-8 space-y-6 max-w-3xl">
      <!-- What we've carried forward -->
      <div class="rounded-xl border border-green-200 bg-green-50/40 p-5">
        <div class="flex items-center gap-2 mb-4">
          <span class="material-symbols-outlined text-xl text-green-500">check_circle</span>
          <h2 class="text-sm font-semibold text-green-900">What we've carried forward</h2>
          <span class="ml-auto text-xs text-green-600">6 items — no re-entry required</span>
        </div>
        <div class="grid grid-cols-3 gap-2">
          {#each inherited as item}
            <div
              class="flex items-center gap-2 rounded-lg border border-green-100 bg-white px-3 py-2"
            >
              <span class="material-symbols-outlined text-base text-green-400">{item.icon}</span>
              <span class="text-xs font-medium text-gray-700">{item.label}</span>
              <span class="material-symbols-outlined ml-auto text-sm text-green-500"
                >check</span
              >
            </div>
          {/each}
        </div>
      </div>

      <!-- Comparison stats -->
      <div class="grid grid-cols-2 gap-4">
        <div class="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 text-center">
          <p class="text-3xl font-bold text-indigo-700">6</p>
          <p class="mt-0.5 text-sm font-medium text-indigo-600">tasks for you to complete</p>
          <p class="mt-1 text-xs text-indigo-400">Re-raise fast path</p>
        </div>
        <div class="rounded-xl border border-gray-100 bg-gray-50 p-4 text-center">
          <p class="text-3xl font-bold text-gray-400 line-through">34</p>
          <p class="mt-0.5 text-sm font-medium text-gray-500">tasks for a new customer</p>
          <p class="mt-1 text-xs text-gray-400">~60 day process saved</p>
        </div>
      </div>

      <!-- Delta-only task list -->
      <div>
        <h2 class="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-400">
          What needs your attention
        </h2>
        <div class="space-y-2">
          {#each tasks as task}
            <div
              class="flex items-center gap-3 rounded-lg border {task.delta
                ? 'border-amber-100 bg-amber-50/30'
                : 'border-gray-100 bg-white'} p-3"
            >
              {#if task.delta}
                <Badge semantic={BadgeColor.WARNING} label="Changed" />
              {:else}
                <Badge semantic={statusColor(task.status)} label={statusLabel(task.status)} />
              {/if}
              <span class="flex-1 text-sm font-medium text-gray-800">{task.label}</span>
              <span class="text-xs text-gray-400">{task.eta}</span>
              {#if task.status === 'not_started'}
                <Button semantic="neutral" label="Start" />
              {/if}
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={14}
      screenTitle="Re-raise Launchpad"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
