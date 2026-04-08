<script lang="ts">
  import type {Column} from 'Types/Table/table';

  export let footers: Array<Column> = [];
</script>

<tfoot class="bg-white" data-testid="table-component-footers">
  <tr>
    {#if footers !== undefined}
      {#each footers as footer}
        <th
          class="text-capitalize"
          style={footer.rowStyling}
          data-testid="table-component-footer">{footer.name}</th
        >
      {/each}
    {/if}
  </tr>
</tfoot>

<style>
  .table tfoot th {
    color: grey;
    border: 0;
    border-top: 1px solid #e0e0e0;
  }
</style>
