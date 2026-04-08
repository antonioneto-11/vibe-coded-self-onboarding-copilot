<script lang="ts">
  import Card from 'Catalyst/components/Card/Card.svelte';
  import Badge from 'Catalyst/components/Badge/Badge.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {slide} from 'svelte/transition';
  import type {IconProps} from 'Catalyst/components/Icon';
  import {
    onboardingDashboardStore,
    type Plan,
  } from 'Store/company/onboardingDashboardStore';

  export let plan: Plan;
  export let isExpanded: boolean;

  type StatusBadge = {
    semantic: 'success' | 'warning' | 'error';
    label: string;
    icon: IconProps['name'];
  };

  const STATUS_BADGES: Record<Plan['status'], StatusBadge> = {
    on_track: {semantic: 'success', label: 'On Track', icon: 'check_circle'},
    at_risk: {semantic: 'warning', label: 'At Risk', icon: 'warning'},
    delayed: {semantic: 'error', label: 'Delayed', icon: 'error'},
  };

  $: statusBadge = STATUS_BADGES[plan.status];
</script>

<Card>
  <div class="p-6" id="plan-{plan.plan_id}">
    <div class="space-y-4">
      <div class="flex w-full flex-col gap-4">
        <div class="flex items-start justify-between gap-4">
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900">
              {plan.plan_name}
            </h3>
            <div class="mt-2 flex items-center gap-2">
              <Badge
                semantic={statusBadge.semantic}
                label={statusBadge.label}
                leadingIcon
                customLeadingIconGlyph={statusBadge.icon}
                size="xs"
              />
              <span class="text-sm text-gray-600">
                {plan.progress_percent}% Complete
              </span>
            </div>
          </div>
          <Button
            semantic="brand"
            label="Continue: {plan.next_action.label}"
            trailingIcon="open_in_new"
            size="sm"
            on:click={() => window.open(plan.next_action.url, '_blank')}
          />
        </div>

        <div class="flex items-center gap-3">
          <div class="flex-1">
            <div class="h-3 rounded-full bg-gray-200">
              <div
                class="h-3 rounded-full transition-all"
                class:bg-green-600={plan.status === 'on_track'}
                class:bg-yellow-500={plan.status === 'at_risk'}
                class:bg-red-600={plan.status === 'delayed'}
                style="width: {plan.progress_percent}%"
              />
            </div>
          </div>
          <span class="min-w-[3rem] text-right text-lg font-bold text-gray-900">
            {plan.progress_percent}%
          </span>
        </div>

        <button
          class="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-left transition-colors hover:bg-gray-100"
          on:click={() =>
            onboardingDashboardStore.expandedPlans.toggle(plan.plan_id)}
        >
          <span class="text-sm font-medium text-gray-700">
            {isExpanded ? 'Hide Details' : 'View Details'}
          </span>
          <div
            class="transition-transform duration-300"
            style="transform: rotate({isExpanded ? '180deg' : '0deg'})"
          >
            <Icon name="expand_more" size="20dp" class="text-gray-600" />
          </div>
        </button>

        {#if isExpanded}
          <div
            class="space-y-4 overflow-hidden"
            transition:slide={{duration: 400, axis: 'y'}}
          >
            <div class="grid grid-cols-2 gap-4 rounded-lg bg-gray-50 p-4">
              <div>
                <p class="text-xs text-gray-600">Start Date</p>
                <p class="mt-1 text-sm font-medium text-gray-900">
                  {plan.start_date}
                </p>
              </div>
              <div>
                <p class="text-xs text-gray-600">Estimated Completion</p>
                <p class="mt-1 text-sm font-medium text-gray-900">
                  {plan.end_date_estimated}
                </p>
              </div>
            </div>

            {#if plan.tasks.length > 0}
              <div class="rounded-lg bg-blue-50 p-4">
                <p class="text-xs font-medium text-gray-700">Current Task</p>
                <p class="mt-1 text-sm text-gray-900">
                  {plan.tasks[0].name}
                </p>
                {#if plan.tasks[0].owner}
                  <p class="mt-1 text-xs text-gray-600">
                    Owner: {plan.tasks[0].owner}
                  </p>
                {/if}
                {#if plan.tasks[0].dueDate}
                  <p class="mt-1 text-xs text-gray-600">
                    Due: {plan.tasks[0].dueDate}
                  </p>
                {/if}
              </div>
            {/if}
          </div>
        {/if}
      </div>
    </div>
  </div></Card
>
