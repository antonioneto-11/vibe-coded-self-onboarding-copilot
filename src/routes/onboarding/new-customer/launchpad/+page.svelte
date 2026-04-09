<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import type {IconProps} from 'Catalyst/components/Icon';
  import {Button} from 'Catalyst/components/Button';

  const annotations: AnnotationEntry[] = [
    {solution: 'Onboarding home screen / launchpad',  rank: 4,     theme: 1, complexity: 'Medium'},
    {solution: 'Self-service portal shell creation',  rank: 'N/A', theme: 1, complexity: 'Medium'},
    {solution: 'Parallel task tracks',                rank: 8,     theme: 1, complexity: 'Medium'},
    {solution: 'Launch date cascade',                 rank: 4,     theme: 4, complexity: 'Medium'},
    {solution: 'In-portal training and help content', rank: 'N/A', theme: 1, complexity: 'Low'},
  ];
  const painPoint =
    'Issuer out of platform for ~80% of onboarding; no progress visibility; no motivational lever when tasks slip; portal shell previously required a manual Slack ping to the BD team to provision.';

  // PROTOTYPE ONLY — mock data
  type TaskStatus = 'complete' | 'in_progress' | 'not_started' | 'blocked';

  type Task = {
    id: string;
    label: string;
    status: TaskStatus;
    eta: string;
    helpText: string;
    autoCompleted?: boolean;
    provisionedItems?: string[];
    daysStalled?: number;
    cascadeDays?: number;
  };

  type Group = {
    id: string;
    label: string;
    icon: IconProps['name'];
    tasks: Task[];
  };

  const groupComplete = (g: Group) => g.tasks.filter((t) => t.status === 'complete').length;

  const groups: Group[] = [
    {
      id: 'setup',
      label: 'Company Setup & Intake',
      icon: 'apartment',
      tasks: [
        {
          id: 'portal',
          label: 'Portal shell created',
          status: 'complete',
          eta: 'Auto-completed',
          helpText:
            'Your portal was automatically created when intake was submitted. BD was auto-assigned as admin and default settings were pre-configured. No manual action was required.',
          autoCompleted: true,
          provisionedItems: ['BD auto-assigned', 'Default settings configured', 'Issuer login provisioned'],
        },
        {
          id: 'intake',
          label: 'Complete intake form',
          status: 'in_progress',
          eta: '~1 hour remaining',
          helpText:
            'Your intake form captures offering details, team, and company background. Fields are pre-filled from your CRM record — only review and confirm.',
          daysStalled: 5,
          cascadeDays: 4,
        },
        {
          id: 'payout',
          label: 'Set up payout account',
          status: 'not_started',
          eta: '~30 min + 2 business days',
          helpText:
            'Connect your bank account via Stripe Connect. Micro-deposit verification takes 1–2 business days — start early to avoid a pre-launch blocker.',
        },
        {
          id: 'bip',
          label: 'Complete BIP form',
          status: 'not_started',
          eta: '~15 min',
          helpText:
            'The Business Information Packet is required by your escrow bank. Only crowdfunding-relevant sections are shown — simplified from the original PDF.',
        },
      ],
    },
    {
      id: 'dd',
      label: 'Due Diligence',
      icon: 'fact_check',
      tasks: [
        {
          id: 'corporate',
          label: 'Upload corporate documents',
          status: 'not_started',
          eta: '~45 min',
          helpText:
            'Articles of Incorporation, shareholder register, board resolutions. Your broker dealer will review after upload.',
        },
        {
          id: 'financial',
          label: 'Upload financial documents',
          status: 'not_started',
          eta: '~30 min',
          helpText:
            'Most recent 3 months of bank statements. Documents must be dated within 3 months of your launch date.',
        },
        {
          id: 'cik',
          label: 'Obtain SEC CIK code',
          status: 'not_started',
          eta: '2–3 business days',
          helpText:
            'Required to file your offering with the SEC. Start now — it takes 2–3 business days and is easy to miss until the last minute.',
        },
        {
          id: 'bd',
          label: 'Broker dealer sign-off',
          status: 'not_started',
          eta: 'Depends on BD review',
          helpText:
            "After documents are uploaded, your broker dealer reviews and signs off. You'll be notified of any feedback directly in the portal.",
        },
      ],
    },
    {
      id: 'creative',
      label: 'Creative & Strategy',
      icon: 'palette',
      tasks: [
        {
          id: 'deal-page',
          label: 'Deal page design',
          status: 'complete',
          eta: 'Completed by MarServ',
          helpText:
            "Your investor-facing deal page has been built by the Marketing Services team. Review and approve before launch.",
        },
        {
          id: 'emails',
          label: 'Investor email setup',
          status: 'complete',
          eta: 'Completed',
          helpText:
            'Invitation, reminder, and confirmation email templates are configured and ready.',
        },
        {
          id: 'strategy',
          label: 'Marketing strategy',
          status: 'in_progress',
          eta: '~1 hour',
          helpText:
            'Define your investor outreach strategy with your Account Manager — channel selection and initial investor list.',
        },
      ],
    },
  ];

  $: totalTasks = groups.reduce((s, g) => s + g.tasks.length, 0);
  $: completeTasks = groups.reduce((s, g) => s + groupComplete(g), 0);
  $: progressPct = Math.round((completeTasks / totalTasks) * 100);

  const statusColor = (s: TaskStatus): BadgeColor =>
    s === 'complete'
      ? BadgeColor.SUCCESS
      : s === 'in_progress'
        ? BadgeColor.INFO
        : s === 'blocked'
          ? BadgeColor.ERROR
          : BadgeColor.NEUTRAL;

  const statusLabel = (s: TaskStatus) =>
    s === 'complete'
      ? 'Complete'
      : s === 'in_progress'
        ? 'In progress'
        : s === 'blocked'
          ? 'Blocked'
          : 'Not started';

  let openTooltip: string | null = null;

  // Compliance check
  type ComplianceState = 'idle' | 'running' | 'passed' | 'failed';
  let complianceState: ComplianceState = 'idle';

  function runComplianceCheck() {
    complianceState = 'running';
    setTimeout(() => {
      complianceState = 'failed'; // PROTOTYPE ONLY — always surfaces the perk issue
    }, 2200);
  }

  // Launch date cascade — hover the stalled task to reveal the date shift
  let cascadeActive = false;
  $: launchDate = cascadeActive ? 'June 7, 2026' : 'June 3, 2026';
  $: daysToLaunch = cascadeActive ? 61 : 57;
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <!-- ── Page header ── -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-5">
      <div class="flex items-start justify-between gap-6">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Get to Launch</h1>
          <p class="mt-0.5 text-sm text-gray-500">Acme Corp · Reg CF · $1.2M raise</p>
        </div>

        <!-- Launch date + cascade indicator -->
        <div class="text-right">
          <div class="flex items-center justify-end gap-1.5">
            <span class="material-symbols-outlined text-base text-gray-400">calendar_today</span>
            <span class="text-sm text-gray-600">Projected launch:</span>
            <span
              class="text-sm font-semibold transition-colors {cascadeActive
                ? 'text-amber-600'
                : 'text-gray-900'}"
            >
              {launchDate}
            </span>
            {#if cascadeActive}
              <Badge semantic={BadgeColor.WARNING} label="+4 days" />
            {/if}
          </div>
          <div class="mt-0.5 flex items-center justify-end gap-1">
            <span
              class="text-3xl font-bold tabular-nums transition-colors {cascadeActive
                ? 'text-amber-600'
                : 'text-gray-900'}">{daysToLaunch}</span
            >
            <span class="text-sm text-gray-500">days to launch</span>
          </div>
          {#if cascadeActive}
            <p class="mt-0.5 text-[10px] text-amber-600">
              ↑ Projected if intake form continues to slip
            </p>
          {/if}
        </div>
      </div>

      <!-- Progress bar -->
      <div class="mt-4">
        <div class="mb-1.5 flex items-center justify-between">
          <span class="text-sm font-medium text-gray-700">{progressPct}% complete</span>
          <span class="text-xs text-gray-400">{completeTasks} of {totalTasks} tasks done · ~38 days remaining on current pace</span>
        </div>
        <div class="h-2.5 overflow-hidden rounded-full bg-gray-100">
          <div class="h-full rounded-full bg-indigo-600 transition-all" style="width: {progressPct}%"></div>
        </div>
      </div>
    </div>

    <div class="p-8 space-y-6">
      <!-- Compliance check -->
      <div class="rounded-xl border {complianceState === 'failed' ? 'border-red-200 bg-red-50/40' : complianceState === 'passed' ? 'border-green-200 bg-green-50/40' : 'border-gray-200 bg-white'} p-4">
        <div class="flex items-center gap-3">
          <div class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg {complianceState === 'failed' ? 'bg-red-100' : complianceState === 'passed' ? 'bg-green-100' : 'bg-gray-100'}">
            <span class="material-symbols-outlined text-lg {complianceState === 'failed' ? 'text-red-500' : complianceState === 'passed' ? 'text-green-500' : 'text-gray-500'}">
              {complianceState === 'passed' ? 'verified' : complianceState === 'failed' ? 'gpp_bad' : 'policy'}
            </span>
          </div>
          <div class="flex-1">
            <p class="text-sm font-semibold text-gray-900">Compliance check</p>
            <p class="mt-0.5 text-xs text-gray-500">
              {#if complianceState === 'idle'}
                Run a check against SEC rules before you go live. Takes under a second.
              {:else if complianceState === 'running'}
                Checking your offering terms against 47 SEC rules…
              {:else if complianceState === 'passed'}
                All 47 checks passed. No issues found.
              {:else}
                1 issue found — review before going live.
              {/if}
            </p>
          </div>
          {#if complianceState === 'idle'}
            <Button semantic="neutral" label="Run check" on:click={runComplianceCheck} />
          {:else if complianceState === 'running'}
            <div class="flex items-center gap-2 text-xs text-gray-500">
              <div class="h-4 w-4 animate-spin rounded-full border-2 border-gray-200 border-t-indigo-500"></div>
              Running…
            </div>
          {:else if complianceState === 'passed'}
            <span class="material-symbols-outlined text-xl text-green-500">check_circle</span>
          {:else}
            <Button semantic="neutral" label="View issue" on:click={() => {}} />
          {/if}
        </div>
        {#if complianceState === 'failed'}
          <div class="mt-3 rounded-lg border border-red-200 bg-white px-3 py-2.5">
            <div class="flex items-start gap-2">
              <Badge semantic={BadgeColor.ERROR} label="SEC rule conflict" />
              <p class="text-xs text-gray-700">Offering perks — time-based perk conflicts with Reg CF rule (17 CFR § 227.204). Remove the time component or replace with a non-equity perk.</p>
            </div>
          </div>
        {/if}
      </div>

      <!-- What's blocking you -->
      <div class="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <div class="flex items-center gap-3">
          <span class="material-symbols-outlined text-xl text-amber-500">warning</span>
          <div class="flex-1">
            <h3 class="text-sm font-semibold text-amber-900">1 item needs your attention</h3>
            <p class="mt-0.5 text-xs text-amber-700">
              Complete this to keep your June 3 launch on track.
            </p>
          </div>
        </div>
        <div
          class="mt-3 flex items-center gap-3 rounded-lg border border-amber-200 bg-white px-3 py-2.5"
        >
          <Badge semantic={BadgeColor.WARNING} label="5 days stalled" />
          <span class="flex-1 text-sm text-gray-700">Intake form — in progress but no activity</span>
          <Button semantic="brand" label="Resume →" />
        </div>
      </div>

      <!-- Parallel task groups -->
      <div class="grid grid-cols-3 gap-5">
        {#each groups as group}
          <div class="space-y-3">
            <!-- Group header -->
            <div class="flex items-center gap-2">
              <div
                class="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-gray-100"
              >
                <Icon name={group.icon} size="16dp" />
              </div>
              <span class="text-sm font-semibold text-gray-900">{group.label}</span>
              <span class="ml-auto text-xs text-gray-400">{groupComplete(group)}/{group.tasks.length}</span>
            </div>

            <!-- Group progress -->
            <div class="h-1 overflow-hidden rounded-full bg-gray-100">
              <div
                class="h-full rounded-full bg-indigo-600"
                style="width: {group.tasks.length > 0
                  ? Math.round((groupComplete(group) / group.tasks.length) * 100)
                  : 0}%"
              ></div>
            </div>

            <!-- Task cards -->
            <div class="space-y-2">
              {#each group.tasks as task}
                <div
                  class="relative rounded-lg border bg-white p-3 transition-shadow hover:shadow-sm
                    {task.status === 'complete'
                    ? 'border-green-100 bg-green-50/40'
                    : task.daysStalled
                      ? 'border-amber-200 bg-amber-50/30'
                      : 'border-gray-100'}"
                >
                  {#if task.autoCompleted}
                    <div class="mb-2 rounded-md border border-green-200 bg-green-50 px-2.5 py-2">
                      <div class="flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-sm text-green-600">auto_awesome</span>
                        <span class="text-[10px] font-bold uppercase tracking-wider text-green-700">Automated — no action needed</span>
                      </div>
                      {#if task.provisionedItems}
                        <div class="mt-1.5 flex flex-wrap gap-1">
                          {#each task.provisionedItems as item}
                            <span class="rounded-full bg-green-100 px-2 py-0.5 text-[9px] font-medium text-green-700">{item}</span>
                          {/each}
                        </div>
                      {/if}
                    </div>
                  {/if}

                  <div class="flex items-start justify-between gap-1">
                    <p
                      class="flex-1 text-xs font-medium leading-snug {task.status === 'complete'
                        ? 'text-gray-400 line-through'
                        : 'text-gray-800'}"
                    >
                      {task.label}
                    </p>
                    <button
                      class="flex-shrink-0 text-gray-300 hover:text-gray-500"
                      on:mouseenter={() => (openTooltip = task.id)}
                      on:mouseleave={() => (openTooltip = null)}
                      aria-label="Help"
                    >
                      <span class="material-symbols-outlined text-base">help_outline</span>
                    </button>
                  </div>

                  <div class="mt-1.5 flex items-center gap-2">
                    <Badge semantic={statusColor(task.status)} label={statusLabel(task.status)} />
                    <span class="text-[10px] text-gray-400">{task.eta}</span>
                  </div>

                  {#if task.daysStalled}
                    <button
                      class="mt-1.5 flex items-center gap-1 text-xs font-medium text-amber-600 underline-offset-2 hover:underline"
                      on:click|stopPropagation={() => (cascadeActive = !cascadeActive)}
                    >
                      <span class="material-symbols-outlined text-sm leading-none">schedule</span>
                      Stalled {task.daysStalled} days — {cascadeActive ? 'hide' : 'see'} launch impact
                    </button>
                  {/if}

                  <!-- Tooltip -->
                  {#if openTooltip === task.id}
                    <div
                      class="absolute bottom-full right-0 z-30 mb-1 w-56 rounded-lg border border-gray-200 bg-white p-3 text-xs leading-relaxed text-gray-600 shadow-lg"
                    >
                      {task.helpText}
                    </div>
                  {/if}
                </div>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={7}
      screenTitle="Onboarding Launchpad"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
