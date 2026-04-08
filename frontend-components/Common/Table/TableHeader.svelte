<script lang="ts">
  import type {Column} from 'Types/Table/table';

  export let headers: Array<Column> = [];
</script>

<thead class="bg-white" data-testid="table-component-headers">
  <tr>
    {#each headers as header}
      <th
        class="text-capitalize"
        style={header.rowStyling}
        data-testid="table-component-header">{header.name}</th
      >
    {/each}
  </tr>
</thead>

<style>
  .table thead th {
    color: #414141;
    border: 0;
    border-bottom: 1px solid #e0e0e0;
  }
</style>
