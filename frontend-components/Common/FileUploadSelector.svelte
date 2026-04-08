<script lang="ts">
  import UploadFileIcon from 'Components/Common/icons/UploadFile.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';

  export let isLoading: boolean = false;
  export let onFilesSelected: Function; // will be passed a FileList
  export let allowMultipleFiles: boolean = false;

  const onSelect = (event: Event) => {
    const input = event.target as HTMLInputElement;
    onFilesSelected(input.files);
  };

  let fileInput: HTMLInputElement;
</script>

<div class="upload-container">
  <input
    multiple={allowMultipleFiles}
    data-testid="file-input"
    bind:this={fileInput}
    type="file"
    name="files"
    tabindex="0"
    disabled={isLoading}
    on:change={onSelect}
  />
  {#if isLoading}
    <div class="loading" data-testid="file-upload-selector-spinner">
      <Spinner size={'sm'} />
    </div>
  {:else}
    <div class="upload-icon" data-testid="file-upload-selector-icon">
      <UploadFileIcon />
    </div>
  {/if}
  <div class="file-input-text">
    <span class="file-input-upload-text"> Click here to upload </span> or drag and
    drop
  </div>
</div>

<style>
  .upload-container {
    position: relative;
    display: flex;
    padding: 1rem 1.5rem;
    flex-direction: column;
    align-items: center;
    align-self: stretch;
    justify-content: center;
    border-radius: 0.25rem;
    border: 1px solid var(--gray-200, #eaecf0);
    background: var(--base-white, #fff);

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

  .loading {
    height: 3rem;
    width: 3rem;
  }

  .upload-icon {
    height: 3rem;
    width: 3rem;
  }
</style>
