<script lang="ts">
  import Card from 'Catalyst/components/Card/Card.svelte';
  import {onMount} from 'svelte';
  import {
    onboardingDashboardStore,
    type Plan,
  } from 'Store/company/onboardingDashboardStore';
  import OnboardingProgressPlanCard from './OnboardingProgressPlanCard.svelte';
  import OnboardingDocumentsSection from './OnboardingDocumentsSection.svelte';
  import Notifications from 'Components/Common/Notifications.svelte';

  export let companyId: string;

  const {
    plans,
    loading,
    error,
    expandedPlans: expandedPlansStore,
    documentCategories,
    canApproveDocuments,
    canViewDocuments,
    documentsLoading,
    documentsError,
  } = onboardingDashboardStore;

  $: plansValue = $plans;
  $: loadingValue = $loading;
  $: errorValue = $error;
  $: categoriesValue = $documentCategories;
  $: canApprove = $canApproveDocuments;
  $: canView = $canViewDocuments;
  $: documentsLoadingValue = $documentsLoading;
  $: documentsErrorValue = $documentsError;
  $: expandedPlans = $expandedPlansStore;

  onMount(() => {
    onboardingDashboardStore.fetchOnboardingPlans(companyId);
    onboardingDashboardStore.fetchDocumentCategories(companyId);
  });

  $: averageProgress =
    plansValue.length > 0
      ? Math.round(
          plansValue.reduce(
            (sum: number, plan: Plan) => sum + plan.progress_percent,
            0
          ) / plansValue.length
        )
      : 0;

  $: overallStatus = plansValue.some((p: Plan) => p.status === 'delayed')
    ? 'delayed'
    : plansValue.some((p: Plan) => p.status === 'at_risk')
      ? 'at_risk'
      : 'on_track';

  $: statusLabel =
    overallStatus === 'on_track'
      ? 'In Progress'
      : overallStatus === 'at_risk'
        ? 'At Risk'
        : 'Delayed';

  $: circumference = 2 * Math.PI * 18;
  $: offset = circumference - (averageProgress / 100) * circumference;
</script>

<div class="min-h-screen bg-gray-50 p-6">
  <div class="mx-auto w-full">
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
      <div class="space-y-6 rounded-2xl bg-white p-8 shadow-sm">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Onboarding</h1>
        </div>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div class="flex flex-col rounded-xl border border-gray-200 p-5">
            <h2 class="mb-4 text-lg font-bold text-gray-900 text-left">
              Overall Progress
            </h2>
            <div class="relative flex items-center justify-center">
              <svg class="h-28 w-28 -rotate-90 transform" viewBox="0 0 50 50">
                <circle
                  cx="25"
                  cy="25"
                  r="18"
                  fill="none"
                  stroke="#e5e7eb"
                  stroke-width="5"
                />
                <circle
                  cx="25"
                  cy="25"
                  r="18"
                  fill="none"
                  stroke="#0d9488"
                  stroke-width="5"
                  stroke-dasharray={circumference}
                  stroke-dashoffset={offset}
                  stroke-linecap="round"
                  class="transition-all duration-500"
                />
              </svg>
              <div class="absolute inset-0 flex items-center justify-center">
                <span class="text-lg font-bold text-gray-900">
                  {averageProgress}%
                </span>
              </div>
            </div>
            <p class="mt-3 text-center font-semibold text-gray-900">
              {statusLabel}
            </p>
          </div>

          <div class="rounded-xl border border-gray-200 p-6 lg:col-span-2">
            <h2 class="mb-4 text-lg font-bold text-gray-900">Active Plans</h2>
            <div class="space-y-6">
              {#each plansValue as plan (plan.plan_id)}
                <OnboardingProgressPlanCard
                  {plan}
                  isExpanded={expandedPlans[plan.plan_id] || false}
                />
              {/each}
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-gray-200 p-6">
          <h2 class="mb-4 text-lg font-bold text-gray-900">
            Diligence Documents
          </h2>
          {#if documentsLoadingValue}
            <p class="text-sm text-gray-500">Loading documents...</p>
          {:else if documentsErrorValue}
            <div class="rounded-lg bg-red-50 p-4">
              <p class="text-sm text-red-800">{documentsErrorValue}</p>
            </div>
          {:else}
            <OnboardingDocumentsSection
              categories={categoriesValue}
              {companyId}
              {canApprove}
              canViewDocuments={canView}
            />
          {/if}
        </div>
      </div>
    {/if}
  </div>

  <Notifications />
</div>
