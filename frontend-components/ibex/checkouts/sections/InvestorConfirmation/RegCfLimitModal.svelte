<script lang="ts">
  import Button from 'Components/Common/Form/Button.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {entityDisplayName} from 'Store/ibex/checkouts/profileStore';
  import {
    exceedsLegalLimit,
    limitModalContent,
  } from 'Utility/investorCheckout/investorConfirmation/regCfLimit';
  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';

  export let isOpen: boolean;
  export let close: Function;
  export let investmentLimit: number;
  export let isLoading: boolean = false;
  export let belowMinimum: boolean;

  const closeModal = () => {
    if (!isLoading) close(false);
  };

  const continueInvestment = () => {
    close(true);
  };

  $: allocatedAmountPresent = $investor?.allocated_amount > 0;
  $: modalContent = limitModalContent(
    investmentLimit,
    $entityDisplayName,
    allocatedAmountPresent,
    belowMinimum
  );
</script>

<Modal {isOpen} centered close={closeModal}>
  <h5 slot="title" data-testid="reg-cf-limit-modal-title">
    {modalContent.title}
  </h5>

  <div class="regcf-limit-modal-content" slot="content">
    <p data-testid="reg-cf-limit-modal-text">
      {modalContent.body}
    </p>

    {#if !exceedsLegalLimit(investmentLimit, allocatedAmountPresent, belowMinimum)}
      <Button
        label="Continue"
        {isLoading}
        class="btn submit-button"
        id="reg-cf-limit-continue"
        on:click={continueInvestment}
      />
    {/if}

    <Button
      label="Go Back"
      class="btn cancel-button"
      id="reg-cf-limit-cancel"
      on:click={closeModal}
    />
  </div>
</Modal>

<style lang="postcss">
  .regcf-limit-modal-content {
    & :global(button) {
      box-sizing: border-box;
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      padding: 0.625rem 1.125rem;
      width: 100%;
      border-radius: 4px;
      margin-bottom: 0.5rem;
    }

    & :global(.cancel-button) {
      border: 1px solid var(--dm-border-color, #d0d5dd);
      box-shadow: 0 1px 2px var(--dm-box-shadow-color, #1018280d);
      background: var(--dm-bg-primary-color, white);
      color: var(
        --dm-text-secondary-color,
        var(--palettes-neutral-700, #344054)
      );
    }
  }

  p {
    font-weight: 400;
    font-size: 1rem;
    line-height: 1.5rem;
    color: var(--dm-text-primary-color, var(--palettes-neutral-600, #475467));
    text-align: center;
  }

  :global(.modal-header) {
    border-bottom: 0;
    padding-bottom: 0.5rem;
  }
</style>
