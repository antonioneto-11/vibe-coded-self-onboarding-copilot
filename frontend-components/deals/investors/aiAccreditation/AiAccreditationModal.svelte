<script lang="ts">
  import {onDestroy} from 'svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import {fetchDeal} from 'Utility/deals/fetchDeal';
  import Notifications from 'Components/Common/Notifications.svelte';
  import {
    aiApprovalStates,
    accreditationDetails,
    DefaultAccreditationDetails,
    jobId,
    approvalId,
  } from 'Store/deals/investors/ai/InvestmentApprovalStore';
  import {
    stopPolling,
    checkExistingAnalysis,
  } from 'Utility/investors/ai/investmentApproval';
  import SuggestedSolutions from 'Components/deals/investors/aiAccreditation/SuggestedSolutions.svelte';
  import AccreditedActions from 'Components/deals/investors/aiAccreditation/AccreditedActions.svelte';
  import type {Deal} from 'Types/deals/deals';
  import JobStatus from 'Components/deals/investors/aiAccreditation/JobStatus.svelte';
  import ResponseBodyCard from 'Components/deals/investors/aiAccreditation/ResponseBodyCard.svelte';
  import RunEvaluationButton from 'Components/deals/investors/aiAccreditation/RunEvaluationButton.svelte';

  export let investor_id: string;
  export let deal_id: string;

  let dealInfo: Deal = null;

  const getDealInfo = async () => {
    try {
      const response = await fetchDeal(parseInt(deal_id));
      dealInfo = response;
    } catch (error) {
      console.error('Error getting deal info', error);
    }
  };

  const openModalHandler = async () => {
    $aiApprovalStates.openModal = true;
    if (!dealInfo) {
      await getDealInfo();
    }

    await checkExistingAnalysis(investor_id, deal_id);
  };

  const closeModalHandler = () => {
    $aiApprovalStates.openModal = false;
    stopPolling();
    $accreditationDetails = DefaultAccreditationDetails;
    jobId.set(null);
    approvalId.set(null);
    $aiApprovalStates.isGenerating = false;
  };

  onDestroy(() => {
    stopPolling();
  });
</script>

<Notifications />
<CatalystApp>
  <Button on:click={openModalHandler}>
    <Icon name="smart_toy" size="24dp" class="mr-2" />
    Assistance Document Extraction
  </Button>
  {#if $aiApprovalStates.openModal}
    <Modal
      on:close={closeModalHandler}
      open={$aiApprovalStates.openModal}
      title="Assistance Document Extraction"
    >
      <div slot="body">
        <div class="flex flex-col m-4">
          {#if !$aiApprovalStates.isGenerating}
            {#if !$aiApprovalStates.isResponseReady}
              <span class="text-sm text-gray-500 mb-4">
                Perform this action to approve the investor with AI. This will
                take a few minutes.
              </span>
              <RunEvaluationButton {deal_id} {investor_id} />
            {:else}
              <ResponseBodyCard {deal_id} {investor_id} />
              {#if $accreditationDetails.accredited}
                <AccreditedActions {deal_id} {investor_id} {dealInfo} />
              {:else}
                <SuggestedSolutions {deal_id} {investor_id} />
              {/if}
              <RunEvaluationButton
                {deal_id}
                {investor_id}
                text="Re-Run evaluation"
              />
            {/if}
          {:else}
            <JobStatus />
          {/if}
        </div>
      </div>
    </Modal>
  {/if}
</CatalystApp>
