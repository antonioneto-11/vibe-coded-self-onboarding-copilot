<script lang="ts">
  import {getContext} from 'svelte';
  import type {Class} from 'Catalyst/class';
  import {uploadedFileList} from 'Store/common/FileUpload/uploadFilesStore';
  import {
    deal,
    investor,
    documentUploadInProgress,
  } from 'Store/ibex/checkouts/investorCheckoutStore';

  import {uploadFile} from 'Utility/ibex/checkouts/sections/verifications';
  import type {
    FileUpload,
    ProgressBarLineProps,
  } from 'Types/common/FileUpload/types';

  import {Button} from 'Catalyst/components/Button';
  import BoxableInput from 'Components/Common/Form/FileInput/BoxableInput.svelte';
  import FileProcess from 'Components/Common/FileUpload/FileProcess.svelte';
  import UploadDocumentsIcon from 'Components/Common/icons/UploadDocumentsIcon.svelte';
  import DocumentUploading from 'Components/ibex/checkouts/sections/Verifications/locals/answers/yes/verificationTypes/supportingDocuments/locals/DocumentUploading.svelte';
  import AcknowledgementRequiredCheckBox from 'Components/ibex/checkouts/sections/Verifications/locals/answers/yes/AcknowledgementRequiredCheckBox.svelte';
  import Uploaded506cAttachment from 'Components/ibex/checkouts/sections/Verifications/locals/answers/yes/verificationTypes/supportingDocuments/locals/Uploaded506cAttachment.svelte';
  import {attachments506c} from 'Components/ibex/checkouts/sections/Verifications/locals/stores/isSectionFinished';
  import {isAcknowledged} from 'Store/ibex/checkouts/sections/verificationsStore';
  import type {RawInputEvent} from 'Types/event';

  let files: FileList;

  const labelClass: Class = {
    class: 'text-[var(--palettes-brand-color-0,_#FFFFFF)] leading-6',
  };

  const progressBarLineProps: ProgressBarLineProps = {
    color: '#29a197',
    duration: 0,
    easing: 'easeInOut',
    strokeWidth: 2.5,
    svgStyle: {
      borderRadius: '0.25rem 0.25rem',
      marginRight: '1rem',
    },
    trailColor: '#EAECF0',
    trailWidth: 2.5,
    text: {
      style: {
        color: '#344054',
        whiteSpace: 'nowrap',
        fontSize: '0.75rem',
      },
      value: '%',
      autoStyleContainer: false,
    },
  };

  let boxableInputError: RawInputEvent = null;

  const onFilesSelected = async () => {
    Array.from(files).forEach(async file => {
      const uploadedDocument: FileUpload =
        uploadedFileList.startUploadFile(file);
      try {
        await uploadFile($deal.id, $investor.id, file);
      } catch (_e) {
        uploadedFileList.removeUploadedFile(uploadedDocument);
        boxableInputError = {
          message: 'Please try again',
          title: 'We were unable to process your upload.',
        };
      } finally {
        uploadedFileList.finishUploadFile(uploadedDocument);
      }
    });
  };

  const {onSubmit} = getContext<{onSubmit: () => void}>('onSubmit');

  $: inputAttributes = {
    name: 'attachment[data]',
    accept: '.pdf,.jpeg,.png',
    onChange: onFilesSelected,
    disabled: $uploadedFileList.some(doc => !doc.uploaded),
    multiple: true,
    testId: 'file-upload-section',
    maxFileSize: 250,
  };

  let disableSubmitButton = false;

  $: if (!$isAcknowledged) {
    disableSubmitButton = true;
  } else if (inputAttributes.disabled) {
    disableSubmitButton = true;
  } else if ($documentUploadInProgress) {
    disableSubmitButton = true;
  } else {
    disableSubmitButton =
      $attachments506c?.length === 0 && $uploadedFileList.length === 0;
  }
</script>

<BoxableInput
  inputError={boxableInputError}
  bind:files
  details="Max file size 250MB ∙ .png .jpeg .pdf accepted"
  {inputAttributes}
  customLabelStyle="padding: 1rem !important"
  customUploadLinkStyle="color: var(--palettes-brand-color-400, #29a197);"
>
  <UploadDocumentsIcon uploading={true} slot="upload-file-icon" />
</BoxableInput>

{#each $attachments506c as attachment}
  <Uploaded506cAttachment {attachment} />
{/each}

{#if $uploadedFileList.length > 0}
  {#each $uploadedFileList as uploadedFile}
    <FileProcess bind:uploadedFile {progressBarLineProps}>
      <DocumentUploading
        file={uploadedFile.file}
        progressBarContainerId={uploadedFile.progressBarContainerId}
        slot="uploading"
      />
      <Uploaded506cAttachment
        attachment={{
          file_name: uploadedFile.file.name,
          file_size: uploadedFile.file.size,
          created_at: new Date().toISOString(),
        }}
        slot="uploaded"
      />
    </FileProcess>
  {/each}
{/if}

<AcknowledgementRequiredCheckBox />

<div class="upload-submit-button">
  <Button
    label="Submit"
    class="w-full"
    disabled={disableSubmitButton}
    on:click={onSubmit}
    {labelClass}
    data-testid="upload-documents-submit-button"
  />
</div>

<style lang="scss">
  .upload-submit-button {
    margin-top: 1rem;
  }
</style>
