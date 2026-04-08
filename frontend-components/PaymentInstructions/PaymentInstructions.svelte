<script lang="ts">
  import ChequePaymentInformation from 'Components/PaymentInstructions/PaymentInformation/Cheque.svelte';
  import WirePaymentInformation from 'Components/PaymentInstructions/PaymentInformation/Wire.svelte';
  import DmLogoLight from 'Components/Common/icons/DMLogoLight.svelte';
  import type {PaymentInfo} from 'Store/ibex/checkouts/paymentInfoStore';
  import type {PaymentMethod} from 'Types/payments/paymentMethod';
  import {Cheque, OfflineWire, StripeWire} from 'Types/payments/paymentMethod';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let instructions: any;
  export let paymentInfo: PaymentInfo;
  export let paymentMethod: PaymentMethod;
  export let instructionsBlock: HTMLElement;
  export let investorName: string;
  export let dealTitle: string;

  const paymentMethodName =
    paymentMethod === Cheque ? 'Check' : 'Wire Transfer';
</script>

<div
  bind:this={instructionsBlock}
  data-testid="print-payment-instruction-component"
>
  <DmLogoLight />
  <p class="text-muted">
    <strong> Payment instructions for {dealTitle} </strong>
  </p>
  <span class="text-muted"> {paymentMethodName} </span>
  <br />
  {#if paymentMethod === OfflineWire || paymentMethod === StripeWire}
    <WirePaymentInformation
      {instructions}
      {paymentInfo}
      {investorName}
      {dealTitle}
    />
  {:else if paymentMethod === Cheque}
    <ChequePaymentInformation {instructions} {paymentInfo} />
  {/if}
  <br />
  <span class="text-muted"> Amount: {paymentInfo.balance} </span>
  <br />
  <span class="text-muted"> Currency: {paymentInfo.currency} </span>
</div>
