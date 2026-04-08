<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Table from 'Components/Common/Table/Table.svelte';
  import type {PaymentInfo} from 'Store/ibex/checkouts/paymentInfoStore';

  const dispatch = createEventDispatcher<{
    closePaymentSummary: {submit: boolean};
  }>();

  export let isOpen: boolean;
  export let paymentSummary: PaymentInfo;
  export let isLoading: boolean;

  const closeModal = () => {
    dispatch('closePaymentSummary', {submit: false});
  };

  const submitPayment = () => {
    dispatch('closePaymentSummary', {submit: true});
  };
</script>

<Modal
  {isOpen}
  centered
  close={closeModal}
  showClose={false}
  id="payment-summary"
>
  <h5 slot="title" data-testid="payment-summary-title">
    <i class="fas fa-fw fa-university" />
    Pay by Bank-to-Bank
  </h5>
  <div slot="content" data-testid="payment-summary-content">
    <form id="payment-summary-form">
      <Table class="table-sm">
        <tr>
          <td>Purchase Amount</td>
          <td data-testid="payment-summary-purchase-amount"
            >{paymentSummary.outstandingInvestment}</td
          >
        </tr>
        <tr>
          <td>{`${paymentSummary.companyName} Fees`}</td>
          <td data-testid="payment-summary-fee"
            >{paymentSummary.ancillaryFee}</td
          >
        </tr>
        <tr>
          <td>Total</td>
          <td data-testid="payment-summary-total">{paymentSummary.balance}</td>
        </tr>
      </Table>
    </form>
  </div>
  <div slot="footer" data-testid="payment-summary-footer">
    <div class="text-right">
      <button
        type="button"
        class="btn btn-outline-primary cancel-button"
        on:click|preventDefault={closeModal}
        data-testid="payment-summary-cancel"
      >
        Cancel
      </button>
      <button
        type="button"
        class="btn btn-primary submit-button"
        on:click|preventDefault={submitPayment}
        data-testid="payment-summary-submit"
      >
        {#if isLoading}
          <span
            class="spinner-border spinner-border-sm"
            role="status"
            aria-hidden="true"
          />
        {:else}
          Submit
        {/if}
      </button>
    </div>
  </div>
</Modal>

<style lang="scss">
  #payment-summary-form {
    &:global(.table.shadow-sm) {
      box-shadow: none;
    }

    & td {
      text-align: right;
    }

    & tr:last-child {
      font-weight: 600;
      border-top: 0.2rem solid black;
    }
  }

  .cancel-button {
    color: var(--primary);
    border-color: var(--primary);

    &:hover,
    &:active {
      color: #fff;
      background-color: var(--primary);
      border-color: var(--primary);
    }

    &:focus,
    &:active:focus {
      box-shadow:
        0 0 0 0.2rem var(--primary-lighter),
        inset 0 3px 5px rgb(0 0 0 / 13%);
    }
  }
</style>
