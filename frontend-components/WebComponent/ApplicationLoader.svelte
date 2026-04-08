<script lang="ts">
  import {loadAppSettings} from 'Store/environment';
  import {
    embeddedWebComponent,
    hostUrl,
    isEmbedded,
  } from 'Store/embedded/embeddedFlowStore';

  import LoadingSpinner from 'Components/ui/LoadingSpinner.svelte';
  import {apiRequestBaseUrl} from 'Store/InvestorFlowStore';

  export let host: string;
  hostUrl.set(host);

  const apiUrl: URL = new URL('/api', host);

  apiRequestBaseUrl.set(apiUrl);
  embeddedWebComponent.set(true);
  isEmbedded.set(true);
</script>

{#await loadAppSettings()}
  <LoadingSpinner />
{:then}
  <slot />
{/await}
