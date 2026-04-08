<script lang="ts">
  import OnboardingPlanCard from 'Components/Companies/OnboardingDashboard/OnboardingPlanCard.svelte';
  import type {Plan} from 'Store/company/onboardingDashboardStore';

  export let plans: Plan[];
  export let expandedPlans: Record<string, boolean>;
</script>

<div class="space-y-4">
  <h2 class="text-lg font-semibold text-gray-900">Active Plans</h2>

  {#each plans as plan (plan.plan_id)}
    <OnboardingPlanCard
      {plan}
      isExpanded={expandedPlans[plan.plan_id] || false}
    />
  {/each}
</div>
