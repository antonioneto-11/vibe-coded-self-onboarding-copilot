<script lang="ts">
  import File from 'Components/Common/icons/File.svelte';
  import TrashIcon from 'Components/Company/Common/icons/TrashIcon.svelte';
  import type {Attachment} from 'Types/investor/investorTypes';
  import {formattedStandardDate} from 'Utility/formattedDate';
  import DownloadIcon from 'Components/Common/icons/DownloadFile.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import IconButton from 'Components/Common/IconButton/IconButton.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';

  export let attachment: Attachment;
  export let testId = '';
  export let allowDelete = false;
  export let onDelete: () => Promise<void> = null;

  let isOpen = false;
  let isLoading = false;

  const deleteDocument = async () => {
    isLoading = true;
    if (allowDelete && onDelete) await onDelete();
    isOpen = isLoading = false;
  };

  $: disableUserActions =
    attachment.status === 'processing' || attachment.status === 'failed';
</script>

<div class="attachment-display-container" data-testid="attachment-{testId}">
  <div
    class="attachment-box p-3 px-4 d-flex mb-1"
    data-testid="attachment-display-file-label"
  >
    <div
      class="attachment-icon mr-3 d-flex justify-content-center align-items-center"
    >
      <File size="44" />
    </div>
    <div class="content">
      <div>
        <div class="attachment-name">
          <span>{attachment.originalFileName}</span>
        </div>

        <div class="details">
          <span>
            {#if disableUserActions}
              <span class="text-info" data-testid="processing-status">
                {attachment.status === 'processing' ? 'processing' : 'failed'}
              </span>
              • {formattedStandardDate(attachment.createdAt)}
            {:else}
              {attachment.formattedFileSize} • {formattedStandardDate(
                attachment.createdAt
              )}
            {/if}
          </span>
        </div>
      </div>
      <div class="actions">
        {#if !disableUserActions}
          <IconButton
            id={`download-link-${attachment.id}`}
            on:click={() => window.open(attachment.url, '_blank')}
            label="Download"
            type="button"
          >
            <DownloadIcon />
          </IconButton>
          {#if allowDelete}
            <IconButton
              id="attachment-delete"
              on:click={() => (isOpen = true)}
              label="Delete"
              type="button"
            >
              <TrashIcon />
            </IconButton>
          {/if}
        {/if}
      </div>
    </div>
  </div>
</div>

<Modal bind:isOpen close={() => (isOpen = false)} centered small>
  <div slot="title" class="warning-icon">
    <TrashIcon />
  </div>
  <div class="attachment-modal-content" slot="content">
    <h3>Delete document</h3>
    <p>Are you sure you want to delete this document permanently?</p>
    <Button
      label="Delete Document"
      class="btn-danger"
      {isLoading}
      on:click={deleteDocument}
    />
  </div>
</Modal>

<style lang="postcss">
  .attachment-box {
    border: 1px solid #eaecf0;
    border-radius: 8px;

    & .attachment-icon {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    & .attachment-name {
      color: #257a73;
      font-weight: 500;
    }
    & .details {
      color: #98a2b3;
      font-weight: 500;
      font-size: 0.875rem;
    }
    & .content {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }

  .attachment-modal-content {
    & :global(.btn-danger) {
      width: 100%;
    }
    & p {
      font-size: 0.875rem;
    }

    & h3 {
      font-size: 1.125rem;
    }
  }
  .warning-icon {
    width: 3rem;
    height: 3rem;
    padding: 0.25rem;
    border: 0.5rem solid;
    border-radius: 3rem;
    border-color: #fef3f2;
    display: inline-flex;
    background-color: #fee4e2;

    & :global(svg) {
      width: 1.5rem;
      height: 1.5rem;
      & :global(path) {
        stroke: #d92d20;
      }
    }
  }
</style>
