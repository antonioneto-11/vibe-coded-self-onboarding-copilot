<script lang="ts">
  import {onMount} from 'svelte';
  import {Button} from 'Catalyst/components/Button';
  import Logotype from 'Catalyst/components/NavBrand/Logotype.svelte';

  let confettiActive = false;
  let showLogo = false;
  let showWelcome = false;
  let showSubtitle = false;
  let showGroups = false;

  onMount(() => {
    confettiActive = true;
    showLogo = true;
    setTimeout(() => (showWelcome = true), 800);
    setTimeout(() => (showSubtitle = true), 1400);
    setTimeout(() => (showGroups = true), 2200);
  });

  type Shape = 'square' | 'circle';
  type Particle = {
    tx: number;
    ty: number;
    r: number;
    color: string;
    size: number;
    shape: Shape;
    delay: number;
  };

  // PROTOTYPE ONLY — hardcoded confetti trajectories
  const particles: Particle[] = [
    {tx: -130, ty:  -95, r:  270, color: '#6366f1', size: 8, shape: 'square', delay:   0},
    {tx:  140, ty:  -80, r: -200, color: '#8b5cf6', size: 6, shape: 'circle', delay:  40},
    {tx:  -80, ty: -140, r:  320, color: '#f59e0b', size: 7, shape: 'square', delay:  80},
    {tx:   90, ty: -130, r: -150, color: '#10b981', size: 5, shape: 'circle', delay:  20},
    {tx: -160, ty:  -30, r:  180, color: '#f43f5e', size: 6, shape: 'square', delay:  60},
    {tx:  170, ty:  -20, r: -240, color: '#6366f1', size: 8, shape: 'circle', delay: 100},
    {tx:  -50, ty: -160, r:  300, color: '#8b5cf6', size: 5, shape: 'square', delay: 130},
    {tx:   60, ty: -150, r: -180, color: '#f59e0b', size: 9, shape: 'circle', delay:  70},
    {tx: -180, ty:   40, r:  210, color: '#10b981', size: 6, shape: 'square', delay:  30},
    {tx:  190, ty:   50, r: -130, color: '#f43f5e', size: 7, shape: 'circle', delay: 110},
    {tx: -120, ty:  100, r:  160, color: '#6366f1', size: 5, shape: 'square', delay:  90},
    {tx:  130, ty:   90, r: -290, color: '#8b5cf6', size: 8, shape: 'circle', delay:  50},
    {tx:  -30, ty:  170, r:  200, color: '#f59e0b', size: 6, shape: 'square', delay: 140},
    {tx:   40, ty:  160, r: -110, color: '#10b981', size: 7, shape: 'circle', delay:  15},
    {tx: -200, ty:  -60, r:  250, color: '#f43f5e', size: 5, shape: 'square', delay:  75},
    {tx:  210, ty:  -70, r: -170, color: '#6366f1', size: 9, shape: 'circle', delay:  55},
    {tx:  -70, ty:  190, r:  130, color: '#8b5cf6', size: 6, shape: 'square', delay: 120},
    {tx:   80, ty:  180, r: -220, color: '#f59e0b', size: 8, shape: 'circle', delay:  35},
    {tx: -150, ty: -110, r:  310, color: '#10b981', size: 5, shape: 'square', delay:  95},
    {tx:  160, ty: -100, r: -260, color: '#f43f5e', size: 7, shape: 'circle', delay:  65},
    {tx:   20, ty: -200, r:  140, color: '#6366f1', size: 6, shape: 'square', delay:  85},
    {tx:  -10, ty:  210, r: -190, color: '#8b5cf6', size: 9, shape: 'circle', delay:  45},
    {tx:  220, ty:   30, r:  280, color: '#f59e0b', size: 5, shape: 'square', delay: 105},
    {tx: -220, ty:   20, r: -140, color: '#10b981', size: 7, shape: 'circle', delay:  25},
    {tx:  100, ty:  200, r:  230, color: '#f43f5e', size: 6, shape: 'square', delay: 115},
    {tx: -100, ty: -200, r: -300, color: '#6366f1', size: 8, shape: 'circle', delay:  10},
    {tx:   50, ty: -220, r:  170, color: '#8b5cf6', size: 5, shape: 'square', delay: 135},
    {tx:  -50, ty:  220, r: -210, color: '#f59e0b', size: 7, shape: 'circle', delay:   5},
  ];

  type Group = {
    title: string;
    description: string;
    icon: string;
    steps: number;
    locked: boolean;
    path: string;
    group: 'company' | 'offering';
  };

  // PROTOTYPE ONLY — offering setup tiles are locked until company setup is complete
  const groups: Group[] = [
    {
      title: "Let's get started",
      description: 'Tell us about your company, your team, and upload your articles of incorporation.',
      icon: 'rocket_launch',
      steps: 3,
      locked: false,
      path: '/onboarding/new-customer/get-started',
      group: 'company',
    },
    {
      title: 'Due diligence',
      description: 'Upload your corporate and financial documents for BD review.',
      icon: 'find_in_page',
      steps: 1,
      locked: true,
      path: '/onboarding/new-customer/due-diligence',
      group: 'company',
    },
    {
      title: 'Set up your payment account',
      description: 'Connect your payout account so funds can flow on close day.',
      icon: 'account_balance',
      steps: 1,
      locked: true,
      path: '/onboarding/new-customer/payment',
      group: 'company',
    },
    {
      title: 'Configure your offering',
      description: 'Set your offering terms, upload your term sheet, and confirm structure.',
      icon: 'tune',
      steps: 1,
      locked: true,
      path: '/onboarding/new-customer/offering',
      group: 'offering',
    },
    {
      title: 'Creative & strategy',
      description: 'Set up your brand assets, landing page, and investor communications.',
      icon: 'palette',
      steps: 1,
      locked: true,
      path: '#',
      group: 'offering',
    },
    {
      title: 'Filings',
      description: 'Complete your BIP form and AI-assisted Form C draft.',
      icon: 'description',
      steps: 2,
      locked: true,
      path: '/onboarding/new-customer/bip',
      group: 'offering',
    },
    {
      title: 'Pre-launch',
      description: 'Test your portal end-to-end before going live to investors.',
      icon: 'checklist',
      steps: 1,
      locked: true,
      path: '/onboarding/new-customer/pre-launch',
      group: 'offering',
    },
  ];

  $: companyGroups  = groups.filter((g) => g.group === 'company');
  $: offeringGroups = groups.filter((g) => g.group === 'offering');
</script>

<div class="h-full overflow-auto bg-white">
  <div class="mx-auto max-w-4xl px-8 py-16">

    <!-- ── Hero ── -->
    <div class="relative mb-14 flex flex-col items-center text-center">

      <!-- Confetti burst -->
      {#if confettiActive}
        <div class="pointer-events-none absolute inset-0 flex items-start justify-center pt-10">
          {#each particles as p}
            <div
              class="confetti-particle {p.shape === 'circle' ? 'rounded-full' : 'rounded-sm'}"
              style="width:{p.size}px;height:{p.size}px;background-color:{p.color};--tx:{p.tx}px;--ty:{p.ty}px;--r:{p.r}deg;animation-delay:{p.delay}ms;"
            ></div>
          {/each}
        </div>
      {/if}

      <!-- Logotype -->
      <div
        class="mb-8 transition-all duration-700 ease-out {showLogo
          ? 'opacity-100 scale-100'
          : 'opacity-0 scale-90'}"
      >
        <Logotype width="318" height="68" />
      </div>

      <!-- Welcome heading -->
      <div
        class="transition-all duration-700 ease-out {showWelcome
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-3'}"
      >
        <h1 class="text-4xl font-bold tracking-tight text-gray-900">
          Welcome to DealMaker, Acme Corp.!
        </h1>
      </div>

      <!-- Tagline -->
      <div
        class="mt-3 transition-all duration-700 ease-out {showSubtitle
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-3'}"
      >
        <p class="text-lg font-semibold text-indigo-600">
          The Future Of Retail Capital. Raise Boldly.
        </p>
      </div>
    </div>

    <!-- ── Onboarding groups ── -->
    <div
      class="transition-all duration-700 ease-out {showGroups
        ? 'opacity-100 translate-y-0'
        : 'opacity-0 translate-y-5'}"
    >
      <p class="mb-8 text-center text-sm text-gray-400">
        Start by setting up your company profile, then configure your offering and prepare for launch.
      </p>

      <!-- ── Company Setup ── -->
      <div class="mb-6">
        <div class="mb-3 flex items-center gap-3">
          <span class="text-xs font-semibold uppercase tracking-wider text-gray-400">Company Setup</span>
          <div class="flex-1 border-t border-gray-100"></div>
        </div>
        <div class="grid grid-cols-3 gap-4">
          {#each companyGroups as group, i}
            <div
              class="relative flex flex-col rounded-xl border p-5 transition-all duration-500 ease-out {group.locked
                ? 'border-gray-300 bg-gray-50/60 opacity-55'
                : 'border-indigo-200 bg-indigo-50 shadow-sm'}"
              style="transition-delay:{i * 70}ms"
            >
              {#if group.locked}
                <div class="group/lock absolute right-3 top-3 cursor-default">
                  <span class="material-symbols-outlined text-sm text-gray-400">lock</span>
                  <div class="invisible group-hover/lock:visible pointer-events-none absolute bottom-full right-0 mb-1.5 whitespace-nowrap rounded bg-gray-800 px-2 py-1.5 text-xs text-white shadow-lg">
                    Complete "Let's get started" to unlock
                  </div>
                </div>
              {/if}

              <span class="material-symbols-outlined text-2xl {group.locked ? 'text-gray-400' : 'text-indigo-500'}">{group.icon}</span>
              <h3 class="mt-3 text-sm font-semibold {group.locked ? 'text-gray-500' : 'text-gray-900'}">{group.title}</h3>
              <p class="mt-1.5 flex-1 text-xs leading-relaxed {group.locked ? 'text-gray-400' : 'text-gray-600'}">{group.description}</p>
              <p class="mt-3 text-xs {group.locked ? 'text-gray-400' : 'text-indigo-500'}">
                {group.steps} {group.steps === 1 ? 'step' : 'steps'}
              </p>

              {#if !group.locked}
                <div class="mt-4">
                  <a href={group.path}>
                    <Button semantic="brand" label="Begin →" />
                  </a>
                </div>
              {/if}
            </div>
          {/each}
        </div>
      </div>

      <!-- ── Offering Setup ── -->
      <div>
        <div class="mb-3 flex items-center gap-3">
          <span class="text-xs font-semibold uppercase tracking-wider text-gray-400">Offering Setup</span>
          <div class="flex-1 border-t border-gray-100"></div>
        </div>
        <div class="grid grid-cols-4 gap-4">
          {#each offeringGroups as group, i}
            <div
              class="relative flex flex-col rounded-xl border p-5 transition-all duration-500 ease-out border-gray-300 bg-gray-50/60 opacity-55"
              style="transition-delay:{(companyGroups.length + i) * 70}ms"
            >
              <div class="group/lock absolute right-3 top-3 cursor-default">
                <span class="material-symbols-outlined text-sm text-gray-400">lock</span>
                <div class="invisible group-hover/lock:visible pointer-events-none absolute bottom-full right-0 mb-1.5 whitespace-nowrap rounded bg-gray-800 px-2 py-1.5 text-xs text-white shadow-lg">
                  Complete company setup to unlock
                </div>
              </div>

              <span class="material-symbols-outlined text-2xl text-gray-400">{group.icon}</span>
              <h3 class="mt-3 text-sm font-semibold text-gray-500">{group.title}</h3>
              <p class="mt-1.5 flex-1 text-xs leading-relaxed text-gray-400">{group.description}</p>
              <p class="mt-3 text-xs text-gray-400">
                {group.steps} {group.steps === 1 ? 'step' : 'steps'}
              </p>
            </div>
          {/each}
        </div>
      </div>

    </div>
  </div>
</div>

<style>
  @keyframes confetti-burst {
    0% {
      transform: translate(0, 0) rotate(0deg) scale(1);
      opacity: 1;
    }
    70% {
      opacity: 0.85;
    }
    100% {
      transform: translate(var(--tx), var(--ty)) rotate(var(--r)) scale(0.3);
      opacity: 0;
    }
  }

  .confetti-particle {
    position: absolute;
    animation: confetti-burst 2.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
  }
</style>
