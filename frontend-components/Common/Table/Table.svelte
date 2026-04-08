<script lang="ts">
  import type {Column} from 'Types/Table/table';
  import TableHeader from './TableHeader.svelte';
  import TableFooter from './TableFooter.svelte';
  import TableRow from './TableRow.svelte';

  export let headers: Array<Column> = [];
  export let footers: Array<Column> = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let rows: Array<any> = undefined;
  export let styling: string = undefined;
</script>

<div class="table-responsive" data-testid="table-component">
  <table class={`table rounded shadow-sm ${$$props.class}`} style={styling}>
    <TableHeader {headers} />
    <tbody>
      {#if rows}
        {#each rows as row}
          <tr data-testid="table-component-rows">
            <TableRow {row} />
          </tr>
        {/each}
      {:else}
        <slot />
      {/if}
    </tbody>
    <TableFooter {footers} />
  </table>
</div>

<style>
  .table-responsive {
    background-color: white;
    border-radius: 0.5rem;
  }
</style>
