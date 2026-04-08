<script lang="ts">
  import type {Company} from 'Utility/companies/entity';
  import {
    initDomainConfigurationContext,
    DomainConfigViewState,
  } from 'Utility/companies/settings/domainConfig/context';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import ConfiguredDomains from 'Components/Company/Settings/CompanyDomains/ConfiguredDomains.svelte';
  import CreateConfiguration from 'Components/Company/Settings/CompanyDomains/CreateConfiguration.svelte';
  import DnsRecord from 'Components/Company/Settings/CompanyDomains/DnsRecord.svelte';

  export let company: Company;

  const {viewState} = initDomainConfigurationContext(Number(company.id));
</script>

<CatalystApp>
  {#if $viewState === DomainConfigViewState.CONFIGURED_DOMAINS}
    <ConfiguredDomains />
  {:else if $viewState === DomainConfigViewState.ADD_DOMAIN}
    <CreateConfiguration />
  {:else if $viewState === DomainConfigViewState.DNS_RECORD}
    <DnsRecord />
  {/if}
</CatalystApp>
