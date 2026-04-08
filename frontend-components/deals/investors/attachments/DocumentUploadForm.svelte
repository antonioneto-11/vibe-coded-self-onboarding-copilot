<script lang="ts">
  import FileUploadProgress from 'Components/AgreementTab/DocumentUpload/locals/FileUploadProgress.svelte';
  import BoxableInput from 'Components/Common/Form/FileInput/BoxableInput.svelte';
  import {environmentVariables, loadAppSettings} from 'Store/environment';
  import {onMount} from 'svelte';
  import type {RawInputEvent} from 'Types/event';
  import type {AttachmentResponse} from 'Types/investor/investorTypes';
  import {convertHeicToJpeg} from 'Utility/commons/convertHeicFile';
  import {needsHeicConversion} from 'Utility/commons/detectHeicFile';
  import {
    updateSearchEntitiesStore,
    uploadDocument,
  } from 'Utility/deals/investors/attachments/uploadDocument';

  export let showSearchEntitiesSelect: boolean = false;
  export let searchEntityOptions: Array<{value: string; label: string}> = [];
  export let url: string = null;
  export let searchEntityId: number = null;
  export let isMultipleFileSelectionEnabled: boolean = false;
  export let reloadOnUpload: boolean = false;
  export let upload506cDocuments: boolean = false;

  let isLoading: boolean = false;
  let form: HTMLFormElement;
  let files: FileList = null;

  const onSearchEntitySelected = event => {
    searchEntityId = event.target.value;
  };

  let boxableInputError: RawInputEvent = null;

  const onFilesSelected = async () => {
    try {
      isLoading = true;
      const responses: AttachmentResponse[] = [];

      for (const file of files) {
        let formattedFile: File;
        if (await needsHeicConversion(file)) {
          formattedFile = await convertHeicToJpeg(file);
        } else {
          formattedFile = file;
        }
        const formData = new FormData();

        formData.append('attachment[data]', formattedFile);
        formData.append('attachment[doc_506c]', upload506cDocuments.toString());
        if (searchEntityId) {
          formData.append(
            'attachment[search_entity_id]',
            searchEntityId.toString()
          );
        }
        const response = await uploadDocument(url, formData);

        if (response) {
          responses.push(response);
        }
      }

      await handleResponses(responses);
    } catch (error) {
      let errorMessage = 'We were unable to process your upload.';

      if (error.code === 'heic_image_processing_error') {
        errorMessage = error.message;
      }

      boxableInputError = {
        message: 'Please try again',
        title: errorMessage,
      };
      console.error('Failed to upload document:', error);
    } finally {
      resetState(false);
    }
  };

  const handleResponses = async (responses: AttachmentResponse[]) => {
    if (responses.length > 0 && searchEntityId) {
      await updateSearchEntitiesStore(responses, searchEntityId);
    }
  };

  const resetState = (doNotReloadOnError: boolean = true) => {
    isLoading = false;
    files = null;

    if (reloadOnUpload && !doNotReloadOnError) {
      window.location.reload();
    }
  };

  $: fileMaxSizeInMB =
    parseInt($environmentVariables?.ID_OCR_MAX_FILE_SIZE) || 10;

  const docType = upload506cDocuments ? '506c' : 'regular';

  onMount(async () => {
    if (
      !$environmentVariables ||
      Object.keys($environmentVariables).length === 0
    ) {
      await loadAppSettings();
    }
  });

  $: inputAttributes = {
    onChange: onFilesSelected,
    maxFileSize: fileMaxSizeInMB,
    multiple: isMultipleFileSelectionEnabled,
    accept: '.pdf, .jpeg, .jpg, .png, .heic, .heif',
    disabled: isLoading,
    name: 'attachment[data]',
    testId: `${docType}-document-upload-input`,
  };
</script>

<form
  bind:this={form}
  id="form-upload-document"
  data-testid="form-upload-document"
>
  {#if showSearchEntitiesSelect}
    <div class="form-group select">
      <label class="form-control-label" for="#search_entity">
        Attach file to the entity
      </label>
      <select
        name="attachment[search_entity_id]"
        id="search_entity"
        class="custom-select"
        on:change={onSearchEntitySelected}
        data-testid="search-entity-select"
      >
        <option value="">
          Select entity for attaching supporting document
        </option>
        {#each searchEntityOptions as { value, label }}
          <option {value} selected={value === `${searchEntityId}`}>
            {label}
          </option>
        {/each}
      </select>
    </div>
  {/if}

  <BoxableInput
    bind:files
    inputError={boxableInputError}
    id={docType}
    {resetState}
    details={`Max file size ${fileMaxSizeInMB}MB • PDF, JPEG, JPG, PNG, HEIC accepted`}
    {inputAttributes}
  />

  {#if files}
    {#each files as file}
      <FileUploadProgress {file} progressPercentage={1} showPercentage />
    {/each}
  {/if}
</form>

<style lang="postcss">
  #form-upload-document {
    & :global(.upload-progress-container) {
      width: auto;
    }
  }
</style>
