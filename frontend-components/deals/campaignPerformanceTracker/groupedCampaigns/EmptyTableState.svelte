<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';

  export let isLoadingIssuers: boolean = false;
</script>

<div
  class="flex flex-col items-center min-h-80 justify-center px-6 py-10 bg-white border border-[#E7EAEF] rounded-xl w-full"
  data-testid={!isLoadingIssuers
    ? 'cpt-filters-required-message'
    : 'cpt-loading-data-message'}
>
  <Icon name="article" size="40dp" class="text-[#CED4DE]" />

  <div class="flex flex-col items-center justify-center">
    {#if isLoadingIssuers}
      <p class="text-sm text-[#6F7171]">Please wait while we load the data.</p>
    {:else}
      <h3 class="mb-1 text-xl font-medium text-[#4C4C4C]">
        Need more information to load data
      </h3>
      <p class="text-sm text-[#6F7171]">
        Please select an Issuer for us to load data.
      </p>
    {/if}
  </div>
</div>
