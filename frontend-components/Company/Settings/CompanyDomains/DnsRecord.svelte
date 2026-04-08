<script lang="ts">
  import {
    DomainConfigViewState,
    getDomainConfigurationContext,
  } from 'Utility/companies/settings/domainConfig/context';
  import {Button} from 'Catalyst/components/Button';
  import {Icon} from 'Catalyst/components/Icon';
  import {getConfiguredDomains} from 'Utility/companies/settings/domainConfig/requests';
  import {type CompanyDomain} from 'Types/Company/domains';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {getEnvironmentVariable} from 'Utility/document';
  import Table from 'Components/Company/Settings/CompanyDomains/Table/Table.svelte';
  import {handleVerifyStatus} from 'Utility/companies/settings/domainConfig/verify';

  const {companyId, viewState} = getDomainConfigurationContext();
  const proxyUrl = getEnvironmentVariable('SVELTE_APP_PROXY_FALLBACK_URL');

  const onCancel = (): void => {
    $viewState = DomainConfigViewState.CONFIGURED_DOMAINS;
  };

  let configuredDomains: Array<CompanyDomain> = [];

  const fetchDomains = async (): Promise<void> => {
    const result = await getConfiguredDomains(companyId);
    configuredDomains = result.configuredDomains;
  };

  const onVerify = async (): Promise<void> => {
    await handleVerifyStatus(configuredDomains, companyId);
    $viewState = DomainConfigViewState.CONFIGURED_DOMAINS;
  };
</script>

<div class="dns-record" data-testid="configured-domains">
  {#await fetchDomains()}
    <div class="spinner-wrapper"><Spinner size="sm" /></div>
  {:then}
    <div class="header">
      <h3 class="heading">DNS Record</h3>
    </div>

    <div class="dns-record-message" data-testid="dns-record-message">
      <span class="banner-icon">
        <Icon name="info" density="compact" size="16dp" />
      </span>
      <span class="banner-text">
        Add these records to the domain on your domain providers website.
        <a
          href={'https://knowledgebase.dealmaker.tech/hc/en-us/articles/29681868451348-Dedicated-Domain-Setup'}
          target="_blank"
          class="type-link">Click here</a
        > to know more about adding domain.
      </span>
    </div>

    <div class="dns-record-table-wrapper">
      <Table>
        <svelte:fragment slot="header">
          <tr>
            <th>Type</th>
            <th>Name</th>
            <th>Value</th>
          </tr>
        </svelte:fragment>
        <svelte:fragment slot="body">
          {#each configuredDomains as configuredDomain}
            <tr>
              <td class="dns-type-cell" data-testid="dns-record-type">
                <a
                  href={`https://${proxyUrl}`}
                  target="_blank"
                  class="description-link">CNAME</a
                >
              </td>
              <td data-testid="dns-name-cell">{configuredDomain.subdomain}</td>
              <td data-testid="dns-value-cell">{proxyUrl}</td>
            </tr>
          {/each}
        </svelte:fragment>
      </Table>
    </div>
  {/await}
  <div class="form-actions">
    <Button
      label="Cancel"
      on:click={onCancel}
      size="md"
      style="tonal"
      data-testid="cancel-button"
    />
    <Button
      label="Verify"
      type="submit"
      on:click={onVerify}
      size="md"
      style="filled"
      data-testid="verify-button"
    />
  </div>
</div>

<style lang="postcss">
  .banner-text {
    color: #677893;
    font-size: 0.875rem; /* 14px */
    font-style: normal;
    font-weight: 400;
    line-height: 1.25rem; /* 20px */
  }

  .description-link {
    color: #aa6795;
    font-size: 0.875rem; /* 14px */
    font-style: normal;
    font-weight: 400;
    line-height: 1.25rem; /* 20px */
  }

  .type-link {
    color: #2e9990;
    font-size: 0.875rem; /* 14px */
    font-style: normal;
    font-weight: 500;
    line-height: 1.25rem; /* 20px */
  }

  .dns-record-table-wrapper {
    max-width: 100%;
    overflow: auto;
  }

  .dns-record {
    display: flex;
    flex-direction: column;
    gap: 1rem; /* 16px */
  }

  .header {
    display: flex;
    justify-content: space-between;
  }

  .dns-record-message {
    display: flex;
    gap: 0.75rem; /* 12px */
    padding: 0.75rem; /* 12px */
    border-radius: 0.5rem; /* 8px */
    background-color: #faf6f9;

    & .banner-icon {
      color: #aa6795;
    }

    & .banner-text {
      color: #677893;
    }
  }
</style>
