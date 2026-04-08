<script lang="ts">
  import Card from 'Catalyst/components/Card/Card.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {onboardingDashboardStore} from 'Store/company/onboardingDashboardStore';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let plans: any[];
  export let overallStatus: string;
  export let averageProgress: number;

  $: progressColor =
    overallStatus === 'on_track'
      ? '#16a34a'
      : overallStatus === 'at_risk'
        ? '#eab308'
        : '#dc2626';

  $: circumference = 2 * Math.PI * 90;
  $: offset = circumference - (averageProgress / 100) * circumference;
</script>

<div class="mb-6 flex items-center justify-between">
  <div>
    <h1 class="text-3xl font-bold text-gray-900">Onboarding Progress</h1>
    <p class="mt-1 text-sm text-gray-600">Track your onboarding journey</p>
  </div>
  <Button
    semantic="brand"
    label="View full project plan"
    trailingIcon="open_in_new"
    size="md"
    on:click={() => window.open('https://app.arrows.to/plans', '_blank')}
  />
</div>

<div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
  <Card>
    <div class="p-6">
      <h2 class="mb-6 text-xl font-semibold text-gray-900">Plans List</h2>
      <div class="space-y-3">
        {#each plans as plan (plan.plan_id)}
          <button
            class="group flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3 text-left transition-all hover:border-blue-300 hover:bg-blue-50 hover:shadow-sm"
            on:click={() =>
              onboardingDashboardStore.scrollToAndExpandPlan(plan.plan_id)}
          >
            <div class="flex-1">
              <p
                class="text-sm font-medium text-gray-900 group-hover:text-blue-700"
              >
                {plan.plan_name}
              </p>
              {#if plan.tasks.length > 0}
                <p class="mt-0.5 text-xs text-gray-600">
                  {plan.tasks[0].name}
                </p>
              {/if}
            </div>
            <div class="ml-4 flex items-center gap-2">
              <div class="w-16">
                <div class="h-1.5 rounded-full bg-gray-200">
                  <div
                    class="h-1.5 rounded-full transition-all"
                    class:bg-green-600={plan.status === 'on_track'}
                    class:bg-yellow-500={plan.status === 'at_risk'}
                    class:bg-red-600={plan.status === 'delayed'}
                    style="width: {plan.progress_percent}%"
                  />
                </div>
              </div>
              <span
                class="min-w-[2.5rem] text-right text-xs font-semibold text-gray-900"
              >
                {plan.progress_percent}%
              </span>
            </div>
          </button>
        {/each}
      </div>
    </div>
  </Card>

  <Card>
    <div class="p-6">
      <h2 class="mb-6 text-xl font-semibold text-gray-900">Overall Progress</h2>
      <div class="flex items-center justify-center">
        <div class="relative">
          <svg class="h-48 w-48 -rotate-90 transform" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="#e5e7eb"
              stroke-width="16"
            />
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke={progressColor}
              stroke-width="16"
              stroke-dasharray={circumference}
              stroke-dashoffset={offset}
              stroke-linecap="round"
              class="transition-all duration-500"
            />
          </svg>
          <div
            class="absolute inset-0 flex flex-col items-center justify-center"
          >
            <span class="text-4xl font-bold" style="color: {progressColor}">
              {averageProgress}%
            </span>
            <span class="mt-1 text-sm text-gray-600">Complete</span>
          </div>
        </div>
      </div>
    </div>
  </Card>
</div>
