<script lang="ts">
  import DocumentUploadInput from 'Components/AgreementTab/DocumentUpload/locals/DocumentUploadInput.svelte';
  import {alerts} from 'Store/globalStore';
  import {uploadSupportingDocument} from 'Utility/agreements/requests';
  import UploadInfoBar from 'Components/AgreementTab/DocumentUpload/locals/UploadInfoBar.svelte';
  import FileUploadProgress from 'Components/AgreementTab/DocumentUpload/locals/FileUploadProgress.svelte';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import {
    additionalDocumentsStore,
    refreshDocuments,
  } from 'Store/deals/agreements/documentsStore';
  import {onMount} from 'svelte';

  let file: File;
  let uploading: boolean = false;

  $: uploadCount = $additionalDocumentsStore.length;

  const acceptedFileTypes: string =
    'application/octet-stream, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/pdf, image/png, image/jpg, image/jpeg';

  const handleChange = async (files: FileList) => {
    file = files[0];

    if (!file) return;

    uploading = true;

    const response = await uploadSupportingDocument(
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

    file = undefined;
    uploading = false;
  };

  onMount(() => {
    refreshDocuments($offeringDetailsStore.id);
  });
</script>

<div class="additional-documents-wrapper">
  <div class="additional-documents">
    <p
      class="additional-documents-description"
      data-testid="additional-documents-description"
    >
      Attach a term sheet, investor presentation, or any other helpful documents
      for your investors.
    </p>
    <div class="d-flex flex-column">
      {#if file && uploading}
        <FileUploadProgress {file} />
      {:else}
        <DocumentUploadInput
          on:change={event => handleChange(event.detail)}
          {acceptedFileTypes}
        />
        {#if uploadCount}
          <UploadInfoBar {uploadCount} showViewAllButton={false} />
        {/if}
      {/if}
    </div>
  </div>
</div>

<style lang="scss">
  .additional-documents {
    align-items: flex-start;
    align-self: stretch;
    display: flex;
    gap: 1rem;
  }

  .additional-documents-description {
    color: #667085;
    font-family: Inter, sans-serif;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.4285714;
  }

  .additional-documents-wrapper {
    border-top: 1px solid var(--gray-200, #eaecf0);
    padding-top: 1.5rem;
  }
</style>
