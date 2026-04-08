<script lang="ts">
  import AmountForm from 'Components/ibex/checkouts/sections/InvestmentAmount/AmountForm.svelte';
  import {Modal} from 'Catalyst/components/Modal';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button as CatalystButton} from 'Catalyst/components/Button';
  import {whiteLabeling} from 'Store/WhiteLabelStore';
  import type {CssColor} from 'Catalyst/utility/theme';
  import {investorIncentivePlan} from 'Store/deals/investors/incentivePlanStore';
  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  export let isOpen: boolean;
  export let currency: string;
  export let minimumInvestment: number;
  export let maximumInvestment: number;
  export let pricePerSecurity: number;
  export let lessThanMin: boolean;
  export let isModified: boolean;
  export let moreThanMax: boolean;
  export let disableContinue: boolean;
  export let isLoading: boolean;
  export let onConfirm: () => void;
  export let onClose: () => void;

  $: brandColor = $whiteLabeling.primary_color as CssColor;
  $: hasPerk =
    $investorIncentivePlan?.[$investor?.id]?.saved_investment_amount > 0;

  $: modalDescription = hasPerk
    ? 'You are eligible to receive a perk! Your investment has changed slightly to account for this. Confirm your investment amount and continue.'
    : 'The selected investor profile is not eligible for a perk that was previously applied this investment. Your investment has changed slightly to account for this. Confirm your investment amount and continue.';
</script>

<CatalystApp
  brandColors={[
    {
      key: 'brand-color',
      value: brandColor,
    },
  ]}
>
  <Modal
    title="Confirm investment amount"
    open={isOpen}
    size="sm"
    on:close={onClose}
  >
    <div class="pt-4 px-4" slot="body">
      <p class="mb-4">
        {modalDescription}
      </p>
      <AmountForm
        {currency}
        {minimumInvestment}
        {maximumInvestment}
        {pricePerSecurity}
        bind:lessThanMin
        bind:isModified
        bind:moreThanMax
      />
    </div>
    <div slot="footer">
      <CatalystButton
        size="md"
        disabled={disableContinue || isLoading}
        on:click={onConfirm}
      >
        Confirm
      </CatalystButton>
    </div>
  </Modal>
</CatalystApp>
