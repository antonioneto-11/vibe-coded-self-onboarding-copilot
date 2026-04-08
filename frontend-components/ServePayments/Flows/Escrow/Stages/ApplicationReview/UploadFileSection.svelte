<script lang="ts">
  import {alerts} from 'Store/globalStore';
  import {uploadedFileList} from 'Store/payments/onboarding/escrowApplicationStore';

  import {uploadFile} from 'Utility/payments/onboarding/escrowApplication';

  import FileUploadSelector from 'Components/Common/FileUploadSelector.svelte';
  import UploadedFile from 'Components/ServePayments/Flows/Escrow/Stages/ApplicationReview/UploadedFile.svelte';

  export let isLoading: boolean = false;

  const allowMultipleFiles: boolean = false; // Bulk upload is not supported

  const onFilesSelected = async (files: FileList) => {
    Array.from(files).forEach(async file => {
      isLoading = true;
      try {
        const uploadedFile = await uploadFile(file);
        if (uploadedFile) {
          $uploadedFileList = [...$uploadedFileList, uploadedFile];
        }
      } catch (error) {
        alerts.add('danger', error.message, true, true);
      } finally {
        isLoading = false;
      }
    });
  };
</script>

<FileUploadSelector {isLoading} {onFilesSelected} {allowMultipleFiles} />

{#if $uploadedFileList.length > 0}
  <div class="uploaded-files-container" data-testid="uploaded-files">
    {#each $uploadedFileList as uploadedFile}
      <UploadedFile bind:isLoading {uploadedFile} />
    {/each}
  </div>
{/if}

<style>
  .uploaded-files-container {
    display: flex;
    padding: 1rem 1.5rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    align-self: stretch;
    border-radius: 0.25rem;
    border: 1px solid var(--gray-200, #eaecf0);
    background: var(--base-white, #fff);
  }
</style>
