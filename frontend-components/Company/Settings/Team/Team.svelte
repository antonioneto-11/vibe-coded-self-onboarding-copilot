<script lang="ts">
  import {onMount} from 'svelte';
  import Row from 'Components/Common/DataTable/Row.svelte';
  import Sort from 'Components/Common/DataTable/Sort.svelte';
  import Table, {Search} from 'Components/Common/DataTable/Table.svelte';
  import AssociatesForm from 'Components/Company/Home/AssociatesForm.svelte';
  import {associatesStore} from 'Store/engage/issuer/CompanyAssociatesStore';
  import {onSortString} from 'Utility/companies/settings/team';
  import type {Rows} from 'Store/common/tablesStore';
  import {newStyleStore} from 'Store/newStyleStore';
  import ActionButtons from 'Components/Company/Settings/Team/ActionButtons.svelte';

  let rows: Array<Rows> = [];
  const page: number = 0;
  const pageSize: number = 10;
  let loading: boolean = true;

  onMount(async () => {
    loading = true;
    await associatesStore.getAssociates();
    loading = false;
  });

  $: {
    if (typeof $associatesStore !== 'undefined') {
      rows = $associatesStore;
    }
  }
</script>

{#if !$newStyleStore}
  <div class="content-tab-header">
    <h2 class="team-title">Team</h2>
    <p class="team-subtitle">View and manage company team members.</p>
  </div>
{/if}
<Table
  {loading}
  {rows}
  {page}
  {pageSize}
  searchLabel="Search team members"
  let:rows={associate}
>
  <div slot="top">
    <div
      class="top-buttons"
      style={$newStyleStore ? 'margin-bottom: 1.5rem;' : ''}
    >
      {#if $newStyleStore}
        <Search />
        <div>
          <AssociatesForm title="Add team members" />
        </div>
      {:else}
        <div>
          <AssociatesForm
            title="Add a team member"
            icon="add-icon fas fa-plus"
          />
        </div>
        <Search labels={{placeholder: 'Search team members'}} />
      {/if}
    </div>
  </div>
  <thead slot="head">
    <tr>
      <th style="min-width: 10rem;">
        Name
        <Sort key="fullName" on:sort={onSortString} />
      </th>
      <th style="min-width: 10rem;">
        Email address
        <Sort key="email" on:sort={onSortString} />
      </th>
      <th style="min-width: 5rem;">
        Role
        <Sort key="companyAdmin" on:sort={onSortString} />
      </th>
      <th style="width: 1rem;" />
    </tr>
  </thead>
  <tbody>
    {#each associate as row, index (row.id)}
      <Row {index}>
        <td data-label="fullName">{row.fullName}</td>
        <td data-label="email">{row.email}</td>
        <td data-label="companyAdmin">
          {#if row.companyAdmin}
            Admin
          {:else}
            Associate
          {/if}
        </td>
        <td data-label="Actions">
          <div class:show-actions={$newStyleStore}>
            <ActionButtons selectedAssociate={row} />
          </div>
        </td>
      </Row>
    {/each}
  </tbody>
</Table>

<style lang="postcss">
  .show-actions {
    opacity: 0;
  }

  :global(tr:hover .show-actions) {
    opacity: 1;
  }

  .top-buttons {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  @media screen and (max-width: 768px) {
    .top-buttons {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
  }

  .content-tab-header {
    padding-bottom: 1.25rem;
    border-bottom: 1px solid #eaecf0;
    margin-top: 1.875rem;
    margin-bottom: 1.25rem;
  }

  .team-title {
    color: #101828;
    font-weight: 500;
    font-size: 1.125rem;
    line-height: 1.75rem;
  }

  .team-subtitle {
    color: #667085;
    font-weight: 400;
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 0;
  }
</style>
