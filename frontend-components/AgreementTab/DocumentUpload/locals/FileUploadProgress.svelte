<script lang="ts">
  import {onMount} from 'svelte';
  import {uid} from 'uid';
  import FileUploadIcon from './FileUploadIcon.svelte';
  import {
    createProgressBar,
    createProgressBarWithPercent,
  } from './createProgressBar';
  import {humanizeFileSizeWithUnits} from 'Utility/humanizeFileSize';

  const progressBarContainerId = `progress-bar-${uid()}`;

  export let file: File;
  export let progressPercentage: number = 0.8;
  export let showPercentage: boolean = false;
  let progressBar;

  onMount(() => {
    try {
      progressBar = showPercentage
        ? createProgressBarWithPercent(progressBarContainerId)
        : createProgressBar(progressBarContainerId);
    } catch (error) {
      console.error('Failed to create progress bar:', error);
    }
  });

  $: progressBar?.animate(progressPercentage);
</script>

<div class="upload-progress-container" data-testid="container">
  <div class="d-flex align-items-center">
    <FileUploadIcon />
    <div class="d-flex flex-column ml-3 text-container">
      <div class="text truncate-text">{file.name}</div>
      <div class="supporting-text truncate-text">
        {humanizeFileSizeWithUnits(file.size)}
      </div>
    </div>
  </div>
  <div id={progressBarContainerId} class="d-flex mt-3" data-testid="bar" />
</div>

<style lang="scss">
  .upload-progress-container {
    background: #ffffff;
    border-radius: 0.25rem;
    border: 1px solid #eaecf0;
    font-size: 0.875rem;
    line-height: 1.4285714;
    padding: 1rem 1.5rem;
    width: 18rem;
  }

  .text-container {
    width: calc(100% - 3rem);
  }

  .text {
    color: #344054;
    font-weight: 500;
  }

  .supporting-text {
    color: #475467;
  }

  .truncate-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
