<script lang="ts">
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import Row from 'Components/Common/DataTable/Row.svelte';
  import Sort from 'Components/Common/DataTable/Sort.svelte';
  import Table from 'Components/Common/DataTable/Table.svelte';
  import TitleWithSubtitleRow from 'Components/Common/DataTable/TitleWithSubtitleRow.svelte';
  import {sortNumber, sortString} from 'Components/Common/DataTable/utility';
  import type {Rows, Sorting} from 'Store/common/tablesStore';
  import {companyPortalsStore} from 'Store/companiesStore';
  import {newStyleStore} from 'Store/newStyleStore';
  import type {TotalRaisedData} from 'Store/company/portalTypes';
  import {onMount} from 'svelte';
  import {originURL} from 'Utility/fetchAuth';
  import TotalRaisedSection from './TotalRaisedSection.svelte';

  export let rows: Array<Rows> = [];
  export let isUnifiedIssuerNavFlagEnabled = false;
  export let totalCapitalRaisedStatsEnabled = false;
  export let totalRaised: TotalRaisedData = null;

  const page: number = 0;
  let loading: boolean = false;
  $: pageSize = $newStyleStore ? 50 : 10;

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

  const navigateToDeal = (dealId: number) => {
    const url = new URL(`/deals/${dealId}`, originURL);
    window.location.href = url.href;
  };

  onMount(async () => {
    if (isUnifiedIssuerNavFlagEnabled) {
      newStyleStore.set(isUnifiedIssuerNavFlagEnabled);
    }

    if (rows.length !== 0 || $newStyleStore) {
      return;
    }

    loading = true;
    rows = await companyPortalsStore.getPortals();
    loading = false;
  });
</script>

<div data-testid="deals-container" class:new-deals-container={$newStyleStore}>
  {#if !$newStyleStore}
    <div class="content-tab-header">
      <h2 class="title">Deals</h2>
      <p class="subtitle">View all company raises.</p>
    </div>
  {/if}
  <!-- Total Raised Section -->
  {#if totalCapitalRaisedStatsEnabled && totalRaised && totalRaised.totalRaised && totalRaised.totalRaised.length > 0}
    <TotalRaisedSection
      totalRaisedData={totalRaised.totalRaised}
      dealCount={totalRaised.dealCount}
      investmentCount={totalRaised.investmentCount}
      currentSharePrice={totalRaised.currentSharePrice}
      minimumInvestment={totalRaised.minimumInvestment}
    />
  {/if}
  <Table {loading} {page} {pageSize} {rows} let:rows={portal}>
    <div class:hide-buttons={$newStyleStore} class="buttons" slot="buttons">
      <a
        class="btn btn-primary text-capitalize"
        href="/deals/setups/new"
        target="_blank"
        data-testid="new-deal-button"
      >
        <i class="add-icon fas fa-plus" />
        New deal
      </a>
    </div>
    <thead slot="head">
      {#if $newStyleStore}
        <tr>
          <th style="min-width: 16rem">
            Deal
            <Sort key="title" on:sort={onSortString} />
          </th>
          <th style="min-width: 8rem">
            Status
            <Sort key="raiseType" on:sort={onSortString} />
          </th>
          <th>
            Deal type
            <Sort key="totalInvestors" on:sort={onSortNumber} />
          </th>
          <th style="min-width: 6rem">
            Investors
            <Sort key="state" on:sort={onSortString} />
          </th>
        </tr>
      {:else}
        <tr>
          <th>
            Deal
            <Sort key="title" on:sort={onSortString} />
          </th>
          <th>
            Type
            <Sort key="raiseType" on:sort={onSortString} />
          </th>
          <th>
            Investors
            <Sort key="totalInvestors" on:sort={onSortNumber} />
          </th>
          <th>
            Status
            <Sort key="state" on:sort={onSortString} />
          </th>
          <th />
        </tr>
      {/if}
    </thead>
    <tbody>
      {#if $newStyleStore}
        {#each portal as row, index (row.id)}
          <Row {index} on:click={() => navigateToDeal(row.id)} newStyle>
            <td data-label="title">
              <TitleWithSubtitleRow
                title={row.title}
                securityType={row.securityType}
                pricePerSecurity={row.pricePerSecurity}
                currency={row.currency}
              />
            </td>
            <td data-label="state">
              {#if row.state === 'active'}
                <Badge text={'Active'} type={'success'} />
              {:else if row.state === 'draft'}
                <Badge text={'Setting up'} type={'orange'} />
              {:else if row.state === 'close'}
                <Badge text={'Closed'} type={'gray'} />
              {:else if row.state === 'amending'}
                <Badge text={'Amending'} type={'blue'} />
              {:else if row.state === 'ending'}
                <Badge text={'Finishing soon'} type={'new-table-orange'} />
              {/if}
            </td>
            <td data-label="raiseType">{row.raiseType}</td>
            <td data-label="totalInvestors">
              <Badge text={row.totalInvestors} type={'orange'} />
            </td>
          </Row>
        {/each}
      {:else}
        {#each portal as row, index (row.id)}
          <Row {index}>
            <td data-label="title">
              <div class="title">
                {#if row.isUserFacilitator}
                  <a href={`/deals/${row.id}`} target="_blank">{row.title}</a>
                {:else}
                  {row.title}
                {/if}
                <span class="row-subtitle">
                  {`${row.securityType} at ${row.pricePerSecurity} ${row.currency}`}
                </span>
              </div>
            </td>
            <td data-label="raiseType">{row.raiseType}</td>
            <td data-label="totalInvestors">{row.totalInvestors}</td>
            <td data-label="state">
              {#if row.state === 'active'}
                <Badge text={'Active'} type={'success'} />
              {:else if row.state === 'draft'}
                <Badge text={'Setting up'} type={'orange'} />
              {:else if row.state === 'close'}
                <Badge text={'Closed'} type={'gray'} />
              {:else if row.state === 'amending'}
                <Badge text={'Amending'} type={'blue'} />
              {/if}
            </td>
            <td data-label="Actions" class="actions" />
          </Row>
        {/each}
      {/if}
    </tbody>
  </Table>
</div>

<style lang="postcss">
  :global([data-svelte-class='Company/Portals/Portals']) {
    height: 100%;
  }

  .new-deals-container {
    display: flex;
    height: 100%;
    flex-direction: column;
  }

  .content-tab-header {
    padding-bottom: 1.25rem;
    border-bottom: 0.065rem solid #eaecf0;
    margin-bottom: 1rem;
  }

  .title {
    display: flex;
    flex-direction: column;
    color: #101828;
    font-weight: 500;

    & a {
      color: #101828;
    }
    & .row-subtitle {
      color: #667085;
    }
  }

  .subtitle {
    color: #667085;
    font-weight: 400;
    font-size: 1rem;
    line-height: 1.5rem;
    margin-bottom: 0;
  }

  .add-icon {
    margin-right: 0.76rem;
  }

  .buttons {
    display: block;
    margin-top: 1rem;
  }

  .hide-buttons {
    display: none;
  }

  @media screen and (max-width: 768px) {
    .buttons {
      width: 100%;
    }
  }
  th {
    text-transform: capitalize;
    min-width: 12rem;
  }
</style>
