<script lang="ts">
  import printJS from 'print-js-updated';
  import {onMount} from 'svelte';
  import {getPaymentInfo} from 'Utility/deals/investors/paymentInfo/getPaymentInfo';
  import {getFundingInstructions} from 'Store/payments/fundingInstructionsStore';
  import type {PaymentInfo} from 'Store/ibex/checkouts/paymentInfoStore';
  import type {WireInstructions} from 'Types/payments/fundingInstructions';
  import {StripeWire} from 'Types/payments/paymentMethod';
  import PaymentInstructions from 'Components/PaymentInstructions/PaymentInstructions.svelte';

  export let dealId: number;
  export let investorId: number;
  export let investorName: string;
  export let dealTitle: string;

  let instructions: WireInstructions;
  let paymentInfo: PaymentInfo;
  let instructionsBlock: HTMLElement;
  let isLoading: boolean = true;

  onMount(async () => {
    isLoading = true;

    instructions = await getFundingInstructions(dealId, investorId, StripeWire);
    paymentInfo = await getPaymentInfo(dealId, investorId);

    isLoading = false;
  });
</script>

<button
  type="button"
  class="btn btn-primary btn-sm express-button"
  disabled={isLoading}
  on:click|preventDefault={() =>
    printJS({printable: instructionsBlock, type: 'html'})}
>
  Download Wire Instructions
</button>

{#if !isLoading}
  <div class="d-none">
    <PaymentInstructions
      {instructions}
      {paymentInfo}
      paymentMethod={StripeWire}
      {investorName}
      {dealTitle}
      bind:instructionsBlock
    />
  </div>
{/if}

<style>
  .express-button {
    margin-left: 0.2rem;
  }
</style>
