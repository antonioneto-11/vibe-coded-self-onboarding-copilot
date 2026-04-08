<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {ConfirmationModal} from 'Catalyst/components/ConfirmationModal';
  import {SkeletonLoader} from 'Catalyst/components/SkeletonLoader';
  import RoundHeader from 'Components/Dividends/RoundHeader.svelte';
  import StatCards from 'Components/Dividends/StatCards.svelte';
  import DividendPaymentsTable from 'Components/Dividends/DividendPaymentsTable.svelte';
  import ToastNotification from 'Components/ToastNotification.svelte';
  import type {DividendRound} from 'Utility/enterprises/dividends/types';
  import {
    getDividendRound,
    getDividendPayments,
    activateDividendRound,
    cancelDividendRound,
  } from 'Utility/enterprises/dividends/api';
  import {setQuery, invalidateQuery} from 'Utility/query';
  import ImportCsvModal from './ImportCsvModal.svelte';
  import WireInstructionsModal from './WireInstructionsModal.svelte';
  import {alertStore} from 'Store/LocalAlertStore';

  export let companyId: number;
  export let roundId: number | undefined = undefined;
  export let round: DividendRound | undefined = undefined;
  export let onBack: () => void = () => {};
  export let onUpdated: () => void = () => {};

  $: resolvedRoundId = roundId ?? round?.id;

  let showImportModal = false;
  let showActivateConfirm = false;
  let showCancelConfirm = false;
  let showWireInstructions = false;
  let paymentsPage = 0;
  const paymentsPageSize = 25;

  $: roundQueryKey = [
    'dividendRound',
    String(companyId),
    String(resolvedRoundId),
  ];

  $: roundQuery = setQuery(
    roundQueryKey,
    () => getDividendRound(companyId, resolvedRoundId as number),
    {enabled: !!companyId && !!resolvedRoundId}
  );

  $: paymentsQuery = setQuery(
    [
      'dividendPayments',
      String(companyId),
      String(resolvedRoundId),
      String(paymentsPage),
      String(paymentsPageSize),
    ],
    () =>
      getDividendPayments(
        companyId,
        resolvedRoundId as number,
        paymentsPage,
        paymentsPageSize
      ),
    {enabled: !!companyId && !!resolvedRoundId, keepPreviousData: true}
  );

  $: currentRound = $roundQuery.data ?? round ?? null;
  $: payments = $paymentsQuery.data?.data ?? [];
  $: paymentsRowsCount = $paymentsQuery.data?.rowsCount ?? 0;

  $: if ($roundQuery.isError) {
    alertStore.setError(
      $roundQuery.error instanceof Error
        ? $roundQuery.error
        : new Error('Failed to load round.')
    );
  }

  $: if ($paymentsQuery.isError) {
    alertStore.setError(
      $paymentsQuery.error instanceof Error
        ? $paymentsQuery.error
        : new Error('Failed to load payments.')
    );
  }

  const handleActivate = async () => {
    showActivateConfirm = false;
    try {
      await activateDividendRound(companyId, resolvedRoundId as number);
      alertStore.setAlert({
        type: 'success',
        message: 'Round activated successfully.',
      });
      invalidateQuery(roundQueryKey);
      invalidateQuery(['dividendPayments']);
      invalidateQuery(['dividendRounds']);
      onUpdated();
    } catch (error) {
      alertStore.setError(
        error instanceof Error ? error : new Error('Failed to activate round.')
      );
    }
  };

  const handleCancel = async () => {
    showCancelConfirm = false;
    try {
      await cancelDividendRound(companyId, resolvedRoundId as number);
      alertStore.setAlert({type: 'success', message: 'Round cancelled.'});
      invalidateQuery(roundQueryKey);
      invalidateQuery(['dividendPayments']);
      invalidateQuery(['dividendRounds']);
      onUpdated();
    } catch (error) {
      alertStore.setError(
        error instanceof Error ? error : new Error('Failed to cancel round.')
      );
    }
  };

  const handleCsvImported = () => {
    showImportModal = false;
    invalidateQuery(roundQueryKey);
    invalidateQuery(['dividendPayments']);
    invalidateQuery(['dividendRounds']);
  };
</script>

<ToastNotification />

{#if $roundQuery.isLoading && !round}
  <div class="p-6">
    <SkeletonLoader />
    <SkeletonLoader class="mt-3" />
  </div>
{:else if currentRound}
  <div class="flex flex-col gap-6" data-testid="dividend-round-detail">
    <Button
      label="Back to Dividends"
      style="text"
      semantic="neutral"
      size="sm"
      leadingIcon="arrow_back"
      on:click={onBack}
    />

    <RoundHeader round={currentRound}>
      <svelte:fragment slot="actions">
        <Button
          label="View Funding Instructions"
          style="outlined"
          semantic="neutral"
          size="md"
          leadingIcon="account_balance"
          on:click={() => (showWireInstructions = true)}
          data-testid="view-wire-instructions-btn"
        />
        {#if currentRound.status === 'draft'}
          <Button
            label="Upload CSV"
            style="outlined"
            semantic="neutral"
            size="md"
            leadingIcon="upload_file"
            on:click={() => (showImportModal = true)}
            data-testid="upload-csv-btn"
          />
          <Button
            label="Activate Round"
            size="md"
            on:click={() => (showActivateConfirm = true)}
            data-testid="activate-round-btn"
          />
          <Button
            label="Cancel Round"
            style="outlined"
            semantic="error"
            size="md"
            on:click={() => (showCancelConfirm = true)}
          />
        {/if}
      </svelte:fragment>
    </RoundHeader>

    <StatCards round={currentRound} />

    <h3 class="text-lg font-semibold text-neutral-900 m-0">Payments</h3>
    <DividendPaymentsTable
      {payments}
      loading={$paymentsQuery.isLoading}
      page={paymentsPage}
      pageSize={paymentsPageSize}
      rowsCount={paymentsRowsCount}
      onPageChange={p => {
        paymentsPage = p;
      }}
    />

    <ImportCsvModal
      bind:open={showImportModal}
      {companyId}
      roundId={currentRound.id}
      onClose={() => (showImportModal = false)}
      onImported={handleCsvImported}
    />

    <ConfirmationModal
      open={showActivateConfirm}
      title="Activate Dividend Round"
      message="Are you sure you want to activate this round? Amounts will be frozen."
      confirmButtonLabel="Activate"
      onConfirm={handleActivate}
      onClose={() => (showActivateConfirm = false)}
    />

    <ConfirmationModal
      open={showCancelConfirm}
      title="Cancel Dividend Round"
      message="Are you sure you want to cancel this dividend round?"
      confirmButtonLabel="Cancel Round"
      onConfirm={handleCancel}
      onClose={() => (showCancelConfirm = false)}
    />

    <WireInstructionsModal
      bind:open={showWireInstructions}
      {companyId}
      roundId={currentRound.id}
      onClose={() => (showWireInstructions = false)}
    />
  </div>
{:else}
  <div class="p-6 text-center">
    <p class="text-neutral-500">Round not found.</p>
    <Button
      label="Back to Dividends"
      style="text"
      semantic="neutral"
      on:click={onBack}
    />
  </div>
{/if}
