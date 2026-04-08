<script lang="ts">
  import printJS from 'print-js-updated';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {paymentInfoStore} from 'Store/ibex/checkouts/paymentInfoStore';
  import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import type {PaymentMethod} from 'Types/payments/paymentMethod';
  import PaymentInstructions from 'Components/PaymentInstructions/PaymentInstructions.svelte';

  export let setModalOpen: Function;
  export let isOpen: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let instructions: any;
  export let paymentMethod: PaymentMethod;

  const closeModal = () => {
    setModalOpen(false);
  };

  let instructionsBlock: HTMLElement;
</script>

<Modal
  {isOpen}
  centered
  close={closeModal}
  showClose={false}
  id="print-payment-instruction"
  data-testid="print-payment-instruction-modal"
>
  <PaymentInstructions
    {instructions}
    paymentInfo={$paymentInfoStore}
    {paymentMethod}
    investorName={$investor?.name}
    dealTitle={$deal?.title}
    bind:instructionsBlock
    slot="content"
  />

  <div slot="footer" data-testid="print-instructions-footer">
    <div class="text-right">
      <button
        type="button"
        class="btn btn-outline-primary cancel-button"
        on:click|preventDefault={closeModal}
        data-testid="print-instructions-cancel"
      >
        Cancel
      </button>
      <button
        type="button"
        class="btn btn-primary submit-button"
        on:click|preventDefault={() =>
          printJS({printable: instructionsBlock, type: 'html'})}
        data-testid="print-instructions-submit"
      >
        Print
      </button>
    </div>
  </div>
</Modal>
