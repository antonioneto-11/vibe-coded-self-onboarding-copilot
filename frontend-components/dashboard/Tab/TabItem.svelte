<script lang="ts">
  import {tabs} from 'Store/enterpriseTabStore';
  import type {Enterprise} from 'Store/enterpriseTabStore';
  import {companiesIds} from 'Store/companiesStore';
  import AllCompaniesInformation from 'Ui/dashboard/AllCompaniesInformation.svelte';
  import EnterpriseInformation from 'Ui/dashboard/EnterpriseInformation.svelte';
  export let enterprise: Enterprise = null;
  export let companiesCount: number = 0;
  const tab = {};
  $: select = $tabs === tab;
  const selectTab = () => {
    tabs.selectTab(tab);
    companiesIds.reset();
    if (enterprise) {
      companiesIds.add(enterprise.companies_ids);
    }
  };
  tabs.registerTab(tab);
</script>

<div
  class="tab-item"
  data-testid="dashboard-tabs-item"
  class:selected={select}
  on:click={selectTab}
  on:keydown={selectTab}
  role="button"
  tabindex="0"
>
  {#if !!enterprise}
    <EnterpriseInformation {enterprise} {select} />
  {:else}
    <AllCompaniesInformation {companiesCount} {select} />
  {/if}
</div>

<style>
  .tab-item {
    padding: 0.625rem 1.25rem;
    cursor: pointer;
    border-right: 1px solid white;
    scroll-snap-align: start;
    text-align: center;
    position: relative;
    height: 3rem;
  }
  .selected {
    border-bottom: 3px solid #2e9990;
  }
</style>
