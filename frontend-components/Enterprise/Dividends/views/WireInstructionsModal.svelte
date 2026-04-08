<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import {SkeletonLoader} from 'Catalyst/components/SkeletonLoader';
  import {getWireInstructions as getWireInstructionsApi} from 'Utility/enterprises/dividends/api';
  import type {WireInstructions} from 'Utility/enterprises/dividends/types';
  import {setQuery, invalidateQuery} from 'Utility/query';
  import {alertStore} from 'Store/LocalAlertStore';

  export let open = false;
  export let companyId: number;
  export let roundId: number | undefined = undefined;
  export let onClose: () => void = () => {};
  export let fetchFn: (() => Promise<WireInstructions>) | undefined = undefined;

  export let retry: boolean | number | undefined = undefined;

  const resolveFetchFn = () =>
    fetchFn ?? (() => getWireInstructionsApi(companyId, roundId as number));

  $: wireQueryKey = [
    'dividendWireInstructions',
    String(companyId),
    String(roundId ?? 'setup'),
  ];

  $: wireQuery = setQuery(wireQueryKey, resolveFetchFn(), {
    enabled: open && !!companyId && (!!roundId || !!fetchFn),
    staleTime: 5 * 60 * 1000,
    ...(retry !== undefined ? {retry} : {}),
  });

  $: wireInstructions = $wireQuery.data;

  $: if ($wireQuery.isError) {
    console.error($wireQuery.error);
    alertStore.setError(
      $wireQuery.error instanceof Error
        ? $wireQuery.error
        : new Error('Failed to fetch wire instructions.')
    );
  }

  const handleRetry = () => {
    invalidateQuery(wireQueryKey);
  };

  const handleClose = () => {
    open = false;
    onClose();
  };
</script>

<Modal bind:open title="Funding Instructions" size="sm" on:close={handleClose}>
  <div slot="body" class="px-6 pb-6 pt-2">
    {#if $wireQuery.isFetching && !wireInstructions}
      <div class="flex flex-col gap-3">
        <SkeletonLoader />
        <SkeletonLoader />
        <SkeletonLoader />
        <SkeletonLoader />
      </div>
    {:else if $wireQuery.isError}
      <div class="flex flex-col gap-4">
        <p class="text-sm text-red-600 m-0">
          Unable to load wire instructions. Please try again.
        </p>
        <Button
          label="Try again"
          style="outlined"
          semantic="neutral"
          size="md"
          on:click={handleRetry}
          data-testid="wire-instructions-retry-btn"
        />
      </div>
    {:else if wireInstructions}
      <p class="text-sm text-neutral-600 m-0 mb-4">
        Use the following wire transfer details to fund your Treasury account.
      </p>
      <div class="flex flex-col gap-3">
        {#if wireInstructions.beneficiaryName}
          <div class="flex flex-col gap-1">
            <span
              class="text-xs font-medium text-neutral-500 uppercase tracking-wide"
              >Beneficiary Name</span
            >
            <span
              class="text-sm text-neutral-900"
              data-testid="wire-beneficiary-name"
              >{wireInstructions.beneficiaryName}</span
            >
          </div>
        {/if}
        {#if wireInstructions.beneficiaryAddress}
          <div class="flex flex-col gap-1">
            <span
              class="text-xs font-medium text-neutral-500 uppercase tracking-wide"
              >Beneficiary Address</span
            >
            <span
              class="text-sm text-neutral-900"
              data-testid="wire-beneficiary-address"
              >{wireInstructions.beneficiaryAddress}</span
            >
          </div>
        {/if}
        <div class="flex flex-col gap-1">
          <span
            class="text-xs font-medium text-neutral-500 uppercase tracking-wide"
            >Account Holder</span
          >
          <span class="text-sm text-neutral-900" data-testid="wire-holder-name"
            >{wireInstructions.holderName}</span
          >
        </div>
        <div class="flex flex-col gap-1">
          <span
            class="text-xs font-medium text-neutral-500 uppercase tracking-wide"
            >Bank Name</span
          >
          <span class="text-sm text-neutral-900" data-testid="wire-bank-name"
            >{wireInstructions.bankName}</span
          >
        </div>
        <div class="flex flex-col gap-1">
          <span
            class="text-xs font-medium text-neutral-500 uppercase tracking-wide"
            >Bank Address</span
          >
          <span class="text-sm text-neutral-900" data-testid="wire-bank-address"
            >{wireInstructions.bankAddress}</span
          >
        </div>
        <div class="flex flex-col gap-1">
          <span
            class="text-xs font-medium text-neutral-500 uppercase tracking-wide"
            >Routing Number</span
          >
          <span
            class="text-sm font-mono text-neutral-900"
            data-testid="wire-routing-number"
            >{wireInstructions.routingNumber}</span
          >
        </div>
        <div class="flex flex-col gap-1">
          <span
            class="text-xs font-medium text-neutral-500 uppercase tracking-wide"
            >Account Number</span
          >
          <span
            class="text-sm font-mono text-neutral-900"
            data-testid="wire-account-number"
            >{wireInstructions.accountNumber}</span
          >
        </div>
      </div>
    {/if}
  </div>

  <div slot="footer">
    <Button
      label="Close"
      style="outlined"
      semantic="neutral"
      size="md"
      on:click={handleClose}
    />
  </div>
</Modal>
