<script lang="ts">
  import ProgressBar from 'Components/Common/ProgressBar/ProgressBar.svelte';
  import UploadedFileIcon from 'Components/Common/icons/UploadedFile.svelte';
  import CheckCircle from 'Components/Common/icons/CheckCircle.svelte';

  export let progress: number = 0;
  export let filesProgress: string = '0/0';
  export let title: string = 'Uploading files';
  export let completed: boolean = false;

  $: completed = progress === 100;
</script>

<div class="progress-container">
  <div class="icon" data-testid="progress-container-icon">
    <UploadedFileIcon />
  </div>
  <div class="progress-bar-container" data-testid="progress-bar-container">
    <div class="title-progress-title" data-testid="title-progress-title">
      {title}
      {#if completed}
        <div class="completed-text" data-testid="completed-text">
          <CheckCircle /> Files uploaded successfully
        </div>
      {/if}
    </div>
    <div class="file-progress-title" data-testid="file-progress-title">
      {filesProgress}
    </div>
    <div class="progress-bar-row" data-testid="progress-bar-row">
      <ProgressBar {progress} />
      {progress}%
    </div>
  </div>
</div>

<style lang="postcss">
  .title-progress-title {
    color: #344054;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    display: flex;
    flex-direction: row;
    margin: 0.5rem;
  }

  .completed-text {
    color: #257a73;
    font-size: 0.875rem;
    margin-left: 0.5rem;
  }

  .file-progress-title {
    color: #475467;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 400;
  }

  .progress-container {
    line-height: 1.25rem;
    display: flex;
    flex-direction: row;
    background-color: #fff;
    max-width: 65.75rem;
    min-height: 8.75rem;
    width: 100%;
    height: 100%;
    padding: 1rem;
    border-radius: 0.25rem;
    border: 1px solid #eaecf0;
  }

  .progress-bar-container {
    margin-top: 0.5rem;
    width: 100%;
    height: 100%;
  }

  .progress-bar-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    color: #344054;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    gap: 0.5rem;
  }

  .icon {
    width: 2.5rem;
    height: 2.5rem;
    margin-right: 1rem;
  }
</style>
