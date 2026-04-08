<script lang="ts">
  import {bulkUploadFileList} from 'Store/engage/issuer/CompanyBulkUploadsStore';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import DocumentIcon from 'Components/Company/Common/icons/DocumentIcon.svelte';
  import TrashIcon from 'Components/Company/Common/icons/TrashIcon.svelte';
  import Button from 'Components/Common/Form/Button.svelte';

  export let filesListModalOpen: boolean = false;
  export let toggleModal: Function;

  const removeFile = (file: File): void => {
    bulkUploadFileList.update(v => {
      const result = v.filter(item => item !== file);

      if (result.length === 0) toggleModal();
      return result;
    });
  };
</script>

<Modal
  centered
  isOpen={filesListModalOpen}
  newLayout
  mediumContent
  close={toggleModal}
  id="filesListModal"
>
  <div slot="title">
    <DocumentIcon />
    <h6 class="files-modal-header">
      {$bulkUploadFileList.length} files for upload
    </h6>
    <span class="files-modal-subheader"
      >Following files have been added to the upload</span
    >
  </div>
  <div slot="content">
    <ul class="files-list">
      {#each $bulkUploadFileList as file, index}
        <li class="files-list-item" title={file.name}>
          <span class="file-name">{file.name}</span>
          <span
            class="trash-icon"
            data-testid={`trash-icon-${index}`}
            on:click={() => removeFile(file)}
            on:keydown={() => removeFile(file)}
            role="button"
            tabindex="0"
          >
            <TrashIcon />
          </span>
        </li>
      {/each}
    </ul>
  </div>
  <div slot="footer" class="footer-container">
    <Button
      class="btn btn-primary btn-m btn-block submit-button"
      id="close-modal-button"
      label="Close"
      type="button"
      on:click={() => toggleModal()}
    />
  </div>
</Modal>

<style lang="postcss">
  .footer-container {
    margin: auto;
    width: 100%;
  }

  .files-modal-header {
    padding-top: 1.25rem;
    color: #101828;
    font-size: 1.125rem;
    font-weight: 500;
  }

  .files-modal-subheader {
    color: #667085;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 400;

    & > span {
      color: #101828;
      font-weight: 600;
    }
  }

  .files-list {
    padding: 0 1rem 0 0;
    max-height: 50vh;
    overflow-y: scroll;
    margin-right: -1rem;
  }

  .files-list::-webkit-scrollbar {
    width: 0.4rem;
  }

  .files-list::-webkit-scrollbar-thumb {
    background-color: #667085;
    border-radius: 6px;
  }

  .files-list::-webkit-scrollbar-thumb:hover {
    background-color: #101828;
  }

  .files-list:not(:hover)::-webkit-scrollbar-thumb,
  .files-list:not(:hover)::-webkit-scrollbar-track {
    display: none;
  }

  .files-list-item {
    display: flex;
    align-items: center;
    padding: 1rem 0;
    justify-content: space-between;
    list-style: none;
    border-bottom: solid 0.0625rem #eaecf0;
    color: #1d2939;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;

    & .file-name {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    & .trash-icon {
      padding-left: 1rem;
      opacity: 0;
      transition: opacity 0.2s ease-in-out;
      cursor: pointer;
    }

    &:hover .trash-icon {
      opacity: 1;
    }
  }

  .files-list-item:last-child {
    border-bottom: none;
  }

  @media (max-width: 767px) {
    .files-list-item .trash-icon {
      opacity: 1;
    }
  }
</style>
