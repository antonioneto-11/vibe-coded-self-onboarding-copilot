<script lang="ts">
  import type {EscrowApplicationDocument} from 'Types/payments/escrowApplicationDocument';

  import {uploadedFileList} from 'Store/payments/onboarding/escrowApplicationStore';
  import {alerts} from 'Store/globalStore';

  import {deleteFile} from 'Utility/payments/onboarding/escrowApplication';

  import DocumentIcon from 'Components/Common/icons/Document.svelte';
  import LightDownloadIcon from 'Components/Common/icons/LightDownload.svelte';
  import TrashCanIcon from 'Components/Common/icons/TrashCan.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import Confirmation from 'Components/Common/Modal/Confirmation.svelte';

  export let uploadedFile: EscrowApplicationDocument;
  export let isLoading: boolean = false;

  const toolTipPosition = 'top';

  let showConfirmationModal: boolean = false;

  const openConfirmationModal = (): void => {
    showConfirmationModal = true;
  };

  const handleDelete = async (): Promise<void> => {
    await deleteUploadedFile(uploadedFile.id);
    showConfirmationModal = false;
  };

  const deleteUploadedFile = async (fileId: number) => {
    isLoading = true;
    try {
      const success = await deleteFile(fileId);

      if (success) {
        uploadedFileList.update(existingFiles =>
          existingFiles.filter(file => file.id !== fileId)
        );
      }
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    } finally {
      isLoading = false;
    }
  };
</script>

<div class="uploaded-file" data-testid="uploaded-file">
  <div class="uploaded-file-icon">
    <DocumentIcon />
  </div>
  {uploadedFile.fileName}
  <div class="icons-container">
    <div class="icon download-icon">
      <Tooltip tooltipText={'Download'} position={toolTipPosition}>
        <a
          href={uploadedFile.downloadUrl}
          download={uploadedFile.downloadUrl}
          target="_blank"
        >
          <LightDownloadIcon />
        </a>
      </Tooltip>
    </div>

    <div class="icon">
      <Tooltip tooltipText={'Delete'} position={toolTipPosition}>
        <div
          data-testid="delete-uploaded-file"
          on:click={openConfirmationModal}
          on:keydown={openConfirmationModal}
          role="button"
          tabindex="0"
        >
          <TrashCanIcon />
        </div>
      </Tooltip>
    </div>
  </div>
</div>
<Confirmation
  bind:show={showConfirmationModal}
  bind:isButtonDisabled={isLoading}
  action={handleDelete}
  message={'Are you sure you would like to delete this document?'}
/>

<style>
  :root {
    --icon-background-color: #f2f4f7;
  }

  .uploaded-file {
    color: var(--gray-700, #344054);
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 1rem;
    align-self: stretch;
    font-size: 0.9rem;
  }

  .uploaded-file-icon {
    margin-left: 0;
    display: flex;
    width: 2rem;
    height: 2rem;
    justify-content: center;
    align-items: center;
    border-radius: 1.75rem;
    border: 4px solid var(--primary-50, #eaf5f4);
    background: var(--icon-background-color);
  }

  .icons-container {
    display: flex;
    margin-left: auto;
    gap: 0.5rem;
  }

  .icon:hover {
    border-radius: 0.25rem;
    background: var(--icon-background-color);
  }

  .icon a {
    display: block;
    padding: 0.5rem;
  }

  :global(.download-icon path) {
    stroke: var(--gray-500, #667085);
  }
</style>
