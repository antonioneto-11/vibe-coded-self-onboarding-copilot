<script lang="ts">
  import {onMount} from 'svelte';
  import Tabs from 'Components/Common/Tabs/TabNav.svelte';
  import BulkDocumentsUpload from 'Components/Company/Documents/BulkUploads/BulkDocumentsUpload.svelte';
  import BulkUploadHistory from 'Components/Company/Documents/BulkUploads/BulkUploadHistory.svelte';
  import type {TabItem} from 'Store/companiesStore';
  import {currentBulkUploadTab} from 'Store/engage/issuer/CompanyBulkUploadsStore';

  const tabItems: Array<TabItem> = [
    {label: 'Bulk documents upload', value: 'bulk_documents_upload'},
    {label: 'Bulk upload history', value: 'bulk_upload_history'},
  ];

  onMount(() => {
    $currentBulkUploadTab = tabItems[0].value;
  });
</script>

<div class="container tabs-container">
  <Tabs
    bind:activeTabValue={$currentBulkUploadTab}
    items={tabItems}
    fullWidth={true}
  />
  <div class="company-content" data-testid="company-content">
    {#if $currentBulkUploadTab === 'bulk_documents_upload'}
      <BulkDocumentsUpload />
    {:else if $currentBulkUploadTab === 'bulk_upload_history'}
      <BulkUploadHistory />
    {/if}
  </div>
</div>

<style lang="postcss">
  .tabs-container {
    width: 100%;
    padding: 0 1rem 1rem 1rem;

    & :global(.tab-container ul) {
      flex-wrap: initial;

      @media screen and (min-width: 768px) {
        flex-wrap: wrap;
      }
    }
  }
</style>
