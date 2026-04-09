<script lang="ts">
  import {onMount} from 'svelte';
  import {get} from 'svelte/store';
  import {Button} from 'Catalyst/components/Button';
  import {hubAnimationPlayed, stripeConnectComplete, offeringConfigComplete, showCompanySpotlight} from '../../prototypeStore';

  let showHeader = false;
  let showSubtitle = false;
  let showTiles = false;
  let hideHeader = false;
  let confettiActive = false;
  let showCompleteBadge = false;

  onMount(() => {
    if (get(hubAnimationPlayed)) {
      hideHeader = true;
      showTiles = true;
      showCompleteBadge = true;
      return;
    }
    confettiActive = true;
    showHeader = true;
    setTimeout(() => (showSubtitle = true), 1100);
    setTimeout(() => (showTiles = true), 2000);
    setTimeout(() => (showCompleteBadge = true), 2600);
    setTimeout(() => {
      hideHeader = true;
      hubAnimationPlayed.set(true);
    }, 4000);
    // Nav slides in at 5000ms with a 1000ms transition — spotlight fires after both complete
    setTimeout(() => showCompanySpotlight.set(true), 6500);
  });

  // PROTOTYPE ONLY — lighter confetti than the welcome screen
  type Shape = 'square' | 'circle';
  type Particle = {tx: number; ty: number; r: number; color: string; size: number; shape: Shape; delay: number};

  const particles: Particle[] = [
    {tx:  -90, ty:  -70, r:  200, color: '#10b981', size: 7, shape: 'square', delay:   0},
    {tx:  100, ty:  -60, r: -160, color: '#6366f1', size: 5, shape: 'circle', delay:  40},
    {tx:  -50, ty: -110, r:  280, color: '#f59e0b', size: 6, shape: 'square', delay:  80},
    {tx:   70, ty: -100, r: -120, color: '#10b981', size: 4, shape: 'circle', delay:  20},
    {tx: -120, ty:  -20, r:  150, color: '#8b5cf6', size: 5, shape: 'square', delay:  60},
    {tx:  130, ty:  -15, r: -200, color: '#6366f1', size: 7, shape: 'circle', delay: 100},
    {tx:  -30, ty: -130, r:  240, color: '#f59e0b', size: 4, shape: 'square', delay: 130},
    {tx:   50, ty: -120, r: -150, color: '#10b981', size: 6, shape: 'circle', delay:  70},
    {tx: -140, ty:   30, r:  180, color: '#6366f1', size: 5, shape: 'square', delay:  30},
    {tx:  150, ty:   35, r: -100, color: '#8b5cf6', size: 6, shape: 'circle', delay: 110},
    {tx:  -80, ty:   80, r:  130, color: '#f59e0b', size: 4, shape: 'square', delay:  90},
    {tx:   90, ty:   70, r: -220, color: '#10b981', size: 7, shape: 'circle', delay:  50},
    {tx:  -20, ty:  130, r:  170, color: '#6366f1', size: 5, shape: 'square', delay: 140},
    {tx:   30, ty:  120, r:  -90, color: '#8b5cf6', size: 4, shape: 'circle', delay:  15},
    {tx: -160, ty:  -40, r:  210, color: '#f59e0b', size: 6, shape: 'square', delay:  75},
  ];

  // PROTOTYPE ONLY — mock launch stats
  const launchDate = 'June 3, 2026';
  const daysToLaunch = 57;

  type Group = {
    title: string;
    description: string;
    icon: string;
    progressLabel: string;
    complete: boolean;
    started: boolean;
    path: string;
    group: 'company' | 'offering';
    note?: string;
  };

  // Ordered so recommendedNextIndex (first incomplete) naturally falls to
  // "Configure your offering" immediately after Phase 1 completion.
  let groups: Group[] = [
    {
      title: "Let's get started",
      description: 'Company details, team contacts, and articles of incorporation.',
      icon: 'rocket_launch',
      progressLabel: '3 of 3 steps',
      complete: true,
      started: true,
      path: '/onboarding/new-customer/get-started',
      group: 'company',
    },
    {
      title: 'Configure your offering',
      description: 'Set your offering terms, upload your term sheet, and confirm structure.',
      icon: 'tune',
      progressLabel: '0 of 1 steps completed',
      complete: false,
      started: false,
      path: '/onboarding/new-customer/offering',
      group: 'offering',
    },
    {
      title: 'Offering documents',
      description: 'Financial statements, board resolution, term sheet, and deal-specific filings for BD review.',
      icon: 'find_in_page',
      progressLabel: '2 / 8 documents uploaded',
      complete: false,
      started: true,
      path: '/onboarding/new-customer/due-diligence?section=offering',
      group: 'offering',
    },
    {
      title: 'Set up your payment account',
      description: 'Connect your payout account so funds can flow on close day.',
      icon: 'account_balance',
      progressLabel: '0 of 1 steps completed',
      complete: false,
      started: false,
      path: '/onboarding/new-customer/payment',
      group: 'offering',
      note: 'Payment details will be stored at the company level and carried forward to future raises.',
    },
    {
      title: 'Creative & strategy',
      description: 'Set up your brand assets, landing page, and investor communications.',
      icon: 'palette',
      progressLabel: '0 of 1 steps completed',
      complete: false,
      started: false,
      path: '/onboarding/new-customer/creative-strategy',
      group: 'offering',
    },
    {
      title: 'Filings',
      description: 'Complete your BIP form and AI-assisted Form C draft.',
      icon: 'description',
      progressLabel: '0 of 2 steps completed',
      complete: false,
      started: false,
      path: '/onboarding/new-customer/bip',
      group: 'offering',
    },
    {
      title: 'Pre-launch',
      description: 'Test your portal end-to-end before going live to investors.',
      icon: 'checklist',
      progressLabel: '0 of 1 steps completed',
      complete: false,
      started: false,
      path: '/onboarding/new-customer/pre-launch',
      group: 'offering',
    },
  ];

  $: {
    const idx = groups.findIndex((g) => g.title === 'Set up your payment account');
    if (idx >= 0) groups[idx] = {...groups[idx], complete: $stripeConnectComplete};
    const cidx = groups.findIndex((g) => g.title === 'Configure your offering');
    if (cidx >= 0) groups[cidx] = {...groups[cidx], complete: $offeringConfigComplete};
    groups = [...groups];
  }

  $: companyGroups      = groups.filter((g) => g.group === 'company');
  $: offeringGroups     = groups.filter((g) => g.group === 'offering');
  $: companyAllComplete = companyGroups.length > 0 && companyGroups.every((g) => g.complete);

  $: completeSections = groups.filter((g) => g.complete).length;
  $: progressPct = Math.round((completeSections / groups.length) * 100);
  $: recommendedNextIndex = groups.findIndex((g) => !g.complete);
</script>

<div class="h-full overflow-auto bg-white">
  <div class="mx-auto max-w-4xl px-8 py-14">

    <!-- ── Thank you header ── -->
    <div class="relative flex flex-col items-center text-center transition-all duration-1000 ease-out {hideHeader ? 'mb-0 max-h-0 overflow-hidden opacity-0' : 'mb-12 max-h-64 opacity-100'}">

      <!-- Confetti burst -->
      {#if confettiActive}
        <div class="pointer-events-none absolute inset-0 flex items-start justify-center pt-6">
          {#each particles as p}
            <div
              class="confetti-particle {p.shape === 'circle' ? 'rounded-full' : 'rounded-sm'}"
              style="width:{p.size}px;height:{p.size}px;background-color:{p.color};--tx:{p.tx}px;--ty:{p.ty}px;--r:{p.r}deg;animation-delay:{p.delay}ms;"
            ></div>
          {/each}
        </div>
      {/if}

      <!-- Check icon -->
      <div
        class="mb-5 transition-all duration-1000 ease-out {showHeader
          ? 'opacity-100 scale-100'
          : 'opacity-0 scale-75'}"
      >
        <div class="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <span class="material-symbols-outlined text-3xl text-green-600">check_circle</span>
        </div>
      </div>

      <!-- Heading -->
      <div
        class="transition-all duration-1000 ease-out {showHeader
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-3'}"
      >
        <h1 class="text-3xl font-bold tracking-tight text-gray-900">
          Company setup complete.
        </h1>
      </div>

      <!-- Subtitle -->
      <div
        class="mt-3 transition-all duration-1000 ease-out {showSubtitle
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-3'}"
      >
        <p class="text-base text-gray-500">
          Let's configure your deal.
        </p>
      </div>
    </div>

    <!-- ── Hub tiles ── -->
    <div
      class="transition-all duration-1000 ease-out {showTiles
        ? 'opacity-100 translate-y-0'
        : 'opacity-0 translate-y-5'}"
    >

      <!-- Launch date + progress -->
      <div class="mb-8 flex items-center gap-6 rounded-xl border border-gray-200 bg-white px-6 py-4">
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-base text-gray-400">calendar_today</span>
          <span class="text-sm text-gray-500">Projected launch</span>
          <span class="text-sm font-semibold text-gray-900">{launchDate}</span>
          <span class="ml-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">{daysToLaunch} days</span>
        </div>
        <div class="flex flex-1 flex-col gap-1.5">
          <div class="flex items-center justify-between">
            <span class="text-xs text-gray-500">{progressPct}% complete</span>
            <span class="text-xs text-gray-400">{completeSections} of {groups.length} sections done</span>
          </div>
          <div class="h-2 overflow-hidden rounded-full bg-gray-100">
            <div class="h-full rounded-full bg-indigo-600 transition-all duration-700" style="width: {progressPct}%"></div>
          </div>
        </div>
      </div>

      <!-- ── Company Setup ── -->
      <div class="mb-6">
        <div class="mb-3 flex items-center gap-3">
          <span class="text-xs font-semibold uppercase tracking-wider text-gray-400">Company Setup</span>
          {#if companyAllComplete}
            <span class="flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700 transition-all duration-500 ease-out {showCompleteBadge ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}">
              <span class="material-symbols-outlined text-[10px] leading-none">check</span>
              Complete
            </span>
          {/if}
          <div class="flex-1 border-t border-gray-100"></div>
        </div>
        {#if !companyAllComplete}
        <div class="grid grid-cols-2 gap-4">
            {#each companyGroups as group, i}
              {@const flatIdx = groups.indexOf(group)}
              <div
                class="relative flex flex-col rounded-xl border p-5 shadow-sm transition-all duration-700 ease-out {group.complete ? 'border-green-200 bg-green-50/60' : 'border-indigo-200 bg-indigo-50'}"
                style="transition-delay:{i * 70}ms"
              >
                {#if flatIdx === recommendedNextIndex}
                  <div class="absolute right-0 top-0 flex items-center gap-1 rounded-bl-lg rounded-tr-xl px-2.5 py-1 text-[10px] font-semibold text-white" style="background-color: #29a197;">
                    <span class="material-symbols-outlined text-[10px] leading-none">arrow_circle_right</span>
                    Recommended next
                  </div>
                {/if}

                {#if group.complete}
                  <div class="absolute right-3 top-3">
                    <span class="material-symbols-outlined text-lg text-green-500">check_circle</span>
                  </div>
                {/if}

                <span class="material-symbols-outlined text-2xl text-indigo-500">{group.icon}</span>
                <h3 class="mt-3 text-sm font-semibold text-gray-900">{group.title}</h3>
                <p class="mt-1.5 flex-1 text-xs leading-relaxed text-gray-600">{group.description}</p>

                {#if !group.complete}
                  <p class="mt-3 text-xs text-indigo-500">{group.progressLabel}</p>
                {/if}
                {#if group.note}
                  <p class="mt-2 text-xs italic text-gray-400">{group.note}</p>
                {/if}

                <div class="mt-4 flex items-center gap-2">
                  {#if group.complete}
                    <a href={group.path}>
                      <Button style="outlined" semantic="neutral" label="Edit" />
                    </a>
                  {:else if group.started}
                    <a href={group.path}>
                      <Button semantic="brand" label="Continue →" />
                    </a>
                  {:else}
                    <a href={group.path}>
                      <Button semantic="brand" label="Begin →" />
                    </a>
                  {/if}
                </div>
              </div>
            {/each}
          </div>
        {/if}
      </div>

      <!-- ── Offering Setup ── -->
      <div>
        <div class="mb-3 flex items-center gap-3">
          <span class="text-xs font-semibold uppercase tracking-wider text-gray-400">Deal Setup</span>
          <div class="flex-1 border-t border-gray-100"></div>
        </div>

        <div class="grid grid-cols-3 gap-4">
          {#each offeringGroups as group, i}
            {@const flatIdx = groups.indexOf(group)}
            <div
              class="relative flex flex-col rounded-xl border p-5 shadow-sm transition-all duration-700 ease-out {group.complete ? 'border-green-200 bg-green-50/60' : 'border-indigo-200 bg-indigo-50'}"
              style="transition-delay:{(companyGroups.length + i) * 70}ms"
            >
              {#if flatIdx === recommendedNextIndex}
                <div class="absolute right-0 top-0 flex items-center gap-1 rounded-bl-lg rounded-tr-xl px-2.5 py-1 text-[10px] font-semibold text-white" style="background-color: #29a197;">
                  <span class="material-symbols-outlined text-[10px] leading-none">arrow_circle_right</span>
                  Recommended next
                </div>
              {/if}

              {#if group.complete}
                <div class="absolute right-3 top-3">
                  <span class="material-symbols-outlined text-lg text-green-500">check_circle</span>
                </div>
              {/if}

              <span class="material-symbols-outlined text-2xl text-indigo-500">{group.icon}</span>
              <h3 class="mt-3 text-sm font-semibold text-gray-900">{group.title}</h3>
              <p class="mt-1.5 flex-1 text-xs leading-relaxed text-gray-600">{group.description}</p>

              {#if !group.complete}
                <p class="mt-3 text-xs text-indigo-500">{group.progressLabel}</p>
              {/if}

              <div class="mt-4 flex items-center gap-2">
                {#if group.complete}
                  <a href={group.path}>
                    <Button style="outlined" semantic="neutral" label="Edit" />
                  </a>
                {:else if group.started}
                  <a href={group.path}>
                    <Button semantic="brand" label="Continue →" />
                  </a>
                {:else}
                  <a href={group.path}>
                    <Button semantic="brand" label="Begin →" />
                  </a>
                {/if}
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- Link to detailed launchpad -->
      <div class="mt-8 text-center">
        <a
          href="/onboarding/new-customer/launchpad"
          class="text-sm font-medium text-gray-400 underline-offset-2 hover:text-gray-600 hover:underline"
        >
          View detailed task breakdown →
        </a>
      </div>
    </div>

  </div>
</div>

<style>
  @keyframes confetti-burst {
    0%   { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
    70%  { opacity: 0.85; }
    100% { transform: translate(var(--tx), var(--ty)) rotate(var(--r)) scale(0.3); opacity: 0; }
  }

  .confetti-particle {
    position: absolute;
    animation: confetti-burst 2.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
  }
</style>
