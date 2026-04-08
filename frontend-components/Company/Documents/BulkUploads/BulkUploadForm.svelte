<script lang="ts">
  import FilesBadges from 'Components/Company/Documents/BulkUploads/FilesBadges.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import Select from 'Components/Common/FormManager/Select.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import {
    bulkUploadFileList,
    bulkUploadFilesStatus,
    currentBulkUpload,
  } from 'Store/engage/issuer/CompanyBulkUploadsStore';
  import {
    DOCUMENT_TYPES,
    uploadFiles,
    validationSchema,
    validateFile,
    createBulkUpload,
    populateFileValidationsAlert,
  } from 'Utility/companies/engage/DocumentUtilities';
  import UploadFileIcon from 'Components/Common/icons/UploadFile.svelte';

  import {currentCompany} from 'Store/companiesStore';
  import {alerts} from 'Store/globalStore';
  import UploadingProgress from 'Components/Company/Documents/BulkUploads/UploadingProgress.svelte';
  import ShareModal from 'Components/Company/Documents/BulkUploads/ShareModal.svelte';
  import type {IEntityContentJson} from '@beefree.io/sdk/types';

  export let inProgress: boolean = false;

  let files: FileList;
  let uploadType: string = 'shareholder';
  let uploadName: string = '';
  let isFileUploaded: boolean = false;
  let documentType: string = '';
  let filesInput: HTMLInputElement;
  let filesUploaded: boolean = false;
  let loading: boolean = false;
  let executedFiles: number = 0;
  let executionRunning = false;
  let batches = [];
  let isValid: boolean = false;
  let totalFiles: number = 0;
  let shareModalOpen: boolean = false;
  let sendNotification: boolean = false;
  let jsonNotificationMessage: IEntityContentJson;
  let sendConfidentialEmail: boolean = false;

  const notificationMessage: string = '';
  const batchSize = 5;

  const onFilesSelected = (event: Event) => {
    const input = event.target as HTMLInputElement;

    const invalidSizeFiles: string[] = [];
    const invalidTypeFiles: string[] = [];

    Array.from(input.files).forEach(file => {
      const {invalidSize, invalidType} = validateFile(file);

      if (!invalidSize && !invalidType) {
        filesUploaded = true;
        $bulkUploadFileList = [...$bulkUploadFileList, file];
        return;
      }

      if (invalidSize) invalidSizeFiles.push(file.name);
      if (invalidType) invalidTypeFiles.push(file.name);
    });

    populateFileValidationsAlert(invalidSizeFiles, invalidTypeFiles);
  };

  const onShare = async (): Promise<void> => {
    await createBulkUpload(
      $currentCompany.id,
      uploadType,
      documentType,
      uploadName,
      sendNotification,
      notificationMessage,
      jsonNotificationMessage,
      sendConfidentialEmail
    );
    shareModalOpen = false;
    $currentBulkUpload?.id ? onSuccessfulBulkUpload() : onError();
  };

  const onSuccessfulBulkUpload = (): void => {
    inProgress = true;
    loading = true;
    executedFiles = 0;
    batches = [];
    $bulkUploadFilesStatus = [];
    totalFiles = $bulkUploadFileList.length;
    while ($bulkUploadFileList.length) {
      batches.push($bulkUploadFileList.splice(0, batchSize));
    }
    executionRunning = true;
  };

  const onError = (): void => {
    alerts.add(
      'danger',
      'Something went wrong and the upload process could not be executed.'
    );
  };

  const processFiles = async () => {
    executionRunning = false;
    const index = Math.trunc(executedFiles / batchSize);

    if (index >= batches.length || !batches[index]) {
      loading = false;
      executionRunning = false;
      return;
    }

    try {
      await uploadFiles(batches[index]);
      executedFiles += batches[index].length;
    } catch (error) {
      console.error('Error processing batch', {index, error});
      alerts.add('danger', 'An error occurred while uploading files');
      loading = false;
      executionRunning = false;
    }
  };

  const toggleModal = (): boolean => (shareModalOpen = !shareModalOpen);

  const clearForm = (): void => {
    batches = [];
    $bulkUploadFilesStatus = [];
    isFileUploaded = false;
    executionRunning = false;
    uploadName = '';
    uploadType = 'shareholder';
    documentType = '';
    loading = false;
    inProgress = false;
    filesUploaded = false;
    bulkUploadFileList.set([]);
    currentBulkUpload.set(null);
    if (filesInput) filesInput.value = '';
  };

  $: {
    if (loading && executionRunning && files && batches.length > 0) {
      processFiles();
    } else if (loading && batches.length === 0) {
      loading = false;
    }
  }

  $: executionRunning =
    executedFiles < totalFiles &&
    executedFiles === Object.keys($bulkUploadFilesStatus).length;
</script>

{#if inProgress}
  <UploadingProgress {totalFiles} onCancel={clearForm} />
{:else}
  <Form schema={validationSchema} id="bulk-upload" bind:valid={isValid}>
    <div
      data-testid="upload-name-input-container"
      class="upload-name-input-container"
    >
      <span class="upload-name-label"> Upload name </span>
      <Input
        name="upload_name"
        placeholder="e.g. Reg CF shareholder files"
        bind:value={uploadName}
        class="upload-name-input"
      />
      <span class="upload-name-input-subtext">
        Your equity-holders will see this while viewing the file.
      </span>
    </div>
    <div
      data-testid="file-input-container"
      class="bulk-upload-container"
      class:file-uploaded-container={isFileUploaded}
    >
      <input
        multiple
        required
        data-testid="file-input"
        bind:this={filesInput}
        type="file"
        accept=".jpeg,.png,.csv,.pdf"
        name="files"
        on:change={onFilesSelected}
        bind:files
      />
      <div class="upload-icon">
        <UploadFileIcon />
      </div>
      <div class="file-input-text">
        <span class="file-input-upload-text"> Click here to upload </span> or drag
        and drop
      </div>
      <div class="subtext">
        Max file size of 5MB per file · .pdf .csv .png .jpeg files supported
      </div>
    </div>
    <FilesBadges />
    <div class="flex-container">
      <div class="flex-child">
        <p class="text-tip">
          Please select whose ID's will be used in the file
        </p>
        <div>
          <input
            type="radio"
            id="shareholder_id"
            name="uploadable_type"
            value="shareholder"
            bind:group={uploadType}
            checked={uploadType === 'shareholder'}
            disabled={!filesUploaded}
            data-testid="shareholder-id"
          />
          <Tooltip
            tooltipText="Documents shared using Shareholder ID will appear on the Documents Tab"
          >
            <label class="select-label" for="shareholder_id"
              >Shareholder ID</label
            >
          </Tooltip>
        </div>
        <div>
          <input
            type="radio"
            id="investor_id"
            name="uploadable_type"
            value="investor"
            bind:group={uploadType}
            checked={uploadType === 'investor'}
            disabled={!filesUploaded}
            data-testid="investor-id"
          />
          <Tooltip
            tooltipText="Documents shared using Investor ID will appear on the Purchases Tab"
          >
            <label class="select-label" for="investor_id">Investor ID</label>
          </Tooltip>
        </div>
      </div>
      <div class="flex-child">
        <p class="text-tip">Please select the document type</p>
        <div class="type-select">
          <Select
            placeholder="Select document type"
            name="document_type"
            items={DOCUMENT_TYPES}
            labelField="label"
            valueField="value"
            bind:value={documentType}
            newLayout={true}
            disabled={!filesUploaded}
          />
        </div>
      </div>
    </div>
    <div class="buttons-container">
      <Button
        disabled={!filesUploaded}
        class="my-1"
        id="cancel"
        on:click={() => {
          clearForm();
        }}>Cancel</Button
      >
      <ShareModal
        disabled={!filesUploaded || !isValid}
        {onShare}
        {toggleModal}
        {loading}
        {shareModalOpen}
        bind:jsonNotificationMessage
        bind:sendNotification
        bind:sendConfidentialEmail
      />
    </div>
  </Form>
{/if}

<style lang="postcss">
  .upload-name-input-container {
    margin: 0 0 1.5rem 0;
    color: #667085;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.25rem;
    width: 100%;

    @media screen and (min-width: 992px) {
      width: 50%;
    }
  }

  .buttons-container {
    gap: 1rem;
  }

  .upload-name-label {
    color: #344054;
    font-weight: 500;
  }

  .bulk-upload-container {
    position: relative;
    display: flex;
    padding: 1rem 1.5rem;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: 0.5rem;
    border: 1px dashed #2e9990;
    background: #fff;

    & > input[type='file'] {
      opacity: 0;
      display: flex;
      justify-content: flex-end;
      position: absolute;
      height: 100%;
      width: 100%;
      cursor: pointer;
    }
  }

  .file-input-text {
    margin-top: 0.75rem;
    margin-bottom: 0.25rem;
    font-weight: 600;
    font-size: 1.5rem;
    color: #667085;
    text-align: center;
  }

  .file-input-upload-text {
    color: #257a73;
  }

  .subtext {
    display: flex;
    flex-direction: column;
    align-self: stretch;
    color: #667085;
    text-align: center;
    font-weight: 400;
  }

  .upload-icon {
    margin-top: 1rem;
  }

  .select-label {
    font-size: 0.875rem;
    line-height: 1.5rem;
    color: #262626;
    flex: none;
    order: 1;
    flex-grow: 0;
  }

  .text-tip {
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: #101828;
    flex: none;
    order: 0;
    flex-grow: 0;
  }

  .type-select {
    display: flex;
    height: 2.75rem;
    width: 45%;
    min-width: 13rem;
    flex-direction: column;
    background-color: white;
    border-radius: 0.25rem;
  }

  .flex-container {
    display: flex;
    margin-top: 1.5rem;
  }

  @media screen and (max-width: 668px) {
    .flex-container {
      flex-direction: column;
    }

    .type-select {
      width: 100%;
    }

    .buttons-container {
      flex-direction: column-reverse;
    }

    .flex-child {
      margin-bottom: 1.5rem;
    }
  }

  .flex-child {
    flex: 1;
  }

  .buttons-container {
    justify-content: center;
    display: flex;
  }
</style>
