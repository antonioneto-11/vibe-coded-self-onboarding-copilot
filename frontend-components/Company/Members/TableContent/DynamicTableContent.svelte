<script lang="ts">
  import {Row} from 'Components/Common/DataTable/Table.svelte';
  import type {Rows} from 'Store/engage/issuer/ShareholdersStore';
  import {membersFilterStore} from 'Store/engage/issuer/ShareholdersStore';
  import {columnsArrangementStore} from 'Store/common/ColumnArrangementStore';
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import type {Columns} from 'Store/common/ColumnArrangementStore';
  import CheckboxRow from 'Components/Common/DataTable/CheckboxRow.svelte';
  import {addItem, removeItem} from 'Utility/datatable/datatable';
  import {originURL} from 'Utility/fetchAuth';
  import {getCompanyIdFromUrl} from 'Utility/url';
  import {newStyleStore} from 'Store/newStyleStore';

  export let rowsSort: Array<Rows> = [];

  let columns: Columns[] = [];
  const equityHolderStatuses = ['Shareholder', 'Warrantholder', 'Unitholder'];
  const companyId = getCompanyIdFromUrl();
  const url: URL = new URL(`/companies/${companyId}/shareholders`, originURL);

  const handleRowClick = (contactId: number) => {
    if (!$newStyleStore) return;

    window.open(`${url.toString()}/${contactId}`, '_self');
  };

  const filterShareholder = (event: CustomEvent) => {
    const item = {
      id: event.detail.row.id,
      guest_enabled: event.detail.row.guest_enabled,
    };

    if (event.detail.type === 'ADD') {
      addItem(item, membersFilterStore);
    }

    if (event.detail.type === 'REMOVE') {
      removeItem(item, membersFilterStore);
    }
  };

  const setMemberStatus = (status: string) => {
    if (equityHolderStatuses.includes(status)) {
      return 'Investor';
    } else {
      return status;
    }
  };

  const memberStatusBadgeColor = (status: string): string => {
    if ($newStyleStore) {
      return status === 'Follower' ? 'contactBlue' : 'success';
    } else {
      return status === 'Follower' ? 'gray' : 'success';
    }
  };

  $: {
    columns = $columnsArrangementStore;
  }
</script>

<tbody class="dynamic-table-content">
  {#each rowsSort as row, index (row)}
    <Row {index} {$newStyleStore}>
      <CheckboxRow
        {row}
        isChecked={$membersFilterStore.map(item => item.id).includes(row.id)}
        on:filter={filterShareholder}
      />
      {#each columns as column}
        {#if column.key === 'tags'}
          <td data-label="tags" on:click={() => handleRowClick(row.id)}>
            <div class="tag-list">
              {#each row.tags as tag}
                <Badge
                  text={tag.label}
                  type={$newStyleStore ? 'contactBlue' : 'blue'}
                />
              {/each}
            </div>
          </td>
        {:else if column.key === 'status'}
          <td
            class="status"
            data-label="status"
            on:click={() => handleRowClick(row.id)}
          >
            <Badge
              text={setMemberStatus(row.status)}
              type={memberStatusBadgeColor(row.status)}
            />
          </td>
        {:else if column.key === 'email'}
          {#if $newStyleStore}
            <td data-label="email" on:click={() => handleRowClick(row.id)}>
              <div class="email">
                {row.email}
              </div>
            </td>
          {:else}
            <td data-label="email">
              <a class="secondary-link" href={`${url.toString()}/${row.id}`}>
                {row.email}
              </a>
            </td>
          {/if}
        {:else if column.key === 'first_name'}
          {#if $newStyleStore}
            <td data-label="first_name" on:click={() => handleRowClick(row.id)}>
              <div class="name">
                {row.full_name}
              </div>
            </td>
          {:else}
            <td data-label="first_name">
              <a href={`${url.toString()}/${row.id}`}>
                {row.full_name}
              </a>
            </td>
          {/if}
        {:else if column.key === 'additional_email'}
          <td
            data-label="additional_email"
            on:click={() => handleRowClick(row.id)}
          >
            <div class="aditional-email">
              {row.additional_email}
            </div>
          </td>
        {:else}
          <td
            class:notes={column.key === 'notes'}
            class:id={column.key === 'id'}
            data-label={column.key}
            on:click={() => handleRowClick(row.id)}
          >
            {row[column.key]}
          </td>
        {/if}
      {/each}
    </Row>
  {/each}
</tbody>

<style lang="postcss">
  td {
    padding-left: 1rem !important;
  }

  .secondary-link {
    color: #667085;
  }

  .email {
    color: #4c4c4c;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.25rem;
    min-width: 16rem;
  }

  .name {
    color: #4c4c4c;
    font-size: 0.875rem;
    line-height: 1.25rem;
    min-width: 16rem;
  }

  .tag-list {
    display: flex;
    flex-wrap: wrap;
    min-width: 16rem;
    overflow: hidden;
    gap: 0.25rem;
  }

  .aditional-email {
    min-width: 16rem;
  }

  .status {
    min-width: 6rem;
  }

  .notes {
    min-width: 16rem;
  }

  .id {
    min-width: 6rem;
  }

  @media screen and (max-width: 767px) {
    .dynamic-table-content {
      & :global([data-label='status'] .custom-badge) {
        float: right;
      }

      & :global([data-label='tags']) {
        width: 100%;
        display: flex;
        gap: 1rem;
      }

      & :global([data-label='tags'] .tag-list) {
        width: 100%;
        justify-content: end;
      }
    }
  }
</style>
