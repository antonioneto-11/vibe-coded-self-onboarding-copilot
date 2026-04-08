<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {deal} from 'Store/ibex/checkouts/investorCheckoutStore';
  import type {AdditionalDocument} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';
  import {apiGetAdditionalDocumentAttachmentUrl} from 'Utility/investorFlow/investorFlowAPI';
  import {alerts} from 'Store/globalStore';

  export let isOpen: boolean = false;
  export let documents: AdditionalDocument[] = [];
  export let investorId: number;

  const toggleModal = async (state: boolean): Promise<void> => {
    isOpen = state;
  };

  const loadDocumentUrl = async (document: AdditionalDocument) => {
    const getUrl = async () => {
      if ($embeddedWebComponent) {
        try {
          const response = await apiGetAdditionalDocumentAttachmentUrl(
            investorId,
            document.id
          );
          return response;
        } catch (error) {
          alerts.add('danger', error.message, true, true);
          isOpen = false;
          return null;
        }
      }
      return document.url;
    };

    const documentUrl = await getUrl();
    if (documentUrl) {
      window.open(documentUrl, '_blank');
    }
  };
</script>

<Modal
  centered
  bind:isOpen
  close={() => toggleModal(false)}
  id="additional-documents-modal"
  data-testId="additional-documents-modal"
  class="text-left"
  large
>
  <div slot="title">
    <div class="modal-title">Additional Documents for {$deal.title}</div>
  </div>

  <div slot="content">
    <p class="modal-text">
      Additional materials provided for your information.
    </p>
    <div class="document-container">
      {#each documents as document}
        <button
          class="document"
          on:click={() => loadDocumentUrl(document)}
          type="button"
        >
          <h5 class="mb-0">{document.filename}</h5>
          <hr class="my-1" />
          <span class="document-description">{document.description}</span>
        </button>
      {/each}
    </div>
  </div>
</Modal>

<style lang="postcss">
  .modal-title {
    font-weight: 500;
    font-size: 1.125rem;
    line-height: 1.75rem;
    color: #101828;
  }

  .modal-text {
    display: block;
    margin-bottom: 1.5rem;
  }

  .document {
    position: relative;
    display: block;
    padding: 0.75rem 1.25rem;
    background-color: #fff;
    border: 0.065rem solid rgba(0, 0, 0, 0.125);
    border-top: 0;
    border-left: 0;
    border-right: 0;
    width: 100%;
    color: #353331;
    text-decoration: none;
    text-align: left;

    &:hover {
      color: #353331;
      text-decoration: none;
      background-color: #f3f2f2;
    }
  }

  .document-description {
    font-size: 0.75rem;
  }

  .document-container {
    overflow-y: scroll;
    max-height: 11.25rem;
  }
</style>
