<script lang="ts">
  import {onMount} from 'svelte';
  import Table, {
    Pagination,
    Row,
    Search,
  } from 'Components/Common/DataTable/Table.svelte';
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import Sort from 'Components/Common/DataTable/Sort.svelte';
  import {sortString, sortNumber} from 'Components/Common/DataTable/utility';
  import PageSize from 'Components/Common/DataTable/PageSize.svelte';
  import TitleWithSubtitleRow from 'Components/Common/DataTable/TitleWithSubtitleRow.svelte';
  import {enterpriseDealSetupsStore} from 'Store/enterpriseStore';
  import type {Details} from 'Components/Common/DataTable/utility';
  import {newStyleStore} from 'Store/newStyleStore';
  import type {EnterpriseDeal} from 'Store/enterpriseStore';
  import type {Sorting} from 'Store/common/tablesStore';
  import {formattedAmount} from 'Utility/deals/formattedAmount';
  import {originURL} from 'Utility/fetchAuth';

  const LOADING_DELAY_IN_MS = 500;

  const pageSizes = [10, 20, 50];

  let rows: EnterpriseDeal[] = [];
  let page = 0;
  let loading = true;
  let rowsCount = 0;
  let searchString: string = '';
  $: pageSize = $newStyleStore ? 50 : 10;

  $: {
    if (typeof $enterpriseDealSetupsStore !== 'undefined') {
      rows = $enterpriseDealSetupsStore.data;
      rowsCount = $enterpriseDealSetupsStore.rowsCount;
    }
  }

  onMount(async () => {
    const {data} = await enterpriseDealSetupsStore.getDealSetups(
      page,
      pageSize,
      searchString
    );

    loading = false;
    rows = data;
  });

  const onSortString = (event: Sorting) => {
    event.detail.rows = sortString(
      event.detail.rows,
      event.detail.dir,
      event.detail.key
    );
  };

  const onSortNumber = (event: Sorting) => {
    event.detail.rows = sortNumber(
      event.detail.rows,
      event.detail.dir,
      event.detail.key
    );
  };

  const investorsFormatted = (investors: number) => {
    const numberFormat = Intl.NumberFormat();

    return numberFormat.format(investors);
  };

  const handleLoad = async (): Promise<void> => {
    const timeoutId = setTimeout(() => (loading = true), LOADING_DELAY_IN_MS);

    await enterpriseDealSetupsStore.getDealSetups(page, pageSize, searchString);

    clearInterval(timeoutId);

    loading = false;
  };

  const handlePageChange = (event: CustomEvent): void => {
    page = event.detail.page;

    handleLoad();
  };

  const handleSearchStringChange = (event: {detail: Details}): void => {
    searchString = event.detail.text;
    page = 0;

    handleLoad();
  };

  const navigateToDeal = (dealId: number) => {
    const url = new URL(`/deals/${dealId}`, originURL);
    window.location.href = url.href;
  };
</script>

<div class="table-component-container" data-testid="pending">
  <Table
    {page}
    {pageSize}
    {loading}
    {rows}
    let:rows
    serverSideSearch
    on:search={handleSearchStringChange}
  >
    <div class="buttons" slot="buttons">
      {#if !$newStyleStore}
        <a class="btn btn-primary" href="/deals/setups/new">
          <i class="add-icon fas fa-plus" />
          New deal
        </a>
      {/if}
    </div>
    <div slot="top">
      <div class="buttons-container">
        {#if $newStyleStore}
          <div class="first-buttons-set">
            <slot name="tab-buttons" />
            <Search />
          </div>
          <Pagination
            bind:pageSize
            {page}
            count={rowsCount - 1}
            serverSide
            on:pageChange={handlePageChange}
          />
        {:else}
          <a class="btn btn-primary add-deal-button" href="/deals/setups/new">
            <i class="add-icon fas fa-plus" />
            New deal
          </a>
          <Search />
        {/if}
      </div>
    </div>
    <thead slot="head">
      <tr>
        {#if $newStyleStore}
          <th style="min-width: 16rem">
            Deal
            <Sort key="title" on:sort={onSortString} />
          </th>
          <th style="min-width: 10rem">
            Issuer
            <Sort key="issuerName" on:sort={onSortString} />
          </th>
          <th style="min-width: 8rem">
            Status
            <Sort key="state" on:sort={onSortString} />
          </th>
          <th>
            Role
            <Sort key="role" on:sort={onSortString} />
          </th>
        {:else}
          <th>
            Deal
            <Sort key="title" on:sort={onSortString} />
          </th>
          <th>
            Issuer
            <Sort key="issuerName" on:sort={onSortString} />
          </th>
          <th>
            Investors
            <Sort key="investorsTotal" on:sort={onSortNumber} />
          </th>
          <th>
            Amount Subscribed
            <Sort key="amountSubscribed" on:sort={onSortNumber} />
          </th>
          <th>
            Role
            <Sort key="role" on:sort={onSortString} />
          </th>
          <th>
            Status
            <Sort key="state" on:sort={onSortString} />
          </th>
        {/if}
      </tr>
    </thead>
    <tbody>
      {#if $newStyleStore}
        {#each rows as deal, index (deal.id)}
          <Row {index} on:click={() => navigateToDeal(deal.id)}>
            <td data-label="title">
              <div class="title">
                <TitleWithSubtitleRow
                  title={deal.title}
                  securityType={deal.securityType}
                  pricePerSecurity={deal.pricePerSecurity}
                  currency={deal.currency}
                />
              </div>
            </td>
            <td data-label="issuerName">{deal.issuer.name}</td>
            <td data-label="state">
              <Badge text="Setup" type="yellow" />
            </td>
            <td data-label="role">{deal.enterpriseRole}</td>
          </Row>
        {/each}
      {:else}
        {#each rows as deal, index (deal.id)}
          <Row {index}>
            <td data-label="title">
              <div class="title">
                <a href="/deals/{deal.id}/progress">{deal.title}</a>
                {#if deal.securityType && deal.pricePerSecurity && deal.currency}
                  <span
                    >{`${deal.securityType} at ${deal.currencySymbol}${deal.pricePerSecurity} ${deal.currency}`}</span
                  >
                {/if}
              </div>
            </td>
            <td data-label="issuerName">{deal.issuer.name}</td>
            <td data-label="investorsTotal"
              >{investorsFormatted(deal.investorsTotal)}</td
            >
            <td data-label="amountSubscribed"
              >{formattedAmount(
                deal.currencySymbol,
                deal.amountSubscribed,
                deal.currency
              )}</td
            >
            <td data-label="role">{deal.enterpriseRole}</td>
            <td data-label="state">
              <Badge text="Setup" type="yellow" />
            </td>
          </Row>
        {/each}
      {/if}
    </tbody>
    <div slot="bottom" class="table-footer">
      <PageSize
        bind:pageSize
        {page}
        {pageSizes}
        {rowsCount}
        on:load={handleLoad}
      />
      <Pagination
        bind:pageSize
        {page}
        count={rowsCount - 1}
        serverSide
        on:pageChange={handlePageChange}
      />
    </div>
  </Table>
</div>

<style lang="postcss">
  .table-component-container {
    height: inherit;
  }

  .buttons-container {
    display: flex;
    justify-content: space-between;
    margin-bottom: 1.5rem;
    align-items: center;
  }

  .first-buttons-set {
    display: flex;
    align-items: center;
    min-height: 3rem;
    margin-right: 1rem;
    gap: 1rem;
  }

  .add-icon {
    margin-right: 12.17px;
  }

  .title {
    display: flex;
    flex-direction: column;
    color: #101828;

    & span {
      color: #667085;
    }

    & a {
      color: #101828;
      font-weight: 500;
    }
  }

  .buttons {
    display: block;
  }

  @media screen and (max-width: 768px) {
    .buttons {
      display: flex;
      width: 100%;
    }

    .btn-primary {
      text-align: center;
      width: 100%;
    }

    .buttons-container {
      flex-direction: column;
      gap: 1rem;
    }
  }

  @media screen and (max-width: 650px) {
    .first-buttons-set {
      flex-direction: column;
      gap: 1rem;
    }
  }

  .table-footer {
    background: #ffffff;
    border-radius: 0 0 0.25rem 0.25rem;
    border-top: none;
    border: 0.065rem solid #eaecf0;
    box-shadow:
      0 0.065rem 0.185rem rgb(16 24 40 / 10%),
      0px 0.065rem 0.125rem rgb(16 24 40 / 6%);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.75rem 1.5rem;
  }
</style>
