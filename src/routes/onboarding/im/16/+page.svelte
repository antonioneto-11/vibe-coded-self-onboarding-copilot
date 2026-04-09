<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {goto} from '$app/navigation';

  const annotations: AnnotationEntry[] = [
    {solution: 'AM/IM onboarding dashboard',                             rank: 11,    theme: 4, complexity: 'Medium'},
    {solution: 'Stall detection and alerts',                             rank: 11,    theme: 4, complexity: 'Low'},
    {solution: 'Proactive internal notifications for document activity', rank: 'N/A', theme: 4, complexity: 'Low'},
    {solution: 'Onboarding health score',                                rank: 30,    theme: 4, complexity: 'Medium'},
    {solution: 'Launch date cascade',                                    rank: 4,     theme: 4, complexity: 'Medium'},
    {solution: 'Role-based task routing',                                rank: 24,    theme: 4, complexity: 'Medium'},
    {solution: 'Marketing Services portal auto-provisioning',            rank: 11,    theme: 4, complexity: 'Low'},
  ];
  const painPoint =
    'IMs manage onboarding across multiple issuers with no centralised visibility; tracking done manually via Monday.com; stalls are reactive, not proactive; no visibility into when issuers upload documents without manually checking SharePoint; ~95% of issuers never actively engage without prompting.';

  // PROTOTYPE ONLY — mock portfolio data
  type Health = 'green' | 'amber' | 'red';

  type Deal = {
    id: string;
    company: string;
    type: string;
    phase: string;
    health: Health;
    healthScore: number;
    daysInactive: number;
    launchDate: string;
    openBlockers: number;
    im: string;
    stalled?: boolean;
    launchSlipped?: number;
    activityEvent?: string;
  };

  const deals: Deal[] = [
    {
      id: 'acme',
      company: 'Acme Corp',
      type: 'Reg CF',
      phase: 'Due Diligence',
      health: 'amber',
      healthScore: 62,
      daysInactive: 6,
      launchDate: 'Jun 3, 2026',
      openBlockers: 2,
      im: 'Brent Carr',
      stalled: true,
    },
    {
      id: 'volta',
      company: 'Volta Energy',
      type: 'Reg CF',
      phase: 'Legal & Form C',
      health: 'green',
      healthScore: 88,
      daysInactive: 1,
      launchDate: 'May 12, 2026',
      openBlockers: 0,
      im: 'Brent Carr',
      activityEvent: '2 documents uploaded · 1 hour ago',
    },
    {
      id: 'northstar',
      company: 'NorthStar Solar',
      type: 'Reg A',
      phase: 'Intake & Setup',
      health: 'green',
      healthScore: 91,
      daysInactive: 0,
      launchDate: 'Jul 15, 2026',
      openBlockers: 0,
      im: 'Riley Walsh',
      activityEvent: 'BD review requested · 3 hours ago',
    },
    {
      id: 'bioloop',
      company: 'BioLoop Inc',
      type: 'Reg CF',
      phase: 'Pre-launch QA',
      health: 'amber',
      healthScore: 74,
      daysInactive: 8,
      launchDate: 'Apr 28, 2026',
      openBlockers: 1,
      im: 'Riley Walsh',
      launchSlipped: 4,
    },
    {
      id: 'cascade',
      company: 'Cascade Robotics',
      type: 'Reg D',
      phase: 'Creative & Strategy',
      health: 'green',
      healthScore: 83,
      daysInactive: 2,
      launchDate: 'Aug 1, 2026',
      openBlockers: 0,
      im: 'Brent Carr',
      activityEvent: 'Marketing Services team auto-provisioned (4 members, 2 roles)',
    },
  ];

  const healthBadge = (h: Health): BadgeColor =>
    h === 'green' ? BadgeColor.SUCCESS : h === 'amber' ? BadgeColor.WARNING : BadgeColor.ERROR;

  const healthLabel = (h: Health, score: number) =>
    `${h.charAt(0).toUpperCase() + h.slice(1)} · ${score}`;

  let hoveredHealth: string | null = null;

  // Health score breakdown tooltip data
  const healthBreakdown = {
    acme: '62% — Days elapsed vs expected: -8 · Tasks complete: 45% · Open BD comments: 2 · Third-party dependencies: CIK pending',
    bioloop: '74% — Days elapsed: on track · Tasks complete: 78% · Open BD comments: 1 · Pre-launch checklist: 2 items pending',
  } as Record<string, string>;
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <!-- Header -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">IM Dashboard</h1>
          <p class="mt-0.5 text-xs text-gray-500">
            {deals.length} active onboarding accounts · Brent Carr &amp; Riley Walsh
          </p>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-xs text-gray-400">3 green · 2 amber · 0 red</span>
          <Button semantic="neutral" label="Export" />
        </div>
      </div>
    </div>

    <div class="flex gap-0">
      <!-- Main portfolio table -->
      <div class="flex-1 overflow-auto p-8">
        <div class="space-y-3">
          <!-- Stall alert highlight -->
          <div
            class="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3"
          >
            <span class="material-symbols-outlined text-xl text-amber-500">schedule</span>
            <div class="flex-1">
              <p class="text-sm font-semibold text-amber-900">
                Acme Corp — no activity for 6 days · Blocked on: Due Diligence upload
              </p>
              <p class="text-xs text-amber-700">IM: Brent Carr · Launch: Jun 3, 2026</p>
            </div>
            <Button
              semantic="brand"
              label="Draft follow-up"
              on:click={() => goto('/onboarding/im/12')}
            />
          </div>

          <!-- Table header -->
          <div
            class="grid grid-cols-[2fr_1fr_1.5fr_1.2fr_1fr_1fr_auto] gap-4 rounded-lg bg-gray-50 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-gray-400"
          >
            <span>Company</span>
            <span>Type</span>
            <span>Phase</span>
            <span>Health</span>
            <span>Inactive</span>
            <span>Launch</span>
            <span>Blockers</span>
          </div>

          <!-- Deal rows -->
          {#each deals as deal}
            <div
              class="grid grid-cols-[2fr_1fr_1.5fr_1.2fr_1fr_1fr_auto] items-center gap-4 rounded-xl border {deal.stalled
                ? 'border-amber-200 bg-amber-50/20'
                : 'border-gray-100 bg-white'} px-4 py-3"
            >
              <!-- Company -->
              <div>
                <p class="text-sm font-semibold text-gray-900">{deal.company}</p>
                <p class="text-xs text-gray-400">{deal.im}</p>
              </div>

              <!-- Type -->
              <Badge semantic={BadgeColor.NEUTRAL} label={deal.type} />

              <!-- Phase -->
              <p class="text-sm text-gray-700">{deal.phase}</p>

              <!-- Health score -->
              <div class="relative">
                <button
                  class="flex items-center gap-1.5"
                  on:mouseenter={() => (hoveredHealth = deal.id)}
                  on:mouseleave={() => (hoveredHealth = null)}
                  aria-label="Health score details"
                >
                  <Badge semantic={healthBadge(deal.health)} label={healthLabel(deal.health, deal.healthScore)} />
                </button>
                {#if hoveredHealth === deal.id && healthBreakdown[deal.id]}
                  <div
                    class="absolute left-0 top-full z-20 mt-1 w-72 rounded-lg border border-gray-200 bg-white p-3 text-xs leading-relaxed text-gray-600 shadow-lg"
                  >
                    <p class="font-semibold text-gray-700 mb-1">Health breakdown</p>
                    {healthBreakdown[deal.id]}
                  </div>
                {/if}
              </div>

              <!-- Inactive days -->
              <p
                class="text-sm {deal.daysInactive >= 5
                  ? 'font-semibold text-amber-600'
                  : 'text-gray-600'}"
              >
                {deal.daysInactive === 0 ? 'Active today' : `${deal.daysInactive}d ago`}
              </p>

              <!-- Launch date -->
              <div>
                <p class="text-sm text-gray-700">{deal.launchDate}</p>
                {#if deal.launchSlipped}
                  <p class="text-[10px] text-amber-600">↑ Slipped +{deal.launchSlipped} days</p>
                {/if}
              </div>

              <!-- Blockers -->
              {#if deal.openBlockers > 0}
                <Badge semantic={BadgeColor.ERROR} label="{deal.openBlockers} open" />
              {:else}
                <span class="material-symbols-outlined text-base text-green-400">check_circle</span>
              {/if}
            </div>
          {/each}

          <!-- Pending assignments (role-based routing) -->
          <div class="mt-4 rounded-xl border border-gray-100 bg-white p-4">
            <h3 class="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Pending assignments (role-based routing)
            </h3>
            <div class="space-y-2">
              {#each [
                {task: 'BD document review — Acme Corp', role: 'BD', assignee: 'Sarah M.', status: 'In review'},
                {task: 'Form C compliance check — NorthStar Solar', role: 'TA', assignee: 'Tom A.', status: 'Queued'},
                {task: 'MarServ provisioning — Cascade Robotics', role: 'MarServ', assignee: '4 members', status: 'Complete'},
              ] as assignment}
                <div class="flex items-center gap-3 rounded-lg border border-gray-50 bg-gray-50 px-3 py-2">
                  <span
                    class="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-600"
                    >{assignment.role}</span
                  >
                  <span class="flex-1 text-xs text-gray-700">{assignment.task}</span>
                  <span class="text-xs text-gray-400">{assignment.assignee}</span>
                  <Badge
                    semantic={assignment.status === 'Complete' ? BadgeColor.SUCCESS : assignment.status === 'In review' ? BadgeColor.INFO : BadgeColor.NEUTRAL}
                    label={assignment.status}
                  />
                </div>
              {/each}
            </div>
          </div>
        </div>
      </div>

      <!-- Activity feed sidebar -->
      <div class="w-72 flex-shrink-0 border-l border-gray-200 bg-gray-50 p-5">
        <h3 class="mb-4 text-sm font-semibold text-gray-700">Document activity</h3>
        <div class="space-y-3">
          {#each deals.filter((d) => d.activityEvent) as deal}
            <div class="rounded-lg border border-gray-100 bg-white p-3">
              <p class="text-xs font-semibold text-gray-800">{deal.company}</p>
              <p class="mt-0.5 text-xs text-gray-500">{deal.activityEvent}</p>
            </div>
          {/each}
          <div class="rounded-lg border border-amber-100 bg-amber-50/60 p-3">
            <p class="text-xs font-semibold text-amber-800">BioLoop Inc</p>
            <p class="mt-0.5 text-xs text-amber-600">
              No document activity in 8 days · BD review still pending
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={16}
      screenTitle="IM Dashboard"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
