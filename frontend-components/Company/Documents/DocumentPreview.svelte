<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import type {CompanyDocument} from 'Store/engage/issuer/CompanyDocumentsStore';
  import type {SvelteComponentTyped} from 'svelte';
  import {formattedDate} from 'Utility/formattedDate';

  export let document: CompanyDocument;

  let modalEl: SvelteComponentTyped;
  let isOpen: boolean = false;
  const formatDate = formattedDate(document.shareAt);

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    modalEl.toggleNoScroll();
  };
</script>

<div
  class="document-link"
  on:click={() => toggleModal(true)}
  data-testid={`document-preview-button-${document.id}`}
>
  {document.title}
</div>

<Modal
  centered
  large
  {isOpen}
  close={() => toggleModal(false)}
  id="documentPreviewModal"
  class="text-left"
  bind:this={modalEl}
>
  <div slot="title">
    <h4
      class="modal-title font-weight-bold"
      id="modalTitle"
      data-testid="title-modal"
    >
      Document
    </h4>
  </div>
  <div slot="content">
    <div class="preview-container">
      <div class="document-field">
        <strong>Document</strong>
        <p data-testid="file-name">{document.fileName}</p>
      </div>
      <div class="document-field">
        <strong>Headline</strong>
        <p data-testid="title">{document.title}</p>
      </div>
      <div class="document-field">
        <strong>Shared with</strong>
        {#if document.sharedWithAll}
          <p>Public</p>
        {:else}
          <div class="shareholders-container">
            {#each document.shareholders as shareholder}
              <div
                data-testid="shareholder-tag"
                class="shareholder-tag"
                id={`shareholder-${shareholder.id}`}
              >
                {shareholder.fullName}
              </div>
            {/each}
          </div>
        {/if}
      </div>
      {#if document.shareAt}
        <div class="document-field">
          <strong>Shared at</strong>
          <p>{formatDate}</p>
        </div>
      {/if}
    </div>
  </div>
</Modal>

<style lang="postcss">
  .document-link {
    cursor: pointer;
    max-width: 30rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .preview-container {
    display: flex;
    flex-direction: column;
  }

  .shareholders-container {
    display: flex;
    flex-wrap: wrap;
  }

  .shareholder-tag {
    align-items: center;
    border-radius: 0.2rem;
    border: 1px solid var(--primary);
    color: var(--primary);
    cursor: pointer;
    display: flex;
    margin-bottom: 0.25rem;
    margin-right: 0.25rem;
    padding: 0.25rem 0.5rem;
    font-weight: bolder;
    font-size: 0.875rem;
    transition:
      color 0.15s ease-in-out,
      background-color 0.15s ease-in-out,
      border-color 0.15s ease-in-out,
      box-shadow 0.15s ease-in-out;
  }
</style>
