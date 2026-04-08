<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {slide} from 'svelte/transition';
  import {
    onboardingDashboardStore,
    type Plan,
  } from 'Store/company/onboardingDashboardStore';

  export let plan: Plan;
  export let isExpanded: boolean;

  $: statusLabel =
    plan.status === 'on_track'
      ? 'In Progress'
      : plan.status === 'at_risk'
        ? 'At Risk'
        : 'Delayed';
</script>

<div class="space-y-4" id="plan-{plan.plan_id}">
  <div class="flex items-center gap-3">
    <h3 class="text-lg font-bold text-gray-900">{plan.plan_name}</h3>
    <span
      class="rounded-full border border-gray-300 bg-gray-100 px-3 py-0.5 text-xs font-medium text-gray-700"
    >
      {statusLabel}
    </span>
  </div>

  <div>
    <div class="mb-1 flex items-center justify-between">
      <span class="text-sm font-medium text-teal-700">Progress</span>
      <span class="text-lg font-bold text-gray-900">
        {plan.progress_percent}%
      </span>
    </div>
    <div class="h-2 rounded-full bg-gray-200">
      <div
        class="h-2 rounded-full bg-teal-600 transition-all"
        style="width: {plan.progress_percent}%"
      />
    </div>
  </div>

  <div>
    <Button
      semantic="brand"
      label="Continue: {plan.next_action.label}"
      trailingIcon="arrow_forward"
      size="md"
      on:click={() => window.open(plan.next_action.url, '_blank')}
    />
  </div>

  <button
    class="flex items-center gap-1 text-sm font-medium text-teal-700 hover:text-teal-800"
    on:click={() => onboardingDashboardStore.expandedPlans.toggle(plan.plan_id)}
  >
    <div
      class="transition-transform duration-300"
      style="transform: rotate({isExpanded ? '180deg' : '0deg'})"
    >
      <Icon name="expand_more" size="20dp" />
    </div>
    {isExpanded ? 'Hide Details' : 'View Details'}
  </button>

  {#if isExpanded}
    <div
      class="space-y-3 overflow-hidden"
      transition:slide={{duration: 400, axis: 'y'}}
    >
      <div class="flex items-center justify-between">
        <span class="text-sm text-gray-500">Start Date</span>
        <span class="text-sm font-semibold text-gray-900">
          {plan.start_date}
        </span>
      </div>
      <div class="flex items-center justify-between">
        <span class="text-sm text-gray-500">Estimated Completion</span>
        <span class="text-sm font-semibold text-gray-900">
          {plan.end_date_estimated}
        </span>
      </div>
    </div>
  {/if}
</div>
