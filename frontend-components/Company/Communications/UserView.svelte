<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Table, {
    Row,
    Sort,
    Pagination,
  } from 'Components/Common/DataTable/Table.svelte';
  import {sortString} from 'Components/Common/DataTable/utility';
  import PageSize from 'Components/Common/DataTable/PageSize.svelte';
  import type {Rows, Sorting} from 'Store/common/tablesStore';
  import {emailEventsStore} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import Tooltip from 'Components/Engage/Tooltip.svelte';

  export let isOpen: boolean = false;
  export let currentCommunicationId: number;

  let modalEl: SvelteComponentTyped;

  const pageSizes: number[] = [10, 20, 50];

  let rows: Array<Rows> = [];
  let page: number = 0;
  let pageSize: number = 10;
  let rowsCount: number = 0;
  const sorting: {key: string; dir: string} = {
    key: 'id',
    dir: 'desc',
  };

  const load = async (_page: number): Promise<void> => {
    await emailEventsStore.getEmailEvents(
      currentCommunicationId,
      _page,
      pageSize,
      sorting.key,
      sorting.dir
    );
  };

  const onPageChange = (event: CustomEvent): void => {
    load(event.detail.page);
    page = event.detail.page;
  };

  const onSortString = (event: Sorting) => {
    event.detail.rows = sortString(
      event.detail.rows,
      event.detail.dir,
      event.detail.key
    );
  };

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    modalEl.toggleNoScroll();
  };

  const checkEvent = (event: number): string => {
    return event === 0 ? 'No' : 'Yes';
  };

  $: {
    if (typeof $emailEventsStore !== 'undefined') {
      rows = $emailEventsStore.rows;
      rowsCount = $emailEventsStore.rowsCount;
    }
  }
</script>

<Modal
  centered
  xLContent
  newLayout
  {isOpen}
  close={() => toggleModal(false)}
  id="userViewModal"
  class="text-left"
  bind:this={modalEl}
>
  <div slot="title" class="title-container">
    <h4
      class="modal-title font-weight-bold"
      id="modalTitle"
      data-testid="title-modal"
    >
      User Email Analytics
    </h4>
  </div>
  <div slot="content">
    {#await load(page)}
      <div class="loading" data-testid="iframe-loading">
        <Spinner />
      </div>
    {:then}
      <Table
        {page}
        {pageSize}
        {onSortString}
        {rows}
        visible={false}
        let:rows={emailEventRow}
      >
        <thead slot="head">
          <tr>
            <th class="titleClass">
              Name
              <Sort key="name" on:sort={onSortString} />
            </th>
            <th>
              Email
              <Sort key="email" on:sort={onSortString} />
            </th>
            <th>
              Email Sent
              <Sort key="sent" on:sort={onSortString} />
            </th>
            <th>
              Email Opened
              <Sort key="opened" on:sort={onSortString} />
            </th>
            <th>
              Email Clicked
              <Sort key="clicked" on:sort={onSortString} />
            </th>
            <th>
              Email Bounced
              <Sort key="bounced" on:sort={onSortString} />
            </th>
            <th>
              <Tooltip
                position="bottom-left"
                id="blocked-tooltip"
                tooltipText="Emails are blocked when the receiving server could not or would not accept the message temporarily. This could happen if a recipient has previously unsubscribed from your emails or there is a server error."
              >
                <span class="ml-1">
                  <i class="fas fa-info-circle" />
                  Email Blocked
                </span>
              </Tooltip>
              <Sort key="blocked" on:sort={onSortString} />
            </th>
          </tr>
        </thead>
        <tbody>
          {#each emailEventRow as row, index (row.id)}
            <Row {index}>
              <td data-label="name">{row.name}</td>
              <td data-label="email">{row.email}</td>
              <td data-label="sent">{checkEvent(row.delivered)}</td>
              <td data-label="opened">{checkEvent(row.opened)}</td>
              <td data-label="clicked">{checkEvent(row.clicked)}</td>
              <td data-label="bounced">{checkEvent(row.bounced)}</td>
              <td data-label="blocked">{checkEvent(row.blocked)}</td>
            </Row>
          {/each}
        </tbody>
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
    {/await}
  </div>
</Modal>

<style>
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
  }
</style>
