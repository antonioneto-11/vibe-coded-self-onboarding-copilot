<script lang="ts">
  import UploadDocumentsIcon from 'Components/Common/icons/UploadDocumentsIcon.svelte';

  export let file: File;
  export let progressBarContainerId: string = '';
</script>

<div
  class="document-uploading-container"
  data-testid="document-uploading-container"
>
  <UploadDocumentsIcon uploading={true} />

  <div class="document-uploading-info">
    <div class="document-uploading-info-file">
      {file.name}
    </div>
    <div class="document-uploading-info-text">Uploading file</div>

    <div
      id={progressBarContainerId}
      class="document-uploading-progress-bar"
      data-testid="document-uploading-container-progress-bar"
    />
  </div>
</div>

<style lang="scss">
  .document-uploading-container {
    display: flex;
    padding: 1rem;
    align-items: center;
    gap: 0.75rem;
    border-radius: 0.5rem;
    border: 1px solid #eaecf0;
    background: #fff;
    margin-top: 0.5rem;
  }

  .document-uploading-info {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .document-uploading-info-file {
    color: #344054;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
  }

  .document-uploading-info-text {
    color: #475467;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.25rem;
  }

  .document-uploading-progress-bar {
    display: flex;
    align-items: center;
    margin-top: 0.25rem;
  }
</style>
