<script lang="ts">
  import Button from 'Components/Common/Form/Button.svelte';
  import ProgressBarContainer from 'Components/Company/Documents/BulkUploads/ProgressBarContainer.svelte';
  import {bulkUploadFilesStatus} from 'Store/engage/issuer/CompanyBulkUploadsStore';
  import {currentBulkUploadTab} from 'Store/engage/issuer/CompanyBulkUploadsStore';

  export let totalFiles: number = 0;
  export let onCancel: () => void;

  $: uploadedFiles = Object.keys($bulkUploadFilesStatus).length;
  let completed: boolean = false;

  // this will be removed after receive response for API POST call for bulk_upload endpoint
  const date = new Date();
  const title = date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  });

  const seeDetails = () => {
    currentBulkUploadTab.set('bulk_upload_history');
  };

  $: progress = Math.trunc((uploadedFiles / totalFiles) * 100);
  $: filesProgress = `${uploadedFiles}/${totalFiles} files uploaded`;
</script>

<ProgressBarContainer {progress} {filesProgress} {title} bind:completed />

<div class="button-container" data-testid="button-container">
  {#if !completed}
    <Button
      on:click={onCancel}
      id="cancel"
      class="btn btn-outline-primary btn-md"
    >
      Cancel upload
    </Button>
  {:else}
    <div class="button-container-finish">
      <Button
        on:click={onCancel}
        id="start-over"
        class="btn btn-outline-primary btn-md"
      >
        Upload more files
      </Button>
      <Button on:click={seeDetails} id="details" class="btn btn-primary btn-md">
        View uploaded files
      </Button>
    </div>
  {/if}
</div>

<style lang="postcss">
  .button-container {
    display: flex;
    flex-direction: row;
    justify-content: center;
    width: 100%;
    height: 100%;
    margin-top: 2rem;
    margin: 1rem;
  }

  .button-container {
    display: flex;
    flex-direction: row;
    justify-content: center;
    width: 100%;
    height: 100%;
    margin-top: 2rem;
  }
</style>
