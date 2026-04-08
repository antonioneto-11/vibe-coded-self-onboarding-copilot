<script lang="ts">
  import {getContext} from 'svelte';
  import {Icon} from 'Catalyst/components/Icon';
  import FileUploadIcon from 'Components/AgreementTab/DocumentUpload/locals/FileUploadIcon.svelte';
  import {humanizeFileSizeWithUnits} from 'Utility/humanizeFileSize';
  import type {CustomElementEvent, GetContextForm} from 'Types/event';

  export let accept: string = '';
  export let files: FileList = null;
  export let name: string = '';
  export let required: boolean = false;

  $: hasFile = !!files?.length;

  let _input: HTMLInputElement;

  export const reset = (): void => {
    _input.value = '';
  };

  const handleChange = (event: CustomElementEvent<HTMLInputElement>): void => {
    if (!event.target.value.length) {
      reset();
    }

    onChange(name, files);
  };

  const {onChange} = getContext('form') as GetContextForm;
</script>

<div class="input-container" class:is-highlighted={hasFile}>
  <input
    id={name}
    bind:files
    bind:this={_input}
    {accept}
    {name}
    {required}
    type="file"
    data-testid="{name}-file-input"
    on:change={handleChange}
  />

  {#if hasFile}
    <div class="uploaded-container">
      <FileUploadIcon />
      <div class="d-flex flex-column ml-3 text-container">
        <div class="uploaded-file-name truncate-text">{files[0]?.name}</div>
        <div class="uploaded-file-size">
          {humanizeFileSizeWithUnits(files[0]?.size)}
        </div>
      </div>
    </div>
  {:else}
    <Icon class="!mb-3" density="compact" name="upload" size="40dp" />
    <div class="upload-instructions">Drag and drop files to upload or</div>
    <div class="upload-instructions is-highlighted">
      browse from your computer
    </div>
  {/if}
</div>

<style>
  .input-container {
    align-items: center;
    border-radius: 8px;
    border: 1px solid #e7eaef;
    display: flex;
    flex-direction: column;
    height: 9.5rem;
    justify-content: center;
    margin: 1rem 0;
    padding: 1.5rem 2rem;
    position: relative;
    width: 100%;
  }

  .input-container.is-highlighted {
    border-color: #a7dfd8;
  }

  input {
    bottom: 0;
    cursor: pointer;
    height: 100%;
    left: 0;
    opacity: 0;
    position: absolute;
    right: 0;
    top: 0;
    width: 100%;
  }

  .upload-instructions {
    color: #394d6a;
    font-size: 1rem;
    line-height: 1.75;
  }

  .upload-instructions.is-highlighted {
    color: #007f77;
  }

  .uploaded-container {
    display: flex;
    align-items: center;
  }

  .uploaded-file-name {
    color: #394d6a;
    font-size: 1rem;
    line-height: 1.75;
  }

  .uploaded-file-size {
    color: #75859e;
    font-size: 0.75rem;
    line-height: 1.333333333;
  }

  .truncate-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
