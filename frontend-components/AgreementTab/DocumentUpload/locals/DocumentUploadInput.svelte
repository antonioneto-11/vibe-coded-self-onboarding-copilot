<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import UploadFileIcon from 'Components/Common/icons/UploadFile.svelte';

  export let acceptedFileTypes: string = 'application/pdf';
  let files: FileList;

  const dispatchEvent = createEventDispatcher();

  const handleChange = (): void => {
    dispatchEvent('change', files);
  };
</script>

<div class="document-upload-box">
  <input
    bind:files
    accept={acceptedFileTypes}
    class="w-100 h-100"
    name="terms_and_conditions"
    required
    type="file"
    on:change={handleChange}
    data-testid="file-upload-input"
  />
  <div class="media">
    <div
      class="media-body d-flex flex-column align-items-center justify-content-center text"
    >
      <UploadFileIcon />
      <p class="first-line">
        <span class="instruction-text">Click to upload</span> or drag and drop
      </p>
      <p class="mb-0">PDF file (Max 5MB)</p>
    </div>
  </div>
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
    margin-bottom: 0;
    margin-top: 0.75rem;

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
</style>
