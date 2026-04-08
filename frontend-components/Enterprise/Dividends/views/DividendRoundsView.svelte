<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {SelectInput} from 'Catalyst/components/SelectInput';
  import {SkeletonLoader} from 'Catalyst/components/SkeletonLoader';
  import ToastNotification from 'Components/ToastNotification.svelte';
  import DividendRoundsTable from 'Components/Dividends/DividendRoundsTable.svelte';
  import CreateDividendRoundModal from './CreateDividendRoundModal.svelte';
  import type {DividendRound} from 'Utility/enterprises/dividends/types';
  import {
    getDividendRounds,
    getCompanies,
  } from 'Utility/enterprises/dividends/api';
  import {alertStore} from 'Store/LocalAlertStore';
  import {setQuery, invalidateQuery} from 'Utility/query';

  export let onNavigateToRound: (round: DividendRound) => void = () => {};

  let selectedCompanyOption: {value: string; label: string} | null = null;
  let page = 0;
  const pageSize = 25;
  let showCreateModal = false;

  $: selectedCompanyId = selectedCompanyOption
    ? Number(selectedCompanyOption.value)
    : null;

  $: (selectedCompanyId, (page = 0));

  $: companiesQuery = setQuery(['companies'], () => getCompanies(), {
    staleTime: 1000 * 60,
  });

  $: if ($companiesQuery.data?.length && !selectedCompanyOption) {
    const first = $companiesQuery.data[0];
    selectedCompanyOption = {value: String(first.id), label: first.name};
  }

  $: companyOptions = ($companiesQuery.data ?? []).map(c => ({
    value: String(c.id),
    label: c.name,
  }));

  $: roundsQuery = setQuery(
    ['dividendRounds', selectedCompanyId, page, pageSize],
    () => getDividendRounds(selectedCompanyId ?? 0, page, pageSize),
    {enabled: !!selectedCompanyId, keepPreviousData: true}
  );

  $: roundsRaw = $roundsQuery.data?.data;
  $: rounds = Array.isArray(roundsRaw) ? roundsRaw : [];
  $: rowsCount = $roundsQuery.data?.rowsCount ?? 0;
  $: dividendsEnabled =
    $roundsQuery.isSuccess ||
    ($roundsQuery.isError === false && rounds.length > 0);

  $: if ($roundsQuery.isError) {
    alertStore.setError(
      $roundsQuery.error instanceof Error
        ? $roundsQuery.error
        : new Error('Failed to load dividend rounds')
    );
  }

  $: if ($companiesQuery.isError) {
    alertStore.setError(
      $companiesQuery.error instanceof Error
        ? $companiesQuery.error
        : new Error('Failed to load companies.')
    );
  }

  const handleRoundCreated = () => {
    showCreateModal = false;
    invalidateQuery(['dividendRounds']);
  };

  const handlePageChange = (newPage: number) => {
    page = newPage;
  };
</script>

<ToastNotification />
<div class="flex h-full flex-col gap-6" data-testid="dividends-container">
  <div class="flex justify-between items-start">
    <div>
      <h1
        class="text-[1.875rem] font-medium leading-tight text-neutral-900 m-0"
      >
        Dividends
      </h1>
      <p class="text-base text-neutral-500 mt-1 mb-0">
        Manage dividend rounds and payments for your companies.
      </p>
    </div>
    <Button
      label="New Dividend Round"
      size="md"
      leadingIcon="add"
      disabled={!selectedCompanyId || !dividendsEnabled}
      on:click={() => (showCreateModal = true)}
      data-testid="new-round-btn"
    />
  </div>

  <div class="max-w-sm">
    {#if $companiesQuery.isLoading}
      <SkeletonLoader />
    {:else}
      <SelectInput
        id="company-filter"
        name="company-filter"
        labelText="Company"
        placeholder="Select a company"
        options={companyOptions}
        bind:value={selectedCompanyOption}
        data-testid="company-filter-select"
      />
    {/if}
  </div>

  {#if selectedCompanyId}
    <DividendRoundsTable
      {rounds}
      loading={$roundsQuery.isPending}
      {page}
      {pageSize}
      {rowsCount}
      onSelect={onNavigateToRound}
      onPageChange={handlePageChange}
    />
  {:else if !$companiesQuery.isLoading}
    <div class="flex flex-col items-center py-12 text-center">
      <p class="text-base font-medium text-neutral-900 mb-1">
        Select a company
      </p>
      <p class="text-sm text-neutral-500 m-0">
        Choose a company above to view its dividend rounds.
      </p>
    </div>
  {/if}

  {#if selectedCompanyId}
    <CreateDividendRoundModal
      bind:open={showCreateModal}
      companyId={selectedCompanyId}
      companyName={selectedCompanyOption?.label ?? ''}
      onClose={() => (showCreateModal = false)}
      onCreated={handleRoundCreated}
    />
  {/if}
</div>
