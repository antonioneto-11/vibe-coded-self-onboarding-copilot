<script lang="ts">
  import {type CompanyDomain} from 'Types/Company/domains';
  import {handleVerifyStatus} from 'Utility/companies/settings/domainConfig/verify';
  import {
    DomainConfigViewState,
    anyPendingDomains,
    getDomainConfigurationContext,
  } from 'Utility/companies/settings/domainConfig/context';
  import {getConfiguredDomains} from 'Utility/companies/settings/domainConfig/requests';
  import {Button} from 'Catalyst/components/Button';
  import ConfiguredDomainsTable from 'Components/Company/Settings/CompanyDomains/ConfiguredDomainsTable.svelte';
  import ConfiguredDomainsPlaceholder from 'Components/Company/Settings/CompanyDomains/ConfiguredDomainsPlaceholder.svelte';
  import AlertBanner from 'Components/Company/Settings/CompanyDomains/AlertBanner.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';

  const {companyId, viewState} = getDomainConfigurationContext();

  let defaultDomain = '';
  let configuredDomains: Array<CompanyDomain> = [];

  const fetchDomains = async (): Promise<void> => {
    const result = await getConfiguredDomains(companyId);
    defaultDomain = result.defaultDomain;
    configuredDomains = result.configuredDomains;
  };

  const handleAddDomainClick = () => {
    $viewState = DomainConfigViewState.ADD_DOMAIN;
  };

  const handleRefreshStatusClick = async () => {
    await handleVerifyStatus(configuredDomains, companyId);
    await fetchDomains();
  };

  $: hasConfiguredDomain = !!configuredDomains?.length;
</script>

<div class="configured-domains" data-testid="configured-domains">
  {#await fetchDomains()}
    <div class="spinner-wrapper"><Spinner size="sm" /></div>
  {:then}
    <div class="header">
      <h3 class="heading">Domain configuration</h3>
      {#if hasConfiguredDomain}
        <Button
          size="sm"
          style="tonal"
          leadingIcon="refresh"
          data-testid="refresh-custom-domain-btn"
          label="Refresh status"
          on:click={handleRefreshStatusClick}
        />
      {:else}
        <Button
          size="sm"
          style="filled"
          leadingIcon="add"
          data-testid="add-custom-domain-btn"
          label="Add your domain"
          on:click={handleAddDomainClick}
        />
      {/if}
    </div>
    {#if hasConfiguredDomain}
      {#if anyPendingDomains(configuredDomains)}
        <AlertBanner
          text="It may take a couple of hours for the connection with your DNS provider to be complete."
        />
      {/if}

      <ConfiguredDomainsTable {configuredDomains} {companyId} {fetchDomains} />
    {:else}
      <AlertBanner
        text="Add your own domain for reservation campaigns and deal landing pages."
      />

      <ConfiguredDomainsPlaceholder {defaultDomain} />
    {/if}
  {/await}
</div>

<style lang="postcss">
  .configured-domains {
    border: 1px solid #eaecf0;
    border-radius: 0.5rem; /* 8px */
    padding: 1rem; /* 16px */
    display: flex;
    flex-direction: column;
    gap: 1rem; /* 16px */
    background-color: #fcfcfd;
  }

  .header {
    display: flex;
    justify-content: space-between;
  }

  .heading {
    color: #354764;
    font-size: 1.125rem; /* 18px */
    font-style: normal;
    font-weight: 500;
    line-height: 1.75rem; /* 28px */
    padding-bottom: 1rem; /* 16px */
  }

  .spinner-wrapper {
    margin: 3rem 0; /* 48px 0 */
  }
</style>
