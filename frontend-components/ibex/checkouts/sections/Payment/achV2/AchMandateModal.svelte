<script lang="ts">
  import type {CssColor} from 'Catalyst/utility/theme';
  import {whiteLabeling} from 'Store/WhiteLabelStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button} from 'Catalyst/components/Button';
  import Modal from 'Components/Common/Modal/Modal.svelte';

  export let isOpen: boolean;
  export let close: Function;

  $: brandColor = $whiteLabeling.primary_color as CssColor;

  const closeModal = () => {
    close(false);
  };

  const acceptMandate = () => {
    close(true);
  };
</script>

<Modal {isOpen} centered close={closeModal} showClose={false}>
  <h5 slot="title" data-testid="ach-mandate-modal-title">
    Bank-to-Bank Terms & Conditions
  </h5>

  <div slot="content">
    <p data-testid="ach-mandate-modal-text">
      By connecting your bank account, you authorize issuers to debit any
      amounts owed for purchases made via the DealMaker platform, pursuant to
      the individual terms of each purchase. DealMaker verifies your bank
      account details and accesses your balances to ensure there are sufficient
      funds to complete the purchase before initiating a bank-to-bank
      transaction. You may cancel this authorization at any time by providing
      notice to DealMaker within 30 (thirty) days.
    </p>

    <CatalystApp {brandColor}>
      <Button
        data-testid="ach-mandate-modal-accept"
        on:click={acceptMandate}
        class="w-full"
        label="I agree"
      />

      <Button
        data-testid="ach-mandate-modal-cancel"
        on:click={closeModal}
        class="w-full mt-2"
        label="Cancel"
        style="tonal"
      />
    </CatalystApp>
  </div>
</Modal>

<style lang="scss">
  p {
    font-weight: 400;
    font-size: 1rem;
    line-height: 1.5rem;
    color: var(--dm-text-secondary-color, var(--palettes-neutral-600, #595959));
  }
</style>
