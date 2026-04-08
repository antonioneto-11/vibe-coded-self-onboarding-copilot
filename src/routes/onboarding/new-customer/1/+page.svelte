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
    daysStalled?: number;
    cascadeDays?: number;
  };

  type Group = {
    id: string;
    label: string;
    icon: IconProps['name'];
    complete: number;
    total: number;
    tasks: Task[];
  };

  const groups: Group[] = [
    {
      id: 'setup',
      label: 'Company Setup & Intake',
      icon: 'apartment',
      complete: 1,
      total: 4,
      tasks: [
        {
          id: 'portal',
          label: 'Portal shell created',
          status: 'complete',
          eta: 'Auto-completed',
          helpText:
            'Your portal was automatically created when intake was submitted. BD was auto-assigned as admin and default settings were pre-configured. No manual action was required.',
          autoCompleted: true,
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
      complete: 0,
      total: 4,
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
      complete: 0,
      total: 3,
      tasks: [
        {
          id: 'deal-page',
          label: 'Deal page design',
          status: 'in_progress',
          eta: '~2 hours (MarServ)',
          helpText:
            "Your investor-facing deal page is being built by the Marketing Services team. You'll review and approve before launch.",
        },
        {
          id: 'emails',
          label: 'Investor email setup',
          status: 'in_progress',
          eta: '~1 hour',
          helpText:
            'Configure invitation, reminder, and confirmation email templates. Can be personalised with your brand.',
        },
        {
          id: 'strategy',
          label: 'Marketing strategy',
          status: 'not_started',
          eta: '~1 hour',
          helpText:
            'Define your investor outreach strategy with your Account Manager — channel selection and initial investor list.',
        },
      ],
    },
  ];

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
          <span class="text-sm font-medium text-gray-700">32% complete</span>
          <span class="text-xs text-gray-400">~38 days remaining on current pace</span>
        </div>
        <div class="h-2.5 overflow-hidden rounded-full bg-gray-100">
          <div class="h-full w-[32%] rounded-full bg-indigo-600 transition-all"></div>
        </div>
      </div>
    </div>

    <div class="p-8 space-y-6">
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
              <span class="ml-auto text-xs text-gray-400">{group.complete}/{group.total}</span>
            </div>

            <!-- Group progress -->
            <div class="h-1 overflow-hidden rounded-full bg-gray-100">
              <div
                class="h-full rounded-full bg-indigo-600"
                style="width: {group.total > 0
                  ? Math.round((group.complete / group.total) * 100)
                  : 0}%"
              ></div>
            </div>

            <!-- Task cards -->
            <div class="space-y-2">
              {#each group.tasks as task}
                <!-- svelte-ignore a11y-no-static-element-interactions -->
                <div
                  class="relative rounded-lg border bg-white p-3 transition-shadow hover:shadow-sm
                    {task.status === 'complete'
                    ? 'border-green-100 bg-green-50/40'
                    : task.daysStalled
                      ? 'border-amber-200 bg-amber-50/30'
                      : 'border-gray-100'}"
                  on:mouseenter={() => {
                    if (task.cascadeDays) cascadeActive = true;
                  }}
                  on:mouseleave={() => {
                    cascadeActive = false;
                  }}
                >
                  {#if task.autoCompleted}
                    <div
                      class="mb-1.5 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400"
                    >
                      <span class="material-symbols-outlined text-sm text-green-500"
                        >auto_awesome</span
                      >
                      Auto-completed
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
                    <p class="mt-1 text-[10px] text-amber-600">
                      ↳ Stalled {task.daysStalled} days · hover to see launch impact
                    </p>
                  {/if}

                  <!-- Tooltip -->
                  {#if openTooltip === task.id}
                    <div
                      class="absolute right-0 top-full z-30 mt-1 w-56 rounded-lg border border-gray-200 bg-white p-3 text-xs leading-relaxed text-gray-600 shadow-lg"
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
      screenNum={1}
      screenTitle="Onboarding Launchpad"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
