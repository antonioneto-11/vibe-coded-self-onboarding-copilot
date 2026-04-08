<script lang="ts">
  import {onMount} from 'svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import Warning from 'Components/Warning.svelte';
  import ToggleCard from 'Components/deals/settings/InvestorAutomation/ToggleCard.svelte';
  import {getInvestorAutomationWarnings} from 'Utility/deals/settings/investor_automation/warning/get';
  import type {WarningResponse} from 'Types/warning';
  import {WarningType} from 'Types/warning';

  export let dealId: number;
  export let reviewAutomationEnabled: boolean;
  export let acceptanceAutomationEnabled: boolean;
  export let reviewAutomationAllowed: boolean;
  export let acceptanceAutomationAllowed: boolean;

  $: reviewFundingGoalsMet = false;
  $: acceptanceFundingGoalsMet = false;
  let warnings: WarningResponse = [];

  const investorAutomationAllowed =
    reviewAutomationAllowed || acceptanceAutomationAllowed;

  onMount(() => {
    if (investorAutomationAllowed) {
      getInvestorAutomationWarnings(dealId)
        .then(response => {
          warnings = response;
          reviewFundingGoalsMet = warnings.some(
            warning => warning.type === WarningType.REVIEW_FUNDING_GOALS_MET
          );
          acceptanceFundingGoalsMet = warnings.some(
            warning => warning.type === WarningType.ACCEPTANCE_FUNDING_GOALS_MET
          );
        })
        .catch(error => {
          console.error('Failed to fetch investor automation warnings:', error);
        });
    }
  });
</script>

<CatalystApp>
  {#if investorAutomationAllowed}
    <Warning {warnings} />
  {/if}

  <div class="flex flex-col sm:flex-row gap-2 mx-1">
    {#if reviewAutomationAllowed}
      <div class="w-1/2">
        <ToggleCard
          {dealId}
          {reviewAutomationEnabled}
          {reviewFundingGoalsMet}
          automationType="review"
        />
      </div>
    {/if}
    {#if acceptanceAutomationAllowed}
      <div class="w-1/2">
        <ToggleCard
          {dealId}
          {acceptanceAutomationEnabled}
          {acceptanceFundingGoalsMet}
          automationType="acceptance"
        />
      </div>
    {/if}
  </div>
</CatalystApp>
