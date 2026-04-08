<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Card} from 'Catalyst/components/Card';
  import {Switch} from 'Catalyst/components/Switch';
  import AutomationConfirmationModal from 'Components/deals/settings/InvestorAutomation/AutomationConfirmationModal.svelte';
  import {patchInvestorAutomation} from 'Utility/deals/settings/investor_automation/patch';
  import {getReviewEligibleInvestors} from 'Utility/deals/settings/review_automation/get';
  import {onMount} from 'svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import {getAcceptanceEligibleInvestors} from 'Utility/deals/settings/acceptance_automation/get';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let reviewAutomationEnabled: boolean = false;
  export let acceptanceAutomationEnabled: boolean = false;
  export let reviewFundingGoalsMet: boolean = false;
  export let acceptanceFundingGoalsMet: boolean = false;
  export let dealId: number;
  export let automationType: 'review' | 'acceptance';

  const isReviewCard = automationType === 'review';
  const cardTitle = isReviewCard ? 'Ready for review' : 'Ready for acceptance';

  $: toggleDisabled = isReviewCard
    ? reviewFundingGoalsMet
    : acceptanceFundingGoalsMet;

  $: switchValue = isReviewCard
    ? reviewAutomationEnabled
    : acceptanceAutomationEnabled;
  let showModal = false;
  let modalType: 'enable' | 'disable' = 'enable';

  const handleSwitchChange = (event?: Event) => {
    if (toggleDisabled) return;

    event?.preventDefault();
    event?.stopPropagation();

    modalType = switchValue ? 'disable' : 'enable';
    showModal = true;
  };

  const handleModalCancel = () => {
    switchValue = isReviewCard
      ? reviewAutomationEnabled
      : acceptanceAutomationEnabled;
    showModal = false;
  };

  const handleModalConfirm = async () => {
    const originalValue = isReviewCard
      ? reviewAutomationEnabled
      : acceptanceAutomationEnabled;
    const newValue = modalType === 'enable';

    try {
      await patchInvestorAutomation(dealId, automationType, newValue);
      if (isReviewCard) {
        reviewAutomationEnabled = newValue;
        switchValue = reviewAutomationEnabled;
      } else {
        acceptanceAutomationEnabled = newValue;
        switchValue = acceptanceAutomationEnabled;
      }
    } catch (error) {
      console.error(error);
      switchValue = originalValue;
    } finally {
      showModal = false;
    }
  };

  let eligibleInvestorsCount = 0;
  let isLoading = true;

  const getEligibleInvestorsCount = async () => {
    try {
      isLoading = true;
      if (isReviewCard) {
        const response = await getReviewEligibleInvestors(dealId);
        eligibleInvestorsCount = response.eligibleInvestorsReviewCount;
      } else {
        const response = await getAcceptanceEligibleInvestors(dealId);
        eligibleInvestorsCount = response.eligibleInvestorsCount;
      }
    } catch (err) {
      const errorMessage = 'Failed to fetch eligible investors';
      console.error(errorMessage, err);
      alertStore.setAlert({
        type: 'danger',
        message: errorMessage,
      });
    } finally {
      isLoading = false;
    }
  };

  onMount(() => {
    getEligibleInvestorsCount();
  });
</script>

<CatalystApp>
  <div
    class="mt-1 mb-4 w-full"
    data-testid={`${automationType}-automation-toggle`}
  >
    <Card fullWidthContent={true} class="px-4 py-3 w-full">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-semibold text-[var(--palettes-slate-blue-700)]">
          {cardTitle}
        </h3>
        <div
          class="flex items-center gap-2"
          use:accessibilityClick={handleSwitchChange}
        >
          <Switch
            name={`${automationType}-automation`}
            size="20dp"
            bind:checked={switchValue}
            on:change={handleSwitchChange}
            disabled={toggleDisabled}
          />
          <span class="text-xs text-primary">Automate</span>
        </div>
      </div>
      <div class="mt-2">
        <span
          class="text-lg font-medium text-gray-700"
          data-testid={`eligible-investors-count-${automationType}`}
        >
          {#if isLoading}
            <span class="animate-pulse">Loading...</span>
          {:else}
            {eligibleInvestorsCount}
            {eligibleInvestorsCount === 1 ? 'investor' : 'investors'}
          {/if}
        </span>
      </div>
    </Card>
  </div>

  <AutomationConfirmationModal
    bind:open={showModal}
    {modalType}
    onCancel={handleModalCancel}
    onConfirm={handleModalConfirm}
    {automationType}
  />
</CatalystApp>
