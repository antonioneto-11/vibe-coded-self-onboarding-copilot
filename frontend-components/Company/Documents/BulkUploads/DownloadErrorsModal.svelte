<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import WarningIcon from 'Components/Company/Common/icons/WarningIcon.svelte';
  import type {BulkUploadResponse} from 'Utility/companies/engage/DocumentUtilities';
  import {
    downloadErrorsList,
    getBulkUploadErrors,
  } from 'Utility/companies/engage/DocumentUtilities';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {currentCompany} from 'Store/companiesStore';
  import type {BulkUploadDetail} from 'Store/engage/issuer/CompanyBulkUploadsStore';

  export let downloadErrorsModalOpen: boolean = false;
  export let toggleModal: Function;
  export let bulkUpload: BulkUploadResponse;

  let bulkUploadErrors: BulkUploadDetail[] = [];

  $: errorsLabel = bulkUploadErrors?.length === 1 ? 'error' : 'errors';

  const fetchErrorsList = async (): Promise<void> => {
    bulkUploadErrors = await getBulkUploadErrors(
      $currentCompany.id,
      bulkUpload.id
    );
  };
</script>

<Modal
  centered
  isOpen={downloadErrorsModalOpen}
  newLayout
  mediumContent
  close={toggleModal}
  id="downloadErrorsModal"
>
  <div slot="title">
    <div class="header-error-icon"><WarningIcon color="#B42318" /></div>
    <h6 class="download-errors-modal-header">
      {bulkUploadErrors?.length}
      {errorsLabel} while uploading
    </h6>
    <span class="download-errors-modal-subheader"
      >We faced the following errors while uploading <span
        >{bulkUpload.upload_name}</span
      >.</span
    >
  </div>
  <div slot="content">
    {#await fetchErrorsList()}
      <Spinner size="md" />
    {:then}
      {#if bulkUploadErrors.length}
        <ul class="errors-list" data-testid="errors-list">
          {#each bulkUploadErrors as detail}
            <li class="errors-list-item" title={detail.file_name}>
              <span class="file-name">{detail.file_name}</span>
              <span class="file-error">
                <WarningIcon color="#B42318" />
                {detail.readable_status}
              </span>
            </li>
          {/each}
        </ul>
      {:else}
        <div>There are no errors to show</div>
      {/if}
    {/await}
  </div>
  <div slot="footer" class="footer-container">
    <Button
      class="btn btn-primary btn-m btn-block submit-button"
      id="close-modal-button"
      label="Download the file with errors"
      type="button"
      disabled={bulkUploadErrors?.length === 0}
      on:click={() =>
        downloadErrorsList(bulkUploadErrors, bulkUpload.upload_name)}
    />
  </div>
</Modal>

<style lang="postcss">
  .header-error-icon {
    display: flex;
    width: 3rem;
    height: 3rem;
    justify-content: center;
    align-items: center;
    border-radius: 1.75rem;
    border: 8px solid #fef3f2;
    background: #fee4e2;
  }

  .footer-container {
    margin: auto;
    width: 100%;
  }

  .download-errors-modal-header {
    padding-top: 1.25rem;
    color: #101828;
    font-size: 1.125rem;
    font-weight: 500;
  }

  .download-errors-modal-subheader {
    color: #667085;
    font-size: 0.875rem;

    & > span {
      color: #101828;
      font-weight: 600;
      word-break: break-all;
    }
  }

  .errors-list {
    padding: 0 1rem 0 0;
    max-height: 50vh;
    overflow-y: scroll;
    margin-right: -1rem;
  }

  .errors-list::-webkit-scrollbar {
    width: 0.4rem;
  }

  .errors-list::-webkit-scrollbar-thumb {
    background-color: #667085;
    border-radius: 6px;
  }

  .errors-list::-webkit-scrollbar-thumb:hover {
    background-color: #101828;
  }

  .errors-list:not(:hover)::-webkit-scrollbar-thumb,
  .errors-list:not(:hover)::-webkit-scrollbar-track {
    display: none;
  }

  .errors-list-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 0;
    list-style: none;
    border-bottom: solid 0.0625rem #eaecf0;
    color: #1d2939;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
    flex-grow: 1;

    & .file-name {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    & .file-error {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      min-width: 12.125rem;
      color: #b42318;
      white-space: nowrap;
      margin-left: 0.25rem;
    }
  }

  .errors-list-item:last-child {
    border-bottom: none;
  }
</style>
