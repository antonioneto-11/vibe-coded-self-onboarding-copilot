<script lang="ts">
  import {
    AddFilterButton,
    FilterBadges,
    Pagination,
    Search,
    TableContextProvider,
    BaseTable,
  } from 'Catalyst/components/Table/ContextComponents';
  import {Button} from 'Catalyst/components/Button';
  import {createInvestorsDatasource} from 'Utility/deals/investments/datasource';
  import {investorsColumnDefs} from 'Utility/deals/investors/columnDefs';
  import {getApplicableFilterDefs} from 'Utility/deals/investments/filterDefs';
  import {setQuery} from 'Utility/query';
  import {fetchDeal} from 'Utility/deals/fetchDeal';
  import {fetchDealFeatureFlags} from 'Utility/deals/dealFeatureFlags';
  import ActionsDropdown from './ActionsDropdown.svelte';
  import ExportMenuSection from './ExportMenuSection.svelte';
  import InviteInvestorsModal from './InviteInvestorsModal.svelte';
  import ExportsModal from './ExportsModal/ExportsModal.svelte';
  import ToastNotification from 'Components/ToastNotification.svelte';
  import BulkActionsBar from './BulkActionsBar.svelte';

  export let dealId: number;

  let showInviteModal = false;
  let showExportsModal = false;

  const STALE_TIME = 1000 * 60;

  const datasource = createInvestorsDatasource(dealId);

  $: dealQuery = setQuery(['deal', dealId], () => fetchDeal(dealId), {
    staleTime: STALE_TIME,
  });
  $: flagsQuery = setQuery(
    ['dealFeatureFlags', dealId],
    () => fetchDealFeatureFlags(dealId),
    {staleTime: STALE_TIME}
  );

  $: filterDefinitions = getApplicableFilterDefs({
    deal: $dealQuery.data,
    featureFlags: $flagsQuery.data,
  });

  $: isLoading = $dealQuery.isLoading || $flagsQuery.isLoading;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleRowClicked = (event: any) => {
    const investorId = event?.data?.id;
    if (!investorId) return;

    window.location.href = `/deals/${dealId}/investors/${investorId}`;
  };

  const handleOpenExportsModal = () => {
    showExportsModal = true;
  };
</script>

<div class="h-full min-h-0 flex flex-col gap-2 flex-1">
  {#if !isLoading}
    <TableContextProvider
      columnDefs={investorsColumnDefs}
      {datasource}
      disableRowSelection={false}
      multiRowSelection={true}
      disableSelectionOnRowClick={true}
      selectionColumnDef={{pinned: 'left'}}
      onRowClicked={handleRowClicked}
      pagination={true}
      paginationPageSize={20}
      {filterDefinitions}
      enableQueryParams={true}
      localStorageContextKey={`investors-table.deal.${dealId}`}
      getRowId={params => String(params.data.id)}
    >
      <div
        class="sticky top-0 z-10 flex flex-col gap-4 bg-[#FDFDFD] pb-2 shrink-0"
      >
        <div class="flex flex-row gap-2 items-center">
          <Search />
          <div class="ml-auto flex items-center gap-2">
            <Button
              label="Invite"
              on:click={() => (showInviteModal = true)}
              data-testid="invite-button"
            />
            <ActionsDropdown>
              <ExportMenuSection
                {dealId}
                onOpenExportsModal={handleOpenExportsModal}
              />
            </ActionsDropdown>
          </div>
        </div>
        <div class="flex flex-row items-center gap-2">
          <FilterBadges>
            <AddFilterButton />
          </FilterBadges>
          <div class="ml-auto">
            <Pagination />
          </div>
        </div>
        <BulkActionsBar {dealId} />
      </div>

      <div class="flex flex-1 min-h-0">
        <BaseTable />
      </div>

      <InviteInvestorsModal bind:open={showInviteModal} {dealId} />
    </TableContextProvider>
    <ToastNotification />
    <ExportsModal bind:open={showExportsModal} {dealId} />
  {/if}
</div>
