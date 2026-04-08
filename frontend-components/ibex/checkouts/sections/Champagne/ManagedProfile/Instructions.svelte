<script lang="ts">
  import type {WireInstructions} from 'Types/payments/fundingInstructions';
  import {StripeWire} from 'Types/payments/paymentMethod';

  import {getInvestor} from 'Utility/deals/investors/getInvestor';
  import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {getFundingInstructions} from 'Store/payments/fundingInstructionsStore';

  import PrintPaymentInstructions from 'Components/ibex/checkouts/sections/Payment/PrintPaymentInstructions.svelte';
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import Button from 'Components/Common/Form/Button.svelte';

  let isModalOpen: boolean = false;

  let instructions: WireInstructions;
  let subscriptionUrl = null;

  const setModalOpen = (open: boolean) => {
    isModalOpen = open;
  };

  const loadInstructions = async () => {
    getInvestor($deal.id, $investor.id).then(investor => {
      subscriptionUrl = investor.subscriptionAgreement.url;
    });

    instructions = await getFundingInstructions(
      $deal.id,
      $investor.id,
      StripeWire
    );
  };
</script>

<div class="instructions" data-testid="managed-profile-instructions">
  <p class="instructions-text">
    Additionally, you can also download the instructions below and share it with
    your representative manually via email.
  </p>
  {#await loadInstructions()}
    <div class="loading-spinner-wrapper">
      <LoadingSpinner addMargin={false} />
    </div>
  {:then}
    <Button
      on:click={() => setModalOpen(true)}
      type="button"
      id="download-instructions"
      class="btn-primary btn-light btn-block btn-download"
      label="Download instructions"
    />

    <a
      class="mt-1 btn btn-primary btn-light btn-block btn-download"
      href={subscriptionUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-testId="button-download-agreement"
    >
      Download agreement
    </a>
  {/await}
</div>

<div class="modal-wrapper" data-testid="managed-profile-instructions-modal">
  <PrintPaymentInstructions
    isOpen={isModalOpen}
    {setModalOpen}
    {instructions}
    paymentMethod={StripeWire}
  />
</div>

<style lang="postcss">
  .instructions {
    padding: 1rem;
    border-radius: 0.65rem;
    border: solid 1px var(--palettes-neutral-175, #ceccca);
    margin-bottom: 1.5rem;

    & :global(.btn-download) {
      border: 1px solid var(--palettes-neutral-150, #d0d5dd);
      border-radius: 4px;
      background-color: var(--palettes-neutral-0, #ffffff);
      color: var(--dm-text-primary-color, var(--palettes-neutral-900, #101828));

      &:hover {
        background-color: var(--palettes-neutral-25, #f5f7f9);
        color: var(--dm-text-primary-color, #101828);
      }
    }
  }

  .instructions-text {
    color: var(--dm-text-secondary-color, var(--palettes-neutral-700, #475467));
    font-size: 0.875rem;
    margin-bottom: 1rem;
    font-weight: 400;
  }

  .loading-spinner-wrapper {
    margin: 1.25rem 0 0.25rem 0;
  }

  .modal-wrapper {
    text-align: left;
  }
</style>
