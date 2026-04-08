<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {
    deal,
    generateAgreement,
    investor,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import Spinner from 'Components/Common/Spinner.svelte';
  import AgreementDocument from './AgreementDocument.svelte';
  import type {AgreementSignature} from 'Utility/investorCheckout/termsAndConditions';
  import {generateAgreementDocument} from 'Utility/investorCheckout/termsAndConditions';

  export let isOpen: boolean = false;
  export let isDocumentSigned: boolean;

  let generateIframe: boolean = false;
  let signature: AgreementSignature;

  const toggleModal = async (state: boolean): Promise<void> => {
    isOpen = state;
  };

  const setAgreementDocument = async (): Promise<void> => {
    const agreement = await generateAgreementDocument($deal, $investor.id);
    signature = {
      ...signature,
      dropboxSignClientId: agreement.dropboxSignClientId,
      embeddedUrl: agreement.embeddedUrl,
    };
  };

  $: {
    if (isOpen) {
      generateIframe = true;
    }
  }

  $: $generateAgreement = isOpen;
</script>

<Modal
  centered
  large
  bind:isOpen
  close={() => toggleModal(false)}
  id="agreementModal"
  data-testId="agreement-modal"
  class="text-left"
  newLayout
  largeContent
>
  <div slot="title">
    <div class="modal-title">Sign your agreement</div>
  </div>

  <div slot="content">
    {#if generateIframe}
      <div class="iframe-container">
        {#await setAgreementDocument()}
          <Spinner />
        {:then}
          <AgreementDocument
            dropboxSignClientId={signature.dropboxSignClientId}
            embeddedUrl={signature.embeddedUrl}
            closeModal={() => toggleModal(false)}
            bind:isDocumentSigned
          />
        {/await}
      </div>
    {/if}
  </div>
</Modal>

<style lang="postcss">
  .modal-title {
    font-weight: 500;
    font-size: 1.125rem;
    line-height: 1.75rem;
    color: #101828;
  }
</style>
