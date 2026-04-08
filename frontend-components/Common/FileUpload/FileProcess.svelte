<script lang="ts">
  import {onMount} from 'svelte';
  import {createProgressBar} from './createProgressBar';
  import {uploadedFileList} from 'Store/common/FileUpload/uploadFilesStore';
  import type {
    FileUpload,
    ProgressBarLineProps,
  } from 'Types/common/FileUpload/types';

  export let uploadedFile: FileUpload;
  export let progressBarLineProps: ProgressBarLineProps;

  let progressBar;
  let interval;

  let progress: number = 0;

  const progressBarContainerId = uploadedFile.progressBarContainerId;

  const updateProgress = (step, intervalTime) => {
    clearInterval(interval);

    if (progress < 1) {
      interval = setInterval(() => {
        progress += step;

        if (progress >= 1) {
          progress = 1;
          clearInterval(interval);
          uploadedFileList.finishUploadProcess(uploadedFile);
        }

        progressBar?.set(progress);
      }, intervalTime);
    }
  };

  const startProgress = () => {
    updateProgress(0.01, 100);
  };

  const finishProgress = () => {
    updateProgress(0.04, 25);
  };

  onMount(() => {
    progressBar = createProgressBar(
      progressBarContainerId,
      progressBarLineProps
    );
    progressBar?.set(0);
  });

  $: if (uploadedFile.uploading) {
    uploadedFileList.resetUpload(uploadedFile);
    startProgress();
  } else if (!uploadedFile.uploading && progress < 1) {
    finishProgress();
  }
</script>

{#if uploadedFile.uploaded}
  <slot name="uploaded" />
{:else}
  <slot name="uploading" />
{/if}
