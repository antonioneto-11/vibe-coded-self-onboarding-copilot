<script lang="ts">
  import Card from 'Catalyst/components/Card/Card.svelte';
  import {onMount} from 'svelte';
  import {onboardingDashboardStore} from 'Store/company/onboardingDashboardStore';
  import OnboardingSummary from 'Components/Companies/OnboardingDashboard/OnboardingSummary.svelte';
  import OnboardingPlanList from 'Components/Companies/OnboardingDashboard/OnboardingPlanList.svelte';

  export let companyId: string;

  const {
    plans,
    loading,
    error,
    expandedPlans: expandedPlansStore,
  } = onboardingDashboardStore;

  $: plansValue = $plans;
  $: loadingValue = $loading;
  $: errorValue = $error;
  let expandedPlans: Record<string, boolean> = {};
  expandedPlansStore.subscribe(value => (expandedPlans = value));

  onMount(() => {
    onboardingDashboardStore.fetchOnboardingPlans(companyId);
  });

  $: plansWithProgress = plansValue.map(plan => plan);
  $: averageProgress =
    plansValue.length > 0
      ? Math.round(
          plansValue.reduce((sum, plan) => sum + plan.progress_percent, 0) /
            plansValue.length
        )
      : 0;
  $: overallStatus = plansValue.some(p => p.status === 'delayed')
    ? 'delayed'
    : plansValue.some(p => p.status === 'at_risk')
      ? 'at_risk'
      : 'on_track';
</script>

<div class="min-h-screen bg-gray-50 p-6">
  <div class="mx-auto max-w-7xl space-y-6">
    {#if loadingValue}
      <Card>
        <div class="p-8 text-center">
          <p class="text-gray-600">Loading onboarding plans...</p>
        </div>
      </Card>
    {:else if errorValue}
      <Card>
        <div class="p-8">
          <div class="rounded-lg bg-red-50 p-4">
            <p class="text-red-800">{errorValue}</p>
          </div>
        </div>
      </Card>
    {:else if plansValue.length === 0}
      <Card>
        <div class="p-8 text-center">
          <p class="text-gray-600">No active onboarding plans found.</p>
        </div>
      </Card>
    {:else}
      <OnboardingSummary plans={plansValue} {overallStatus} {averageProgress} />

      <OnboardingPlanList plans={plansWithProgress} {expandedPlans} />
    {/if}
  </div>
</div>
