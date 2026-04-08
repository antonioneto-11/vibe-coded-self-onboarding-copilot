<script lang="ts">
  import Table, {Row, Sort} from 'Components/Common/DataTable/Table.svelte';
  import {sortString} from 'Components/Common/DataTable/utility';
  import type {DataTable, Sorting} from 'Store/common/tablesStore';
  import Preview from './PreviewComunication/Preview.svelte';

  export let datatable: DataTable = [];
  const rows: DataTable = datatable.reverse();
  const page: number = 0;
  const pageSize: number = 10;
  const loading: boolean = false;

  const onSortString = (event: Sorting) => {
    event.detail.rows = sortString(
      event.detail.rows,
      event.detail.dir,
      event.detail.key
    );
  };
</script>

<Table {loading} {page} {pageSize} {rows} let:rows={rowsSort}>
  <thead slot="head">
    <tr>
      <th>
        Headline
        <Sort key="title" on:sort={onSortString} />
      </th>
      <th>
        Date Shared
        <Sort key="published_at" on:sort={onSortString} />
      </th>
      <th>
        Date First Accessed
        <Sort key="first_accessed_at" on:sort={onSortString} />
      </th>
    </tr>
  </thead>
  <tbody>
    {#each rowsSort as row, index (row)}
      <Row {index}>
        <td data-label="title"
          ><Preview
            title={row.title}
            htmlContent={row.htmlContent}
            class="btn btn-link left"
          /></td
        >
        <td data-label="published_at">{row.publishedAt}</td>
        <td data-label="first_accessed_at">{@html row.firstAccessedAt}</td>
      </Row>
    {/each}
  </tbody>
</Table>
<div class="group" />
