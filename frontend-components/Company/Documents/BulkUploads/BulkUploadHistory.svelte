<script script lang="ts">
  import {onMount} from 'svelte';
  import BulkUploadItem from 'Components/Company/Documents/BulkUploads/BulkUploadItem.svelte';
  import {getBulkUploads} from 'Utility/companies/engage/DocumentUtilities';
  import type {BulkUploadResponse} from 'Utility/companies/engage/DocumentUtilities';
  import {currentCompany} from 'Store/companiesStore';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {bulkUploadFileList} from 'Store/engage/issuer/CompanyBulkUploadsStore';

  let bulkUploads: BulkUploadResponse[] = null;

  const setBulkUpload = async () => {
    bulkUploads = await getBulkUploads($currentCompany.id);
  };

  onMount(() => {
    bulkUploadFileList.set([]);
  });
</script>

<div class="history" data-testId="history">
  {#await setBulkUpload()}
    <Spinner />
  {:then}
    {#if bulkUploads.length}
      <div data-testId="bulk-uploads-list">
        {#each bulkUploads as bulkUpload}
          <BulkUploadItem {bulkUpload} />
        {/each}
      </div>
    {:else}
      <div class="empty-notice">There is no documents to show</div>
    {/if}
  {/await}
</div>

<style lang="postcss">
  .history {
    margin-top: 1.25rem;
  }

  .empty-notice {
    color: #101828;
    font-size: 14px;
  }
</style>
