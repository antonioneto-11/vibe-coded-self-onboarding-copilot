<script lang="ts">
  import {onMount} from 'svelte';
  import {currentCompany} from 'Store/companiesStore';
  import type {CompanyParams} from 'Store/companiesStore';
  import TabBar from 'Components/Company/Documents/BulkUploads/TabBar.svelte';

  import {companyDealsStore} from 'Store/engage/issuer/CompanyDealsStore';

  export let companyParams: CompanyParams;
  export let showBackButton: boolean = true;

  currentCompany.set(companyParams.currentCompany);

  onMount(async () => {
    await companyDealsStore.getCompanyDeals();
  });
</script>

{#if showBackButton}
  <div>
    <a
      class="btn btn-link mb-2"
      href="/companies/{$currentCompany.id}"
      data-testId="go-back-button"
      ><i class="fal fa-fw fa-sm fa-arrow-circle-left" />
      {$currentCompany.name}
    </a>
    <hr />
  </div>
{/if}
<div class="bulk-upload-container">
  <TabBar />
</div>

<style lang="postcss">
  .bulk-upload-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 1rem 1rem 1rem;
  }
</style>
