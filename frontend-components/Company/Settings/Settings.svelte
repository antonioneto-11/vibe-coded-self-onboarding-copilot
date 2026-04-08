<script lang="ts">
  import TabBar from 'Components/Company/TabBar.svelte';
  import type {CompanyParams} from 'Store/companiesStore';
  import {
    companyEntity,
    companyFlags,
    currentCompany,
    currentCompanyBillingAddress,
    progressIndicators,
  } from 'Store/companiesStore';
  import PendingActivities from './PendingActivities.svelte';
  import type {Company} from 'Utility/companies/entity';
  import {newStyleStore} from 'Store/newStyleStore';

  export let companyParams: CompanyParams = null;
  export let entity: Company = null;
  export let isUnifiedIssuerNavFlagEnabled: boolean = false;

  newStyleStore.set(isUnifiedIssuerNavFlagEnabled);

  if (companyParams && entity) {
    companyFlags.set(companyParams.flags);
    currentCompany.set(companyParams.currentCompany);
    companyEntity.set(entity);
    currentCompanyBillingAddress.set(entity.addresses_attributes);
  }
</script>

{#if !$newStyleStore}
  <div class="settings-header">
    <div class="settings-header">
      <h2 class="title">Settings</h2>
      <p class="subtitle">Configure your company settings.</p>
    </div>
    {#if $progressIndicators.progressRate < 100}
      <PendingActivities />
    {/if}
  </div>
{/if}
<TabBar />

<style lang="postcss">
  :global([data-svelte-class='Company/Settings/Settings']) {
    height: 100%;
  }

  .settings-header {
    display: flex;
    flex-direction: column;
    background-color: #fcfcfd;
    border-radius: 0.25rem;
    margin-bottom: 25px;
  }

  .title {
    color: #101828;
    font-size: 1.875rem;
    font-weight: 500;
    line-height: 2.375rem;
  }

  .subtitle {
    color: #667085;
    font-weight: 400;
    font-size: 1rem;
    line-height: 1.5rem;
    margin-bottom: 0;
  }
</style>
