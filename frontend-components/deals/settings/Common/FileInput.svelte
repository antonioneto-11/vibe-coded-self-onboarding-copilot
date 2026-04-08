<script lang="ts">
  import ToggleSwitch from 'Components/Common/ToggleSwitch.svelte';
  import ImagePreview from './ImagePreview.svelte';

  export let label = '';
  export let customLabel =
    'Drag a file here or click to select one from your computer';
  export let name = '';
  export let subText = '';
  export let required = false;
  export let files = null;
  export let canDelete = true;
  export let toggleName = '';
  export let toggleLabel = '';
  export let checked = false;
  export let previewURL = '';
  export let acceptedTypes = null;
  let _input: HTMLInputElement;
  let _label: HTMLElement;

  export const reset = () => {
    _input.value = '';
    _label.innerText = customLabel;
  };
</script>

<div class="mb-4">
  <div class="form-group">
    <label for={name}>{label}</label>
    <p data-testid="sub-text">{subText}</p>
    <div class="custom-file">
      <input
        type="file"
        class="custom-file-input"
        accept={acceptedTypes}
        bind:files
        bind:this={_input}
        id={name}
        {name}
        {required}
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
