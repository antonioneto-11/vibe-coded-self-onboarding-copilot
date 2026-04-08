<script script lang="ts">
  import CheckCircleRounded from 'Components/Common/icons/CheckCircleRounded.svelte';
  import AlertCircle from 'Components/Common/icons/AlertCircle.svelte';
  import type {BulkUploadResponse} from 'Utility/companies/engage/DocumentUtilities';
  import {getBulkUpload} from 'Utility/companies/engage/DocumentUtilities';
  import Accordion from 'Components/Common/Accordion/Accordion.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {formattedStandardDate} from 'Utility/formattedDate';
  import {onMount} from 'svelte';
  import DownloadErrorsModal from 'Components/Company/Documents/BulkUploads/DownloadErrorsModal.svelte';
  import BulkUploadErrors from 'Components/Company/Documents/BulkUploads/BulkUploadErrors.svelte';

  export let bulkUpload: BulkUploadResponse;

  let unsubscribe;

  $: errorsLabel = bulkUpload.errors_count === 1 ? 'error' : 'errors';

  onMount(() => {
    startPollingBulkUpload();

    return () => {
      if (unsubscribe) clearInterval(unsubscribe);
    };
  });
  let downloadErrorsModalOpen: boolean = false;

  const startPollingBulkUpload = () => {
    if (bulkUpload.status !== 'completed') {
      unsubscribe = setInterval(async () => {
        const result = await getBulkUpload(
          bulkUpload.company_id,
          bulkUpload.id
        );

        if (result) {
          bulkUpload = result;
        }

        if (bulkUpload.status === 'completed') clearInterval(unsubscribe);
      }, 5000);
    }

    return unsubscribe;
  };

  const onDownloadErrors = (): boolean =>
    (downloadErrorsModalOpen = !downloadErrorsModalOpen);
</script>

<div class="bulk-upload-item">
  <h5 class="upload-date" data-testid="upload-date">
    {formattedStandardDate(bulkUpload.created_at)}
  </h5>
</div>
<Accordion>
  <div slot="header" class="bulk-upload flex-container">
    <div class="bulk-upload-info flex-container">
      <p class="batch-name" data-testid="batch-name">
        {bulkUpload.upload_name}
      </p>
      <div class="upload-info flex-container">
        {#if bulkUpload.status === 'pending'}
          <Spinner /> Pending
        {:else if bulkUpload.status === 'processing'}
          <Spinner /> Processing file
        {:else if bulkUpload.status === 'completed'}
          <CheckCircleRounded
          />{bulkUpload.success_count}/{bulkUpload.files_count} Uploaded successfully
        {:else if bulkUpload.status === 'failed'}
          <AlertCircle /><span class="failed-status">Failed</span>
        {/if}
      </div>
      {#if bulkUpload.errors_count > 0}
        <div class="errors flex-container" data-testid="errors-count">
          <AlertCircle />{bulkUpload.errors_count}
          {errorsLabel}
        </div>
      {/if}
    </div>
    {#if bulkUpload.errors_count > 0}
      <button
        on:click|stopPropagation={onDownloadErrors}
        class="download-button">Download errors</button
      >
    {/if}
  </div>
  <div slot="content">
    <BulkUploadErrors {bulkUpload} />
  </div>
</Accordion>
<DownloadErrorsModal
  {bulkUpload}
  {downloadErrorsModalOpen}
  toggleModal={onDownloadErrors}
/>

<style lang="postcss">
  .flex-container {
    display: flex;
  }

  .bulk-upload-item {
    display: flex;
    flex-direction: column;
  }

  .upload-date {
    color: #344054;
    font-size: 14px;
    font-weight: 500;
    line-height: 1.25rem;
    margin-bottom: 0.375rem;
  }

  .bulk-upload {
    align-items: flex-start;
    flex-direction: column;
    justify-content: space-between;
    width: calc(100% - 0.875rem);

    @media screen and (min-width: 992px) {
      flex-direction: row;
      align-items: center;
      width: calc(100% - 0.875rem);
    }
  }

  .bulk-upload-info {
    min-width: 0;
    width: 100%;
    flex-direction: column;
    justify-content: space-between;

    @media screen and (min-width: 992px) {
      flex-direction: row;
    }
  }

  .batch-name {
    color: #101828;
    font-weight: 400;
    line-height: 1.5rem;
    margin-bottom: 1rem;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    @media screen and (min-width: 992px) {
      margin-bottom: 0;
    }
  }

  .upload-info {
    align-items: center;
    margin-right: 1rem;
    margin-bottom: 1rem;
    white-space: nowrap;

    @media screen and (min-width: 992px) {
      margin-left: 1rem;
      margin-bottom: 0rem;
    }

    & :global(svg) {
      margin-bottom: 0.25rem;
      margin-right: 0.25rem;
    }

    & :global(.spinner-container) {
      min-height: unset;
    }

    & :global(.spinner) {
      border-top-width: 0.2rem;
      border-right-width: 0.2rem;
      border-bottom-width: 0.2rem;
      border-left-width: 0.2rem;
      margin-right: 0.5rem;
      height: 1.313rem;
      width: 1.313rem;
    }
  }

  .errors {
    color: #b42318;
    font-weight: 500;
    line-height: 1.5rem;
    white-space: nowrap;

    & :global(svg) {
      margin-bottom: 0.25rem;
      margin-right: 0.25rem;
    }
  }

  .download-button {
    margin-top: 1.25rem;
    border-radius: 4px;
    border: 1px solid #d0d5dd;
    background: #ffffff;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    padding: 8px 14px;
    width: 100%;
    z-index: 3;
    min-width: max-content;

    &:focus {
      outline: none;
    }

    @media screen and (min-width: 992px) {
      margin-right: 0.5rem;
      margin-top: 0.375rem;
      margin-bottom: 0.375rem;
      width: unset;
      margin-left: 0.5rem;
    }
  }

  .failed-status {
    color: #b42318;
    font-weight: 500;
  }
</style>
