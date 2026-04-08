<script lang="ts">
  import {createGrid} from 'ag-grid-community';
  import {LicenseManager} from 'ag-grid-enterprise';
  import {onMount} from 'svelte';
  import {getEnvironmentVariable} from 'Utility/document';
  import {table} from '..';
  import {getTableContext} from './utils/tableContext';

  const tableContext = getTableContext();

  const {gridOptions, gridApi} = tableContext;

  const {base} = table();

  let agGridEl: HTMLElement;

  onMount(() => {
    const aggridLicense = getEnvironmentVariable('SVELTE_APP_AGGRID_LICENSE');

    if (aggridLicense) {
      LicenseManager.setLicenseKey(aggridLicense);
    }

    const api = createGrid(agGridEl, gridOptions);
    gridApi.set(api);

    return () => {
      api.destroy();
      gridApi.set(null);
    };
  });
</script>

<div class="table-wrapper w-full">
  <div class={base()} bind:this={agGridEl} data-testid="ag-grid-table" />
</div>

<style>
  .table-wrapper :global(.ag-advanced-filter-header) {
    display: none !important;
  }

  .table-wrapper :global(.ag-body-horizontal-scroll:not(.ag-invisible)) {
    height: 1rem !important;
    min-height: 1rem !important;
    max-height: 1rem !important;
    padding-right: 6px !important;
    padding-left: 6px !important;
    align-items: center;
  }

  .table-wrapper :global(.ag-body-horizontal-scroll-viewport) {
    min-height: 0.375rem !important;
    max-height: 0.375rem !important;
    scrollbar-width: thin;
    scrollbar-color: #d4d4d4 transparent;
  }

  .table-wrapper
    :global(.ag-body-horizontal-scroll-viewport)::-webkit-scrollbar {
    height: 0.375rem;
  }

  .table-wrapper
    :global(.ag-body-horizontal-scroll-viewport)::-webkit-scrollbar-track {
    background: transparent;
  }

  .table-wrapper
    :global(.ag-body-horizontal-scroll-viewport)::-webkit-scrollbar-thumb {
    background-color: #d4d4d4;
    border-radius: 9999px;
  }

  .table-wrapper :global(.ag-cell-wrapper) {
    min-height: 100%;
  }
</style>
