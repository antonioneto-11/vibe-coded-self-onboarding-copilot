<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import FileUploadIcon from 'Components/AgreementTab/DocumentUpload/locals/FileUploadIcon.svelte';
  import UploadFileIcon from 'Components/Common/icons/UploadFile.svelte';
  import {humanizeFileSize} from 'Utility/humanizeFileSize';

  export let name: string;

  let files: FileList;

  $: file = files && files[0];

  const dispatchEvent = createEventDispatcher();

  const handleChange = (): void => {
    dispatchEvent('logoUpload', files);
  };
</script>

<div class="document-upload-box">
  <input
    bind:files
    accept="image/jpeg, image/png"
    class="w-100 h-100"
    {name}
    required
    type="file"
    data-testid="file-upload-input"
    on:change={handleChange}
  />
  {#if file}
    <div class="upload-preview-container" data-testid="container">
      <div class="d-flex align-items-center">
        <FileUploadIcon />
        <div class="d-flex flex-column ml-3 text-container">
          <div class="text truncate-text file-name">{file.name}</div>
          <div class="supporting-text truncate-text">
            {humanizeFileSize(file.size)}MB
          </div>
        </div>
      </div>
    </div>
  {:else}
    <div class="media">
      <div
        class="media-body d-flex align-items-center justify-content-center text"
      >
        <UploadFileIcon />
        <div class="ml-3">
          <p class="first-line">
            <span class="instruction-text">Click</span> or drag and drop
          </p>
          <p class="mb-0">JPG or PNG file (Max 20MB)</p>
        </div>
      </div>
    </div>
  {/if}
</div>

<style lang="scss">
  .document-upload-box {
    background: #ffffff;
    border-radius: 0.25rem;
    border: 1px solid #eaecf0;
    min-width: 18rem;
    position: relative;

    & > input[type='file'] {
      bottom: 0;
      cursor: pointer;
      left: 0;
      opacity: 0;
      position: absolute;
      right: 0;
      top: 0;
    }

    & > .media {
      padding: 1rem 1.5rem;
    }
  }

  .first-line {
    margin: 0;

    & > .instruction-text {
      color: #2e9990;
    }
  }

  .text {
    color: #667085;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
  }

  .upload-preview-container {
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

  .supporting-text {
    color: #475467;
  }

  .truncate-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .file-name {
    color: #257a73;
    font-weight: 500;
  }
</style>
