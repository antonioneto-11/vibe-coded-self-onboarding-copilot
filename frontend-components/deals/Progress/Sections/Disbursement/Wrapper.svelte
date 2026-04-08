<script lang="ts">
  import {onMount} from 'svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import TotalAmountRaised from 'Components/deals/Progress/Sections/Disbursement/TotalAmountRaised.svelte';
  import AvailableForDisbursement from 'Components/deals/Progress/Sections/Disbursement/AvailableForDisbursement.svelte';
  import {
    disbursementRequestProjectionStore,
    disbursementRequestStatusStore,
  } from 'Store/deals/progress/disbursementRequestsStore';
  import {dealId} from 'Store/deals/progress/progressStore';
  import DisbursementWarnings from 'Components/deals/Progress/Sections/Disbursement/DisbursementWarnings.svelte';
  import ToastNotification from 'Components/ToastNotification.svelte';

  onMount(async () => {
    await disbursementRequestProjectionStore.fetchProjection($dealId);
    await handleFetchWarnings();
  });

  const handleFetchWarnings = () => {
    return disbursementRequestStatusStore.fetchWarnings($dealId);
  };
</script>

<div class="disbursement-section" data-testid="disbursement-section">
  <CatalystApp>
    <DisbursementWarnings
      warnings={$disbursementRequestStatusStore?.warnings || []}
    />

    <div class="mb-4 flex w-full flex-col gap-4 md:flex-row">
      <div class="flex-1">
        <TotalAmountRaised />
      </div>
      <div class="flex-1">
        <AvailableForDisbursement fetchWarnings={handleFetchWarnings} />
      </div>
    </div>
    <ToastNotification />
  </CatalystApp>
</div>

<style lang="scss">
  .disbursement-section {
    width: 100%;
  }
</style>
