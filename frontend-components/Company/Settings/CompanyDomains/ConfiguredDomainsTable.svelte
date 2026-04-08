<script lang="ts">
  import Table from 'Components/Company/Settings/CompanyDomains/Table/Table.svelte';
  import Row from 'Components/Company/Settings/CompanyDomains/Table/Row.svelte';

  import {
    CompanyDomainDnsStatus,
    CompanyDomainSslStatus,
    type CompanyDomain,
  } from 'Types/Company/domains';
  import {deleteDomain} from 'Utility/companies/settings/domainConfig/requests';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {
    DomainConfigViewState,
    getDomainConfigurationContext,
  } from 'Utility/companies/settings/domainConfig/context';

  export let configuredDomains: Array<CompanyDomain>;
  export let companyId: number;
  export let fetchDomains: () => Promise<void>;

  const {viewState} = getDomainConfigurationContext();

  let domainForDeletion: CompanyDomain = null;
  let confirmationOpen = false;

  const openConfirmation = (domain: CompanyDomain): void => {
    domainForDeletion = domain;
    confirmationOpen = true;
  };

  const closeConfirmation = (): void => {
    if (loading) return;
    confirmationOpen = false;
    domainForDeletion = null;
  };

  let loading = false;
  const handleDelete = async (): Promise<void> => {
    if (loading || !domainForDeletion) return;
    loading = true;
    const domainId = domainForDeletion.id;

    try {
      await deleteDomain(companyId, domainId);
      await fetchDomains();
    } catch (error) {
      console.error(error);
    } finally {
      loading = false;
      closeConfirmation();
    }
  };

  const handleView = () => {
    $viewState = DomainConfigViewState.DNS_RECORD;
  };
</script>

<div data-testid="configured-domains-table">
  <Table>
    <svelte:fragment slot="header">
      <tr>
        <th>Domain</th>
        <th>DNS status</th>
        <th>SSL status</th>
        <th class="actions-column" aria-label="Actions" />
      </tr>
    </svelte:fragment>
    <svelte:fragment slot="body">
      {#each configuredDomains as configuredDomain (configuredDomain.id)}
        <Row
          showActions
          domain={`${configuredDomain.subdomain}.${configuredDomain.domain}`}
          isDNSConnected={configuredDomain.dnsStatus ===
            CompanyDomainDnsStatus.Active}
          isSSLEnabled={configuredDomain.sslStatus ===
            CompanyDomainSslStatus.Active}
          domainId={configuredDomain.id}
          handleDelete={() => openConfirmation(configuredDomain)}
          {handleView}
        />
      {/each}
    </svelte:fragment>
  </Table>
</div>

<Modal
  data-testid="configured-domain-delete-modal"
  bind:open={confirmationOpen}
  size="sm"
  title="Delete configuration"
  on:close={closeConfirmation}
>
  <svelte:fragment slot="body">
    <p class="p-3 text-base leading-relaxed text-gray-500 dark:text-gray-400">
      Are you sure you want to delete the domain configuration for {`${domainForDeletion.subdomain}.${domainForDeletion.domain}`}?
    </p>
  </svelte:fragment>
  <svelte:fragment slot="footer">
    <Button label="Cancel" style="outlined" on:click={closeConfirmation} />
    <Button label="Delete domain" on:click={handleDelete} />
  </svelte:fragment>
</Modal>
