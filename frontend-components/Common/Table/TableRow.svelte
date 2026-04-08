<script lang="ts">
  export let row = {};
</script>

{#each Object.values(row) as data}
  <td data-testid="table-row-data">{data}</td>
{/each}

<style>
  td {
    border: 0;
  }
</style>
