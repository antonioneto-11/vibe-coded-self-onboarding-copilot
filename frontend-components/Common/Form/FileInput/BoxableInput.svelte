<script lang="ts">
  import {afterUpdate} from 'svelte';
  import UploadFile from 'Components/Common/icons/UploadFile.svelte';
  import RawInput from 'Components/Common/Form/FileInput/RawInput.svelte';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import type {RawInputEvent} from 'Types/event';

  export let customLabelStyle = '';
  export let customUploadLinkStyle = '';
  export let files: FileList = null;
  export let title: string = 'Upload Document';
  export let details: string = '';
  export let testId: string = 'boxable-file-input';
  export let id: string = 'regular';
  export let resetState: () => void = null;
  export let inputAttributes: {
    accept: string;
    name: string;
    multiple?: boolean;
    maxFileSize: number;
    disabled?: boolean;
    testId?: string;
    onChange?: () => void;
  };

  export let inputError: RawInputEvent = null;
  let _input: HTMLInputElement;

  // Reset the input value, see known issue https://github.com/valor-software/ng2-file-upload/issues/220
  afterUpdate(() => {
    if (files === null || files.length === 0) {
      _input.value = '';
    }
  });

  const handleValidationError = (e: CustomEvent<RawInputEvent>) => {
    inputError = e.detail;

    if (resetState) {
      resetState();
    }
  };

  const handleChange = () => {
    inputAttributes?.onChange?.();
    inputError = null;
  };
</script>

<div class="boxable-input" data-testid={testId}>
  <label
    for="boxable-file-input-{id}"
    class="input-box p-3 px-4 d-flex mb-1"
    class:disabled={inputAttributes?.disabled}
    data-testid="boxable-file-label"
    style={customLabelStyle}
  >
    <div
      class="input-icon mr-3 d-flex justify-content-center align-items-center"
    >
      <slot name="upload-file-icon">
        <UploadFile size="44" />
      </slot>
    </div>
    <div class="content">
      <div class="upload-link" style={customUploadLinkStyle}>
        <span>{title}</span>
      </div>

      {#if details}
        <div class="acceptance-details">
          <span>{details}</span>
        </div>
      {/if}
    </div>
  </label>

  <RawInput
    id="boxable-file-input-{id}"
    bind:files
    bind:_input
    onChange={handleChange}
    accept={inputAttributes?.accept}
    name={inputAttributes?.name}
    multiple={inputAttributes?.multiple}
    maxFileSize={inputAttributes?.maxFileSize}
    disabled={inputAttributes?.disabled}
    testId={inputAttributes?.testId}
    on:validationError={handleValidationError}
  />
  {#if inputError}
    <CatalystApp>
      <SectionNotice
        data-testid="boxable-file-input-error"
        title={inputError.title}
        message={inputError.message}
        semantic="error"
      />
    </CatalystApp>
  {/if}
</div>

<style lang="postcss">
  .boxable-input {
    & :global(#boxable-file-input-regular),
    & :global(#boxable-file-input-506c) {
      display: none;
    }
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .input-box {
    border: 1px solid var(--palettes-neutral-100, #eaecf0);
    border-radius: 8px;
    cursor: pointer;

    &.disabled {
      cursor: not-allowed;
    }
    & .input-icon {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    & .upload-link {
      color: var(--palettes-brand-color-500, #257a73);
      font-weight: 500;
    }
    & .acceptance-details {
      color: var(--palettes-neutral-500, #98a2b3);
      font-weight: 500;
      font-size: 0.875rem;
    }
  }
</style>
