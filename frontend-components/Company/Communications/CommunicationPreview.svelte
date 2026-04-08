<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import type {
    CommunicationResources,
    Communication,
  } from 'Store/engage/issuer/CompanyCommunicationsStore';
  import type {SvelteComponentTyped} from 'svelte';
  import {getHtmlContent} from 'Utility/companies/communications/emailEditor';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {stepStore} from 'Store/engage/issuer/CompanyCommunicationsStore';

  export let communication: CommunicationResources | Communication;
  export let isOpen: boolean = false;
  export let stepContext: boolean = false;

  let communicationContent: string = '';
  let modalEl: SvelteComponentTyped;

  const getCommunicationContent = async (): Promise<void> => {
    if (communication.htmlContent) {
      communicationContent = communication.htmlContent;
    } else {
      communicationContent = await getHtmlContent(communication.id);
    }
  };

  const toggleModal = (state: boolean): void => {
    isOpen = state;
  };

  $: {
    if (!stepContext) {
      if (communication && communication.jsonEmail) {
        stepStore.set('compose_email');
      } else {
        stepStore.set('post_news_feed');
      }
    }
  }
</script>

<div class="communication-preview-container">
  <Modal
    centered
    large
    {isOpen}
    close={() => toggleModal(false)}
    id="communicationPreviewModal"
    class="text-left"
    bind:this={modalEl}
  >
    <div slot="title" class="title-container">
      <h4
        class="modal-title text-ellipsis font-weight-bold"
        id="modalTitle"
        data-testid="title-modal"
      >
        {communication?.title ? communication.title : 'No title'}
      </h4>
    </div>
    <div slot="content">
      <div class={$$props.class}>
        {#await getCommunicationContent()}
          <Spinner />
        {:then}
          <div data-testId="communication-content">
            {@html communicationContent}
          </div>
        {/await}
      </div>
    </div>
  </Modal>
</div>

<svelte:head>
  <style>
    @import '../../Common/TextEditor/css/quill.snow.css';
  </style>
</svelte:head>

<style lang="scss">
  .communication-preview-container {
    display: inline-block;

    & :global(.ql-editor) {
      white-space: unset;
    }

    & :global(.spinner-container) {
      min-height: 40vh;
    }
  }

  .icon-container {
    color: var(--primary);
  }

  .title-container {
    overflow: hidden;

    & .text-ellipsis {
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
</style>
