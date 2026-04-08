<script lang="ts">
  import DocumentUploadInput from 'Components/AgreementTab/DocumentUpload/locals/DocumentUploadInput.svelte';
  import {alerts} from 'Store/globalStore';
  import UploadInfoBar from './locals/UploadInfoBar.svelte';
  import FileUploadProgress from './locals/FileUploadProgress.svelte';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import {refreshDocuments} from 'Store/deals/agreements/documentsStore';
  import {uploadTermsAndConditions} from 'Utility/agreements/requests';
  import {navLinksStore} from 'Store/navLinksStore';

  export let title = '';

  let uploadCount: number = 0;
  let file: File;
  let uploading: boolean = false;

  const acceptedFileTypes: string =
    'application/octet-stream, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/pdf, image/png, image/jpg, image/jpeg';

  const handleChange = async (files: FileList) => {
    file = files[0];

    if (!file) return;

    uploading = true;

    const response = await uploadTermsAndConditions(
      $offeringDetailsStore.id,
      file
    );

    if (response?.ok) {
      alerts.add('success', 'File successfully uploaded.', true);
      uploadCount++;
    } else {
      const parsedResponse = await response.json();
      const errorMessage = `File upload failed with error: ${parsedResponse.error}`;

      alerts.add('danger', errorMessage, true, true);
    }

    refreshDocuments($offeringDetailsStore.id);
    await navLinksStore.fetchNavLinks();

    file = undefined;
    uploading = false;
  };
</script>

<div id="terms-and-conditions" class="outer-container">
  <div class="terms-conditions">
    <div>
      {#if title}
        <div class="title">{title}</div>
      {/if}
      <p class="terms-description">
        Use Arial font (11pt size) to stay consistent with DealMaker templates.
      </p>
    </div>
    <div class="d-flex flex-column">
      {#if file && uploading}
        <FileUploadProgress {file} />
      {:else}
        <DocumentUploadInput
          on:change={event => handleChange(event.detail)}
          {acceptedFileTypes}
        />
        {#if uploadCount}
          <UploadInfoBar {uploadCount} />
        {/if}
      {/if}
    </div>
  </div>
</div>

<style>
  .outer-container {
    align-items: flex-start;
    align-self: stretch;
    background: #fcfcfd;
    border-bottom: 1px solid #eaecf0;
    border-top: 1px solid #eaecf0;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding-bottom: 1.5rem;
    padding-top: 1.5rem;
  }

  .terms-conditions {
    align-items: flex-start;
    align-self: stretch;
    display: flex;
    gap: 1rem;
  }

  .title {
    color: #344054;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.5555555;
    margin-bottom: 1rem;
  }

  .terms-description {
    color: #667085;
    font-family: Inter, sans-serif;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.4285714;
  }
</style>
