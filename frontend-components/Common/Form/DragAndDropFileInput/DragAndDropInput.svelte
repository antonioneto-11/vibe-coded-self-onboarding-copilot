<script lang="ts">
  import {getContext} from 'svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import type {GetContextForm} from 'Types/event';
  import type {CustomDragEvent} from 'Types/event';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Icon} from 'Catalyst/components/Icon';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {cn} from 'Catalyst/cn';

  export let name: string = '';
  export let acceptedFormatLabel: string = '';
  export let checked: boolean = false;
  export let defaultFileName: string = '';
  export let files: FileList = null;
  export let accept: string = '';
  export let required: boolean = false;
  export let customLabel: string = $newStyleStore
    ? `       
      <span>Drag and drop files to upload or</span>
      <span style="color: #007f77;">browse from your computer</span>
    `
    : `
      <div style="display:flex;flex-direction:column;align-items:center">
        <small><span style="color:#29a39b;">Click to upload</span> or drag and drop</small>
        <small>${acceptedFormatLabel}</small>
      </div>
    `;
  export let isFocused: boolean = false;
  export let imageUrl: string = null;
  export let hasPreview: boolean = false;

  let _input: HTMLInputElement;
  let _label: HTMLLabelElement;

  let imagePreview: HTMLImageElement;

  export const reset = (): void => {
    _input.value = '';

    if (imageUrl && imagePreview) {
      imagePreview.src = imageUrl;
    }

    defaultFileName
      ? (_label.innerText = defaultFileName)
      : (_label.innerHTML = customLabel);
  };

  const setImage = () => {
    const image = _input.files?.[0];
    if (image) {
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        if (imagePreview) {
          imagePreview.setAttribute('src', reader.result.toString());
        }
      });
      reader.readAsDataURL(image);
    }
    checked = false;
  };

  const onHandleRemove = (): void => {
    imageUrl = '';
    defaultFileName = '';
    _input.value = '';
    checked = true;
  };

  const inputChange = (event: CustomDragEvent<HTMLInputElement>): void => {
    if (!event.target.value.length) {
      reset();
    } else {
      const fileName = _input.files?.[0]?.name;
      defaultFileName = fileName;
    }

    if (_input.value) {
      setImage();
    }

    onChange(name, files);
  };

  const {errors, onChange} = getContext('form') as GetContextForm;

  $: hasFile = hasPreview && (defaultFileName || _input?.value);
</script>

<div class="drag-and-drop">
  {#if !$newStyleStore}
    {#if hasFile}
      <div class="image-container">
        <img
          bind:this={imagePreview}
          class="image-preview"
          src={imageUrl}
          alt="Preview"
          data-testid="{name}-preview"
        />
        <button
          type="button"
          on:click={onHandleRemove}
          class="remove-button"
          data-testid="{name}-remove-button">Remove</button
        >
      </div>
    {/if}
  {/if}
  <div
    class={cn('upload-container', $newStyleStore && 'new-style')}
    class:is-focused={isFocused}
    class:has-file={hasFile}
  >
    <input
      type="file"
      class={cn('custom-drag-and-drop', $newStyleStore && 'new-style')}
      class:is-invalid={$errors?.[name]?.error}
      id={name}
      {name}
      {accept}
      {required}
      bind:files
      bind:this={_input}
      on:change={inputChange}
      data-testid="{name}-drag-and-drop"
    />
    <div
      class={cn('upload-text-container', $newStyleStore && 'new-style')}
      style={$newStyleStore
        ? `flex-direction: ${hasFile ? 'row' : 'column'};`
        : ''}
    >
      {#if $newStyleStore}
        {#if !hasFile}
          <CatalystApp style="line-height: 0;">
            <Icon density="compact" name="upload" size="40dp" />
          </CatalystApp>
        {:else}
          <img
            bind:this={imagePreview}
            class="image-preview"
            src={imageUrl}
            alt="Preview"
            data-testid="{name}-preview"
          />
        {/if}
      {:else}
        <div class="icon">
          <i class="fas fa-lg fa-cloud-upload-alt" />
        </div>
      {/if}

      {#if $newStyleStore}
        <div
          class="upload-instructions-text"
          class:mt-0={hasFile}
          class:truncate-text={hasFile}
        >
          {@html defaultFileName || customLabel}
        </div>
      {:else}
        <label
          bind:this={_label}
          for={name}
          class="upload-text"
          data-testid="custom-label"
        >
          {@html defaultFileName || customLabel}
        </label>
      {/if}

      {#if $newStyleStore}
        {#if hasFile}
          <CatalystApp class="ml-auto">
            <IconButton
              type="button"
              on:click={onHandleRemove}
              data-testid="{name}-remove-button"
              icon="delete"
              size="sm"
              class="relative"
            />
          </CatalystApp>
        {/if}
      {/if}
    </div>

    {#if !$newStyleStore}
      <div class="text-danger" data-testid="error-message">
        {#if $errors?.[name]?.fullErrorMessage}
          <small>{$errors?.[name]?.fullErrorMessage}</small>
        {/if}
      </div>
    {/if}
  </div>
</div>

<style lang="postcss">
  .truncate-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .upload-instructions-text {
    color: #394d6a;
    display: flex;
    flex-direction: column;
    font-weight: 500;
    line-height: 1.75;
    margin-top: 1rem;
    text-align: center;
  }
  .drag-and-drop {
    display: flex;
  }

  .image-container {
    margin-right: 1rem;
  }

  .image-preview {
    object-fit: contain;
    height: 88px;
    width: 50px;
  }

  .remove-button {
    border: none;
    padding: 0;
    background: transparent;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #b42318;

    &:focus {
      outline: none;
    }
  }

  .upload-container {
    max-width: 100%;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    background-color: #ffffff;
    border: 1px dashed #eaecf0;
    border-radius: 0.25rem;
    padding: 1rem 1.5rem;
    gap: 0.25rem;
    width: 100%;
    height: 7.875rem;
    margin-bottom: 1rem;

    & > input[type='file'] {
      cursor: pointer;
      opacity: 0;
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      height: 7rem;
      width: 30rem;

      &.new-style {
        height: 100%;
        width: 100%;
      }
    }

    &.is-focused {
      color: #353331;
      background-color: #fff;
      border-color: #70dbd4;
      box-shadow:
        inset 0 1px 1px rgb(0 0 0 / 8%),
        0 0 0 0.2rem rgb(41 163 155 / 25%);
    }

    &.new-style {
      border-radius: 8px;
      border-style: solid;
      min-height: 9.5rem;
      height: auto;
      padding: 1.5rem 1rem;

      &.has-file {
        border-color: #a7dfd8;
      }
    }
  }

  .upload-text {
    text-align: center;
  }

  .upload-text-container {
    display: flex;
    align-items: center;
    color: #667085;
    font-weight: 400;
    flex-direction: column;
    font-style: normal;
    font-size: 0.75rem;
    line-height: 1.125rem;

    & label {
      width: 16rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      text-align: center;
    }

    &.new-style {
      gap: 1rem;
      width: 100%;

      & > img {
        border-radius: 8px;
        height: 5.75rem;
        width: 5.75rem;
      }

      & > label {
        color: #394d6a;
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 2;
        margin: 0;
        text-align: left;
      }
    }
  }

  .icon {
    background: #f2f4f7;
    border: 6px solid #f9fafb;
    border-radius: 1.75rem;
  }

  @media screen and (min-width: 995px) {
    .upload-container {
      width: 32rem;
    }

    .image-container {
      margin-right: 2rem;
    }

    .image-preview {
      width: 142px;
    }
  }
</style>
