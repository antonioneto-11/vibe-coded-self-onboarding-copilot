<script lang="ts">
  import Table, {Row, Sort} from 'Components/Common/DataTable/Table.svelte';
  import {sortString} from 'Components/Common/DataTable/utility';
  import type {DataTable, Sorting} from 'Store/common/tablesStore';

  export let datatable: DataTable = [];
  const rows: DataTable = datatable;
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

<Table {loading} {page} visible={false} {pageSize} {rows} let:rows={rowsSort}>
  <thead slot="head">
    <tr>
      <th>Request Type</th>
      <th>
        Created At
        <Sort key="createdAt" on:sort={onSortString} />
      </th>
      <th>
        Request Documents
        <Sort key="requestDocuments" on:sort={onSortString} />
      </th>
    </tr>
  </thead>
  <tbody>
    {#each rowsSort as row, index (row)}
      <Row {index}>
        <td data-label="Request Type">{row.requestType}</td>
        <td data-label="Created At">{row.createdAt}</td>
        <td data-label="Request Documents">
          <ul class="list-unstyled">
            {#each row.requestDocuments as document}
              <li>
                <a href={document.url}>{document.filename}</a>
              </li>
            {/each}
          </ul>
        </td>
      </Row>
    {/each}
  </tbody>
</Table>
