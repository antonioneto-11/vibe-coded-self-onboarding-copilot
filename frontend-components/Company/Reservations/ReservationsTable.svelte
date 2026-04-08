<script lang="ts">
  import {onMount} from 'svelte';
  import Table, {
    Row,
    Sort,
    Pagination,
    Search,
  } from 'Components/Common/DataTable/Table.svelte';
  import BadgeList from 'Components/Common/Badge/BadgeList.svelte';
  import {dollarsToString} from 'Utility/formatters/currency';
  import CheckboxRow from 'Components/Common/DataTable/CheckboxRow.svelte';
  import CheckboxHeader from 'Components/Common/DataTable/CheckboxHeader.svelte';
  import {
    contactStore,
    selectedContactStore,
    contactTableCountStore,
  } from 'Store/company/contactStore';
  import {
    addItem,
    addItemsPage,
    removeItem,
    removeItemsPage,
  } from 'Utility/datatable/datatable';
  import {
    removeBulkReservations,
    buildContactTableFilters,
    getContactTable,
    actions,
    getReservationIds,
  } from 'Utility/companies/reservations/reservationUtility';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {snakeCase} from 'lodash';
  import ThreeDotsDropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import ArrangeColumns from 'Components/Common/DataTable/ArrangeColumns.svelte';
  import {columnsArrangementStore} from 'Store/common/ColumnArrangementStore';
  import {
    COLUMNSOPTIONS,
    DEFAULTCOLUMNS,
  } from 'Utility/companies/reservations/reservationUtility';
  import AdvancedFilters from 'Components/Common/AdvancedFilters/AdvancedFilters.svelte';
  import AdvancedFiltersButton from 'Components/Common/AdvancedFilters/Button.svelte';
  import {
    advancedFiltersStore,
    advancedFiltersByField,
  } from 'Store/common/AdvancedFiltersStore';
  import {DateTime} from 'luxon';
  import MemberActions from 'Components/Company/Members/MemberActions.svelte';
  import {bulkAddMembersToOffering} from 'Store/engage/issuer/ShareholdersStore';
  import {ALLOWED_IMPORT_TYPES} from 'Store/engage/issuer/CompanyStore';
  import BulkEmailDrawer from './BulkEmailDrawer.svelte';
  import {currentCompanyId} from 'Store/ttw/campaignStore';
  import {currentCompany} from 'Store/companiesStore';
  import EntityFilterAlert from '../Common/EntityFilterAlert.svelte';
  import {sanitize} from 'Utility/commons/sanitize';

  let tableParams = {
    page: 1,
    perPage: 50,
    sortOrder: 'desc',
    sortField: 'id',
    searchText: '',
  };
  let isFiltersOpen: boolean = false;
  let isOpen: boolean = false;
  let loadingContacts: boolean = false;
  let emailDrawerHidden: boolean = true;
  let isLoading: boolean = false;

  const maxColumns = 19;
  const LUXON_FORMAT = 'MMMM d, yyyy';

  currentCompanyId.set($currentCompany?.id);

  onMount(async () => {
    isLoading = true;
    await setContactTable(tableParams);
    isLoading = false;
  });

  const onSort = async (event: CustomEvent): Promise<void> => {
    const {key, dir} = event.detail;
    tableParams = {
      ...tableParams,
      page: 1,
      sortField: snakeCase(key),
      sortOrder: dir,
    };
    await setContactTable(tableParams);
  };

  const addReservationsPage = (): void => {
    const rowsIds = $contactStore.map(item => item.id);
    addItemsPage(rowsIds, selectedContactStore);
  };

  const removeReservationsPage = () => {
    const rowsIds = $contactStore.map(item => item.id);
    removeItemsPage(rowsIds, selectedContactStore);
  };

  const filterContact = (event: CustomEvent) => {
    const method = event.detail.type === 'ADD' ? addItem : removeItem;
    method(event.detail.row.id, selectedContactStore);
  };

  const onSearch = async (event: CustomEvent): Promise<void> => {
    tableParams = {
      ...tableParams,
      page: 1,
      searchText: sanitize(event.detail.text),
    };

    await setContactTable(tableParams);
  };

  const onPageChange = async (event: CustomEvent): Promise<void> => {
    tableParams.page = event.detail.page + 1;
    await setContactTable(tableParams);
  };

  const setContactTable = async (params): Promise<void> => {
    const {reservations, total} = await getContactTable(params);
    contactStore.set(reservations);
    contactTableCountStore.set(total);
  };

  const onHandleSubmitFilters = async (): Promise<void> => {
    loadingContacts = true;
    advancedFiltersByField.set(buildContactTableFilters($advancedFiltersStore));

    tableParams = {
      ...tableParams,
      page: 1,
    };

    await setContactTable(tableParams);
    loadingContacts = false;
  };

  const onDispatchClearFilters = async () => {
    advancedFiltersByField.set([]);
    await setContactTable(tableParams);
  };

  const handleAction = async (event: CustomEvent): Promise<void> => {
    switch (event.detail.eventName) {
      case 'delete':
        await removeBulkReservations($selectedContactStore);
        selectedContactStore.set([]);
        break;
      case 'addToOffering':
        await bulkAddMembersToOffering(
          $selectedContactStore,
          ALLOWED_IMPORT_TYPES.Reservation,
          event.detail.dealId
        );
        selectedContactStore.set([]);
        break;
      case 'sendEmailToReservations':
        emailDrawerHidden = false;
        break;
    }

    await setContactTable(tableParams);
  };

  const resetSelectedReservations = () => {
    selectedContactStore.set([]);
  };

  const selectAllReservations = async () => {
    await getReservationIds();
  };

  $: isCheckboxHeaderActive =
    $contactStore.every(item => $selectedContactStore.includes(item.id)) &&
    $selectedContactStore.length !== 0;
</script>

<div data-testid="contacts-table" class="contacts-table pt-4">
  <AdvancedFilters
    bind:isFiltersOpen
    on:submitFilters={onHandleSubmitFilters}
    on:dispatchClearFilters={onDispatchClearFilters}
    bind:loading={loadingContacts}
  />
  {#if isLoading}
    <Spinner />
  {:else}
    <Table
      rows={$contactStore}
      let:rows={rowsSort}
      pageSize={tableParams.perPage}
      newStyle
    >
      <div slot="top">
        <div class="d-flex align-items-center justify-content-between">
          <div class="flex-container gap-items">
            <Search on:search={onSearch} />
            <MemberActions
              isReservation
              {actions}
              disableActions={$selectedContactStore.length === 0}
              on:action={handleAction}
            />
          </div>
          <div class="flex-container">
            <AdvancedFiltersButton bind:isFiltersOpen />
            <Pagination
              page={tableParams.page - 1}
              pageSize={tableParams.perPage}
              count={$contactTableCountStore - 1}
              serverSide={true}
              on:pageChange={onPageChange}
            />
            <ThreeDotsDropdown>
              <div slot="buttons-list" class="buttons-list">
                <button
                  data-testid="column-options-menu"
                  class="btn btn-link btn-sm"
                  on:click={() => (isOpen = !isOpen)}
                >
                  Column Options
                </button>
              </div>
            </ThreeDotsDropdown>
          </div>
        </div>
        <div class="filter-alert-container">
          <EntityFilterAlert
            entityName="reservation"
            entitiesCount={$contactTableCountStore}
            selectedEntities={$selectedContactStore}
            on:reset={resetSelectedReservations}
            on:selectAll={selectAllReservations}
          />
        </div>
      </div>
      <thead slot="head">
        <tr class="header" data-testid="contacts-table-header">
          <CheckboxHeader
            isChecked={isCheckboxHeaderActive}
            on:add={addReservationsPage}
            on:remove={removeReservationsPage}
          />
          <th class="header-field">
            Name
            <Sort on:sort={onSort} key={'name'} dir={tableParams.sortOrder} />
          </th>
          {#if $columnsArrangementStore.length > 0}
            {#each $columnsArrangementStore as column}
              {#if column.key !== 'id' && column.key !== 'name'}
                <th class="header-field">
                  {column.label}
                  {#if $contactStore.length > 0 && (typeof $contactStore[0][column.key] === 'string' || typeof $contactStore[0][column.key] === 'number')}
                    <Sort
                      on:sort={onSort}
                      key={column.key}
                      dir={tableParams.sortOrder}
                    />
                  {/if}
                </th>
              {/if}
            {/each}
          {/if}
        </tr>
      </thead>
      <tbody data-testid="contacts-table-body">
        {#each rowsSort as row, index (row)}
          <Row {index}>
            <CheckboxRow
              {row}
              isChecked={$selectedContactStore.includes(row.id)}
              on:filter={filterContact}
            />
            <td>
              <div class="name field">{row.name}</div>
            </td>
            {#each $columnsArrangementStore.filter(column => column.key !== 'id' && column.key !== 'name') as column}
              {@const key = column.key}
              {@const columnKinds = COLUMNSOPTIONS.find(
                option => option.key === key
              )}
              {@const presentationKind = columnKinds?.presentation}
              <td>
                <div class="field {key}">
                  {#if presentationKind === 'badge'}
                    <BadgeList badges={row[column.key]} defaultColor="orange" />
                  {:else if presentationKind === 'money'}
                    $ {dollarsToString(row[key], {removeZeroCents: true})}
                  {:else if presentationKind === 'date'}
                    {row[key]
                      ? DateTime.fromISO(row[key]).toFormat(LUXON_FORMAT)
                      : ''}
                  {:else}
                    {row[key]}
                  {/if}
                </div>
              </td>
            {/each}
          </Row>
        {/each}
      </tbody>
    </Table>
  {/if}
  <ArrangeColumns
    bind:isOpen
    tableName="contact-table"
    {COLUMNSOPTIONS}
    {DEFAULTCOLUMNS}
    {maxColumns}
    mandatoryColumns={['ID', 'Name']}
  />
</div>

<BulkEmailDrawer
  bind:hidden={emailDrawerHidden}
  bind:reservationIds={$selectedContactStore}
/>

<style lang="scss">
  .header {
    background-color: #cccc;
  }

  .header-field {
    color: #4c4c4c;
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1rem;
    white-space: nowrap;
  }

  .field {
    color: #101828;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
  }

  .contacts-table {
    display: flex;
    flex-direction: column;
    gap: 1rem;

    & :global(.table-container) {
      max-height: 65vh;
    }
  }

  .flex-container {
    display: flex;
    align-items: center;
  }

  .gap-items {
    gap: 0.75rem;
  }

  .filter-alert-container {
    margin-top: 1.5rem;
  }
</style>
