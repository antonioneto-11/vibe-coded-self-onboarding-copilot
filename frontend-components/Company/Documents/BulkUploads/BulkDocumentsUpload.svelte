<script lang="ts">
  import BulkUploadForm from 'Components/Company/Documents/BulkUploads/BulkUploadForm.svelte';
  import ReferenceFilesButtons from 'Components/Company/Documents/BulkUploads/ReferenceFilesButtons.svelte';

  let inProgress: boolean = false;

  $: labelColor = inProgress ? 'loading-color' : 'warning-color';
  $: bannerText = inProgress
    ? 'Please don’t leave this page till the upload is complete.'
    : 'Please use the following naming format in order to automatically associate an ID to a shareholder: <Equityholder ID>.filename.ext';
</script>

<div>
  <div data-testId="bulk-upload-container">
    <div class="main-label box {labelColor}" data-testId="main-label">
      {bannerText}
    </div>
    <div class="form-container box box-color">
      <BulkUploadForm bind:inProgress />
    </div>
    <div class="export-container box box-color">
      <ReferenceFilesButtons />
    </div>
  </div>
</div>

<style lang="postcss">
  .form-container {
    padding: 1.5rem;
  }

  .export-container {
    min-height: 9rem;
    padding-bottom: 1rem;
  }

  .box-color {
    background: #f2f4f7;
  }

  .warning-color {
    background: #fff4ed;
  }

  .loading-color {
    background: #eaf5f4;
  }

  .box {
    border-radius: 1rem;
    max-width: 69rem;
    height: 100%;
    width: 100%;
    margin: 1.5rem 1rem 0 0;
  }

  .main-label {
    border-radius: 0.5rem;
    min-height: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    font-weight: 500;
    line-height: 1.5rem;
    color: #344054;
    padding: 0.65rem;
  }
</style>
