<script lang="ts">
  import Table, {
    Search,
    Sort,
    Pagination,
  } from 'Components/Common/DataTable/Table.svelte';
  import {
    bulkAddMembersToOffering,
    bulkCreateReservations,
    getShareholdersStore,
    membersFilterStore,
    shareholdersStore,
  } from 'Store/engage/issuer/ShareholdersStore';
  import type {Rows} from 'Store/engage/issuer/ShareholdersStore';
  import AddMembers from 'Components/Company/Members/AddMember/AddMembers.svelte';
  import {onMount} from 'svelte';
  import PageSize from 'Components/Common/DataTable/PageSize.svelte';
  import {sortString} from 'Components/Common/DataTable/utility';
  import ThreeDotsDropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import type {Sorting} from 'Store/common/tablesStore';
  import ArrangeColumns from 'Components/Company/Members/CustomOptions/ArrangeColumns.svelte';
  import type {Columns} from 'Store/common/ColumnArrangementStore';
  import DynamicTableContent from './TableContent/DynamicTableContent.svelte';
  import MemberTitle from 'Components/Company/Members/TableContent/MemberTitle.svelte';
  import AdvancedFilters from 'Components/Common/AdvancedFilters/AdvancedFilters.svelte';
  import AdvancedFiltersButton from 'Components/Common/AdvancedFilters/Button.svelte';
  import {advancedFiltersStore} from 'Store/common/AdvancedFiltersStore';
  import CheckboxHeader from 'Components/Common/DataTable/CheckboxHeader.svelte';
  import {addItemsPage, removeItemsPage} from 'Utility/datatable/datatable';
  import {columnsArrangementStore} from 'Store/common/ColumnArrangementStore';
  import MemberActions from 'Components/Company/Members/MemberActions.svelte';
  import {sanitize} from 'Utility/commons/sanitize';
  import {companyFlags, type CompanyParams} from 'Store/companiesStore';
  import FreemiumModal from 'Components/Company/Common/FreemiumModal.svelte';
  import {currentCompany} from 'Store/companiesStore';
  import {newStyleStore} from 'Store/newStyleStore';
  import {bulkActionsUtility} from 'Utility/companies/engage/ActionButtonUtilities';
  import {ALLOWED_IMPORT_TYPES} from 'Store/engage/issuer/CompanyStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {IconButton as Button} from 'Catalyst/components/IconButton';
  import {Menu} from 'Catalyst/components/Menu';
  import {MenuItemDefault} from 'Catalyst/components/MenuItemDefault';
  import {alerts} from 'Store/globalStore';
  import {
    openLink,
    fetchUrl,
  } from 'Utility/companies/members/shareholderLedger';
  import TrafficFunnelPopup from 'Components/Ttw/ReservationCampaigns/TrafficFunnelPopup.svelte';
  import EntityFilterAlert from 'Components/Company/Common/EntityFilterAlert.svelte';

  export let companyParams: CompanyParams = null;
  export let showFunnelTrafficTtw: boolean = null;
  export let isUnifiedIssuerNavFlagEnabled = false;

  if (companyParams) {
    companyFlags.set(companyParams.flags);
    currentCompany.set(companyParams.currentCompany);
  }

  let rows: Array<Rows> = [];
  let page: number = 0;
  let pageSize: number = 50;
  let loading: boolean = true;
  let rowsCount: number = 0;
  let text: string = '';
  const pageSizes: number[] = [10, 20, 50];
  let sorting: {key: string; dir: string} = {
    key: 'id',
    dir: 'desc',
  };
  let isOpen: boolean = false;
  let columns: Columns[] = [];
  let isFiltersOpen: boolean = false;
  let isCheckboxHeaderActive: boolean = false;
  let freemium: boolean = true;
  let maxNumberOfMembers: number;

  $: {
    columns = $columnsArrangementStore;
  }

  onMount(async () => {
    loading = true;
    newStyleStore.set(isUnifiedIssuerNavFlagEnabled);
    await load(page);
    freemium = $companyFlags.freemium;
    maxNumberOfMembers = $currentCompany.maxNumberOfMembers;
    loading = false;
    membersFilterStore.reset();
  });

  const load = async (_page: number): Promise<void> => {
    loading = true;
    if ($advancedFiltersStore.length > 0) {
      await getShareholdersStore.getFilteredMembers(
        $advancedFiltersStore,
        _page,
        pageSize,
        sorting.key,
        sorting.dir
      );
    } else {
      await getShareholdersStore.getShareholders(
        _page,
        pageSize,
        text,
        sorting.key,
        sorting.dir
      );
    }
    loading = false;
  };

  const onSearch = async (event: CustomEvent): Promise<void> => {
    text = sanitize(event.detail.text);
    await load(page);
    page = 0;
  };

  const onPageChange = (event: CustomEvent): void => {
    load(event.detail.page);
    page = event.detail.page;
  };

  const onSort = async (event: CustomEvent): Promise<void> => {
    sorting = {dir: event.detail.dir, key: event.detail.key};
    page = 0;
    await load(page);
  };

  const onSortString = (event: Sorting) => {
    event.detail.rows = sortString(
      event.detail.rows,
      event.detail.dir,
      event.detail.key
    );
  };

  const openArrangeColumns = (): void => {
    isOpen = true;
  };

  const addCurrentMemberPage = () => {
    const rowsIds = rows.map(item => ({
      id: item.id,
      guest_enabled: item.guest_enabled,
    }));
    addItemsPage(rowsIds, membersFilterStore);
  };

  const removeCurrentMemberPage = () => {
    const rowsIds = rows.map(item => ({
      id: item.id,
      guest_enabled: item.guest_enabled,
    }));
    removeItemsPage(rowsIds, membersFilterStore);
  };

  const deleteMembers = async (): Promise<void> => {
    await shareholdersStore.bulkDeleteMembers(
      $membersFilterStore.map(item => item.id)
    );
    await load(page);
    membersFilterStore.reset();
  };

  const addMembersToReservation = async (): Promise<void> => {
    await bulkCreateReservations($membersFilterStore.map(item => item.id));
    membersFilterStore.reset();
  };

  const addMembersToOffering = async (dealId: number): Promise<void> => {
    await bulkAddMembersToOffering(
      $membersFilterStore.map(item => item.id),
      ALLOWED_IMPORT_TYPES.Shareholder,
      dealId
    );
    membersFilterStore.reset();
  };

  const bulkMembersToCreatePost = async (): Promise<void> => {
    await shareholdersStore.bulkMembersToCreatePost(
      $membersFilterStore.map(item => item.id)
    );
    await load(page);
    membersFilterStore.reset();
  };

  const handleAction = async (event: CustomEvent): Promise<void> => {
    switch (event.detail.eventName) {
      case 'delete':
        await deleteMembers();
        break;
      case 'addToCampaign':
        await addMembersToReservation();
        break;
      case 'addToOffering':
        await addMembersToOffering(event.detail.dealId);
        break;
      case 'bulkCreatePost':
        await bulkMembersToCreatePost();
        break;
    }
  };

  const resetTable = async () => {
    await load(page);
  };

  $: {
    isCheckboxHeaderActive =
      rows.every(item =>
        $membersFilterStore.map(item => item.id).includes(item.id)
      ) && $membersFilterStore.length !== 0;
  }

  $: {
    if (typeof $getShareholdersStore !== 'undefined') {
      rows = $getShareholdersStore.rows;
      rowsCount = $getShareholdersStore.rowsCount;
    }
  }

  const onDispatchClearFilters = async (): Promise<void> => {
    loading = true;
    await load(page);
    loading = false;
  };

  const onHandleSubmitFilters = async (): Promise<void> => {
    loading = true;
    await getShareholdersStore.getFilteredMembers($advancedFiltersStore);
    loading = false;
  };

  const downloadShareholderExport = async () => {
    const response = await fetchUrl();

    if (response.shareholder_ledger_url) {
      openLink(response.shareholder_ledger_url);
    } else {
      alerts.add('danger', 'An error occurred while fetching the report.');
    }
  };

  const downloadFullContactsTable = async () => {
    try {
      await getShareholdersStore.handlerExport(
        'csv',
        false,
        columnsArrangementStore.getColumnLabels(),
        columnsArrangementStore.getColumnKeys()
      );
    } catch (error) {
      alerts.add('danger', 'An error occurred while generating the export.');
    }
  };

  const resetSelectedMembers = (): void => {
    membersFilterStore.reset();
  };

  const selectAllMembers = (): void => {
    membersFilterStore.addAllMembers($advancedFiltersStore);
  };
</script>

<div
  class="main-shareholders"
  class:new-shareholders-container={$newStyleStore}
  data-testid="main-shareholders"
>
  {#if !$newStyleStore}
    <MemberTitle />
  {/if}
  <Table
    {loading}
    {page}
    {pageSize}
    {rows}
    newStyle={$newStyleStore}
    let:rows={rowsSort}
  >
    <div slot="top">
      <div class="member-actions">
        <AdvancedFilters
          bind:isFiltersOpen
          bind:loading
          on:submitFilters={onHandleSubmitFilters}
          on:dispatchClearFilters={onDispatchClearFilters}
        />
        {#if $newStyleStore}
          <div class="buttons-container">
            <div class="first-buttons-set">
              <Search on:search={onSearch} />
              <AdvancedFiltersButton bind:isFiltersOpen />
              <MemberActions
                {resetTable}
                actions={bulkActionsUtility()}
                disableActions={$membersFilterStore.length === 0}
                on:action={handleAction}
              />
              <AddMembers />
            </div>
            <div class="second-buttons-set">
              <Pagination
                {page}
                {pageSize}
                count={rowsCount - 1}
                serverSide={true}
                on:pageChange={onPageChange}
              />
              <CatalystApp>
                <div class="!ml-4">
                  <Button icon="more_vert" data-testid="actions-menu" />
                  <Menu class="[&_li>*]:w-[15rem]" style="default">
                    {#if $companyFlags.shareholderLedgerEnabled && !$companyFlags.taAutomationsCapTableEnabled}
                      <MenuItemDefault
                        label="Download shareholder report"
                        on:click={downloadShareholderExport}
                      />
                    {/if}
                    <MenuItemDefault
                      label="Download full contacts table"
                      on:click={downloadFullContactsTable}
                    />
                    <MenuItemDefault
                      label="Edit columns"
                      on:click={() => openArrangeColumns()}
                    />
                  </Menu>
                </div>
              </CatalystApp>
            </div>
          </div>
        {:else}
          <div class="py-2 group-container">
            <div class="left-buttons">
              {#if freemium && rowsCount >= maxNumberOfMembers}
                <FreemiumModal
                  buttonText="Add members"
                  icon="fas fa-user-plus"
                />
              {:else}
                <AddMembers />
              {/if}
              <MemberActions
                {resetTable}
                actions={bulkActionsUtility()}
                disableActions={$membersFilterStore.length === 0}
                on:action={handleAction}
              />
            </div>
            <div class="right-buttons">
              <div class="secondary-buttons-container">
                <AdvancedFiltersButton bind:isFiltersOpen />
                <ThreeDotsDropdown>
                  <div slot="buttons-list" class="buttons-list">
                    <button
                      class="btn btn-link btn-sm"
                      on:click={() => openArrangeColumns()}
                    >
                      Column Options
                    </button>
                  </div>
                </ThreeDotsDropdown>
              </div>
            </div>
            {#if $advancedFiltersStore.length === 0}
              <div class="search-container">
                <Search
                  on:search={onSearch}
                  labels={{placeholder: 'Quick search by name or email'}}
                />
              </div>
            {/if}
          </div>
        {/if}
      </div>
      <EntityFilterAlert
        entitiesCount={$getShareholdersStore?.rowsCount}
        selectedEntities={$membersFilterStore.map(item => item.id)}
        on:reset={resetSelectedMembers}
        on:selectAll={selectAllMembers}
      />
    </div>
    <thead slot="head">
      <tr>
        <CheckboxHeader
          isChecked={isCheckboxHeaderActive}
          on:add={addCurrentMemberPage}
          on:remove={removeCurrentMemberPage}
        />
        {#each columns as column}
          {#if column.key === 'tags'}
            <th>
              {column.label}
              <Sort on:sort={onSortString} key={column.key} />
            </th>
          {:else}
            <th>
              {column.label}
              <Sort on:sort={onSort} key={column.key} />
            </th>
          {/if}
        {/each}
      </tr>
    </thead>
    <DynamicTableContent {rowsSort} />
    <div slot="bottom" class="slot-bottom">
      <PageSize
        {pageSizes}
        on:load={() => load(page)}
        bind:page
        bind:pageSize
        bind:rowsCount
      />
      <Pagination
        {page}
        {pageSize}
        count={rowsCount - 1}
        serverSide={true}
        on:pageChange={onPageChange}
      />
    </div>
  </Table>
</div>

{#if showFunnelTrafficTtw && $getShareholdersStore?.rowsCount > 0}
  <div class="traffic-funnel-popup" data-testId="traffic-funnel-popup">
    <TrafficFunnelPopup />
  </div>
{/if}

<ArrangeColumns bind:isOpen />

<style lang="postcss">
  :global([data-svelte-class='Company/Members/Members']) {
    height: 100%;
  }

  .new-shareholders-container {
    display: flex;
    height: 100%;
    flex-direction: column;
  }

  .main-shareholders {
    background-color: #fcfcfd;
    background-clip: border-box;
    border: 0;
    margin-bottom: 0.5rem;
    width: 100%;
  }

  .group-container {
    display: flex;
    justify-content: space-between;

    & .left-buttons {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      min-width: fit-content;
      order: 1;
    }

    & .right-buttons {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      min-width: fit-content;
      flex-direction: row-reverse;
      order: 3;
    }

    & .search-container {
      order: 2;
      width: 100%;
    }

    & .secondary-buttons-container {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex: 1;
    }
  }

  @media screen and (max-width: 992px) {
    .group-container {
      flex-wrap: wrap;
      align-items: baseline;

      & .right-buttons {
        margin-top: 1rem;
        order: 2;

        & :global(.show-filters-button) {
          margin-left: 0;
        }
      }

      & .search-container {
        order: 3;

        & :global(.search) {
          max-width: 100%;
        }
        & :global(.search-input) {
          margin-left: 0;
        }
      }

      & .left-buttons {
        justify-content: center;
        order: 1;
      }
    }
  }

  .slot-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border: 0.065rem solid #eaecf0;
    border-radius: 0 0 0.25rem 0.25rem;
    padding: 0.75rem 1.5rem 1rem;
    box-shadow:
      0 0.065rem 0.185rem rgb(16 24 40 / 10%),
      0px 0.065rem 0.125rem rgb(16 24 40 / 6%);
    background: #ffffff;
    border-top: none;
  }

  @media screen and (max-width: 1050px) {
    .slot-bottom {
      flex-direction: column;
    }

    .buttons-container {
      flex-direction: column;
    }
  }

  @media screen and (max-width: 750px) {
    .first-buttons-set {
      flex-direction: column;
      margin-bottom: 1rem;
    }
  }

  .buttons-list {
    width: 9rem;

    & button {
      color: #262626;
      font-style: normal;
      font-weight: 500;
      font-size: 1rem;
      line-height: 1.5rem;
      text-decoration: none;
    }
  }

  .member-actions {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .main-shareholders :global(td) {
    min-height: 3rem;
  }

  .buttons-container {
    display: flex;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .first-buttons-set {
    display: flex;
    align-items: center;
    min-height: 3rem;
    margin-right: 1rem;
  }

  .second-buttons-set {
    display: flex;
    align-items: center;
  }

  .traffic-funnel-popup {
    display: contents;
  }
</style>
