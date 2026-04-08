<script lang="ts">
  import TextArea from 'Components/Common/FormManager/TextArea.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {sendReview} from 'Store/deals/investors/BackgroundChecksStore';

  export let isOpen: boolean;
  export let close: Function;

  const maxLength = 1000;
  let message: string = '';

  const onSubmit = async () => {
    await sendReview('additional_docs_requested', message);
  };
</script>

<div class="container" data-testid="request-new-document-modal">
  <Modal
    centered
    {isOpen}
    {close}
    newLayout
    mediumContent
    hideAllDividers
    reduceSpace
  >
    <div slot="title" class="bold">
      <h5>Request document upload</h5>
      <p class="subtitle">
        Entity will be notified that further documents are required along with
        the message that you write below.
      </p>
    </div>
    <div slot="content">
      <h6>Message</h6>
      <TextArea
        name="review-message"
        {maxLength}
        bind:value={message}
        rows={6}
        isFocused={false}
        placeholder="Enter your message here..."
      />
    </div>
    <div slot="footer" class="w-100">
      <button
        class="btn btn-primary submit-button"
        on:click={onSubmit}
        data-testid="modal-submit-button"
      >
        Request document upload
      </button>
    </div>
  </Modal>
</div>

<style lang="scss">
  .subtitle {
    color: #667085;
    font-size: 0.85rem;
    font-weight: 400;
    line-height: 1.2rem;
    word-wrap: break-word;
  }

  .submit-button {
    width: 100%;
    display: inline-flex;
    justify-content: center;
    align-items: center;
  }
</style>
