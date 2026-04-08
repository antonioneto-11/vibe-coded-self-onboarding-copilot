<script lang="ts">
  import {onMount} from 'svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import GlobalAlert from 'Components/GlobalAlert.svelte';
  import QueryClientProvider from 'Components/QueryClient/Provider.svelte';
  import SetupStatusBanner from './views/SetupStatusBanner.svelte';
  import type {DividendSetupStatus} from 'Utility/companies/dividends/types';
  import {getDividendSetupStatus} from 'Utility/companies/dividends/api';
  import {alerts} from 'Store/globalStore';

  export let companyId: number;
  export let isUnifiedIssuerNavFlagEnabled = false;

  if (isUnifiedIssuerNavFlagEnabled) {
    newStyleStore.set(isUnifiedIssuerNavFlagEnabled);
  }

  let setupStatus: DividendSetupStatus | null = null;
  let loading = true;

  const fetchSetupStatus = async () => {
    loading = true;
    try {
      setupStatus = await getDividendSetupStatus(companyId);
    } catch (error) {
      console.error(error);
      alerts.add('danger', 'Failed to load setup status.', true, true);
    } finally {
      loading = false;
    }
  };

  onMount(() => {
    fetchSetupStatus();
  });
</script>

<CatalystApp>
  <QueryClientProvider>
    <GlobalAlert />
    <div
      class="max-w-[1200px] mx-auto px-6 py-8"
      data-testid="financial-account-setup-container"
    >
      <div class="flex justify-between items-start mb-6">
        <div>
          <h1 class="text-2xl font-semibold text-neutral-900 m-0">Dividends</h1>
          <p class="text-sm text-neutral-500 mt-1 mb-0">
            Set up your financial account for dividend payments.
          </p>
        </div>
      </div>

      {#if loading}
        <div class="flex items-center justify-center py-12">
          <p class="text-sm text-neutral-500">Loading setup status...</p>
        </div>
      {:else if setupStatus}
        <SetupStatusBanner
          status={setupStatus}
          {companyId}
          on:updated={fetchSetupStatus}
        />
      {/if}
    </div>
  </QueryClientProvider>
</CatalystApp>
