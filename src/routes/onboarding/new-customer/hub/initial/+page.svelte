<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {stripeConnectComplete} from '../../../prototypeStore';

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

  let groups: Group[] = [
    {
      title: "Let's get started",
      description: 'Company details, team contacts, and articles of incorporation.',
      icon: 'rocket_launch',
      progressLabel: '0 of 3 steps completed',
      complete: false,
      started: false,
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
    groups = [...groups];
  }

  $: companyGroups  = groups.filter((g) => g.group === 'company');
  $: offeringGroups = groups.filter((g) => g.group === 'offering');

  $: completeSections = groups.filter((g) => g.complete).length;
  $: progressPct = Math.round((completeSections / groups.length) * 100);
  $: recommendedNextIndex = groups.findIndex((g) => !g.complete);
</script>

<div class="h-full overflow-auto bg-white">
  <div class="mx-auto max-w-4xl px-8 py-14">

    <!-- ── Hub tiles ── -->
    <div>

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
          <div class="flex-1 border-t border-gray-100"></div>
        </div>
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
      </div>

      <!-- ── Offering Setup ── -->
      <div>
        <div class="mb-3 flex items-center gap-3">
          <span class="text-xs font-semibold uppercase tracking-wider text-gray-400">Deal Setup</span>
          <div class="flex-1 border-t border-gray-100"></div>
        </div>

        <div class="grid grid-cols-3 gap-4">
          {#each offeringGroups as group, i}
            <div
              class="relative flex flex-col rounded-xl border border-gray-200 bg-gray-50 p-5 shadow-sm opacity-60"
              style="transition-delay:{(companyGroups.length + i) * 70}ms"
            >
              <div class="absolute right-3 top-3">
                <span class="material-symbols-outlined text-base text-gray-400">lock</span>
              </div>

              <span class="material-symbols-outlined text-2xl text-gray-400">{group.icon}</span>
              <h3 class="mt-3 text-sm font-semibold text-gray-400">{group.title}</h3>
              <p class="mt-1.5 flex-1 text-xs leading-relaxed text-gray-400">{group.description}</p>

              <div class="mt-4">
                <Button style="outlined" semantic="neutral" label="Locked" disabled />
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
