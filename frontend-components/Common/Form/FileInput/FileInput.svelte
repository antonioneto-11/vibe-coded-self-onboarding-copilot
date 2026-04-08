<script lang="ts">
  import {getContext} from 'svelte';
  import ToggleSwitch from 'Components/Common/ToggleSwitch.svelte';
  import ImagePreview from './ImagePreview.svelte';
  import type {CustomElementEvent, GetContextForm} from 'Types/event';

  export let label: string = '';
  export let customLabel: string =
    'Drag a file here or click to select one from your computer';
  export let name: string = '';
  export let subText: string = '';
  export let accept: string = '';
  export let required: boolean = false;
  export let files: FileList = null;
  export let canDelete: boolean = false;
  export let toggleName: string = '';
  export let toggleLabel: string = '';
  export let checked: boolean = false;
  export let previewURL: string = '';
  export let allowMultipleFiles: boolean = false;

  let _input: HTMLInputElement;
  let _label: HTMLLabelElement;

  export const reset = (): void => {
    _input.value = '';
    _label.innerText = customLabel;
  };

  const inputChange = (event: CustomElementEvent<HTMLInputElement>): void => {
    if (!event.target.value.length) {
      reset();
    } else {
      const fileName =
        files?.length > 1
          ? `${files?.length} files were attached`
          : _input.files?.[0]?.name;
      _label.innerText = fileName;
    }

    onChange(name, files);
  };

  const {errors, onChange} = getContext('form') as GetContextForm;
</script>

<div class="mb-4">
  <div class="form-group">
    {#if label}
      <label for={name}>{label}</label>
    {/if}

    {#if subText}
      <p data-testid="sub-text">{subText}</p>
    {/if}

    <div class="custom-file">
      <input
        multiple={allowMultipleFiles}
        type="file"
        class="custom-file-input"
        class:is-invalid={$errors?.[name]?.error}
        {accept}
        bind:files
        bind:this={_input}
        id={name}
        {name}
        {required}
        on:change={inputChange}
        data-testid="{name}-file-input"
      />

      <label
        bind:this={_label}
        for={name}
        class="custom-file-label"
        data-testid="custom-label"
      >
        {customLabel}
      </label>
    </div>

    <div class="text-danger" data-testid="error-message">
      {#if $errors?.[name]?.fullErrorMessage}
        <small>{$errors?.[name]?.fullErrorMessage}</small>
      {/if}
    </div>
  </div>

  {#if previewURL}
    <div class="mb-4">
      <ImagePreview src={previewURL} id={name} />
    </div>
  {/if}

  {#if canDelete}
    <ToggleSwitch name={toggleName} label={toggleLabel} bind:checked />
  {/if}
</div>
