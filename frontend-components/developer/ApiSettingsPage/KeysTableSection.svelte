<script lang="ts">
  import type ApplicationTableItem from 'Components/developer/ApiSettingsPage/ApplicationTableItem.svelte';

  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import CreateNewApplication from './CreateNewApplication.svelte';
  import type {ApiSettingsStore} from 'Store/developer/apiSettingsStore';

  export let keysStore: ApiSettingsStore;
  export let title: string;
  export let entityName: string;
  export let columns: string[];
  export let itemComponent: typeof ApplicationTableItem;
</script>

<h5 class="header">{title}</h5>

<div class="actions">
  <div>
    These keys will allow you to authenticate API requests.
    <a href="https://docs.dealmaker.tech/#section/Authentication">Learn more</a>
  </div>
  <CreateNewApplication {entityName} {keysStore} />
</div>

{#await keysStore.loadApplications()}
  <LoadingSpinner />
{:then}
  <table class="table table-borderless">
    <thead>
      <tr>
        {#each columns as column}
          <th>{column}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each $keysStore as application}
        <svelte:component
          this={itemComponent}
          {application}
          {entityName}
          {keysStore}
        />
      {/each}
      {#if $keysStore.length === 0}
        <tr>
          {#each Array(columns.length) as _}
            <td data-key={_} />
          {/each}
        </tr>
      {/if}
    </tbody>
  </table>
{/await}

<style>
  .header {
    font-weight: bold;
  }

  .actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }

  .table {
    border: 1px solid #ceccca;
  }

  .table thead th {
    border-bottom: 1px solid #ceccca;
  }
</style>
