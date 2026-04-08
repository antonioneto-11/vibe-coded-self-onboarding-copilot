<script lang="ts">
  import Table, {
    Row,
    Search,
    Pagination,
  } from 'Components/Common/DataTable/Table.svelte';
  import {onMount} from 'svelte';
  import {getInvestorFeedbackData} from 'Utility/companies/investorFeedback';
  import Badge from 'Components/Common/Badge/Badge.svelte';

  export let companyId: string;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let rows: any[] = [];
  let page: number = 0;
  const pageSize: number = 25;
  let loading: boolean = true;
  let rowsCount: number = 0;
  let text: string = '';

  const load = async (_page: number): Promise<void> => {
    loading = true;
    try {
      const data = await getInvestorFeedbackData(companyId, {
        page: _page + 1,
        perPage: pageSize,
        sortField: 'created_at',
        sortOrder: 'desc',
        searchText: text || undefined,
      });
      rows = data.rows;
      rowsCount = data.rowsCount;
    } catch (error) {
      console.error(error);
    } finally {
      loading = false;
    }
  };

  onMount(async () => {
    await load(page);
  });

  const onSearch = async (event: CustomEvent): Promise<void> => {
    text = event.detail.text;
    page = 0;
    await load(page);
  };

  const onPageChange = async (event: CustomEvent): Promise<void> => {
    page = event.detail.page;
    await load(page);
  };

  const formatDate = (dateString: string): string => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatHowCanHelp = (
    howCanHelp: string[],
    howCanHelpOther?: string
  ): string[] => {
    const badges: string[] = [];
    howCanHelp.forEach(option => {
      if (option === 'Other' && howCanHelpOther) {
        badges.push(`Other: ${howCanHelpOther}`);
      } else if (option !== 'Other') {
        badges.push(option);
      }
    });
    if (howCanHelp.includes('Other') && !howCanHelpOther) {
      badges.push('Other');
    }
    return badges;
  };
</script>

<Table
  {loading}
  {page}
  {pageSize}
  {rows}
  serverSide={true}
  serverSideSearch={true}
  let:rows={visibleRows}
>
  <div slot="top" class="search-container mt-3">
    <div class="search-pagination-wrapper">
      <Search
        on:search={onSearch}
        labels={{placeholder: 'Search investor and deal...'}}
      />
      <Pagination
        {page}
        {pageSize}
        serverSide={true}
        count={rowsCount > 0 ? rowsCount - 1 : 0}
        on:pageChange={onPageChange}
      />
    </div>
  </div>
  <thead slot="head">
    <tr>
      <th>Investor</th>
      <th>Deal</th>
      <th>Why Invested</th>
      <th>How Can Help</th>
      <th>Visible</th>
      <th>Created At</th>
    </tr>
  </thead>
  <tbody>
    {#each visibleRows as row, index (row.id)}
      <Row {index}>
        <td data-label="Investor">
          <a href={row.investorUrl} class="investor-link" target="_blank">
            {row.investor}
          </a>
        </td>
        <td data-label="Deal">{row.deal}</td>
        <td data-label="Why Invested">{row.whyInvested || 'N/A'}</td>
        <td data-label="How Can Help">
          <div class="badge-list">
            {#each formatHowCanHelp(row.howCanHelp, row.howCanHelpOther) as badge}
              <Badge text={badge} type="blue" />
            {/each}
          </div>
        </td>
        <td data-label="Visible">{row.visible ? 'Yes' : 'No'}</td>
        <td data-label="Created At">{formatDate(row.createdAt)}</td>
      </Row>
    {/each}
  </tbody>
</Table>

<style>
  .badge-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
  }

  .search-container {
    margin-bottom: 1rem;
  }

  .search-pagination-wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .investor-link {
    color: #006a62;
    text-decoration: none;
  }

  .investor-link:hover {
    text-decoration: underline;
  }
</style>
