<script lang="ts">
  import type {ChequeInstructions} from 'Types/payments/fundingInstructions';
  import type {PaymentInfo} from 'Store/ibex/checkouts/paymentInfoStore';

  export let instructions: ChequeInstructions;
  export let paymentInfo: PaymentInfo;
</script>

<span class="text-muted">
  Pay to the order of: {paymentInfo.companyName}
</span>
<br />
<span class="text-muted">
  Memo: {instructions?.accountNumber}
</span>
<br />
<span class="text-muted">
  Mailing address: {instructions?.mailingAddress}
</span>
