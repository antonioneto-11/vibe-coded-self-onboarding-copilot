<script lang="ts">
  import type {WireInstructions} from 'Types/payments/fundingInstructions';
  import type {PaymentInfo} from 'Store/ibex/checkouts/paymentInfoStore';

  export let instructions: WireInstructions;
  export let paymentInfo: PaymentInfo;
  export let investorName: string;
  export let dealTitle: string;
</script>

<span class="text-muted"> Note: </span>
<br />
<br />
<span class="text-muted">
  - This wire is going to a USD bank account domiciled in the United States.
</span>
<br />
<span class="text-muted">
  - This is a unique 17-digit account number ({instructions?.accountNumber})
  that is associated with {investorName}'s investment in {dealTitle}, for the
  amount of {paymentInfo.balance}
  {paymentInfo.currency}.
</span>
<br />
<span class="text-muted">
  - Please be careful when inputting the unique account number. Contact your
  bank or wire transfer service if you need assistance. Wire payments with
  missing or inaccurate information could be delayed or returned by the
  beneficiary's bank.
</span>
<br />
<span class="text-muted">
  - Domestic US wire transfers do <strong>not</strong> require the SWIFT code. Domestic
  US wire transfers can be sent using only the routing and account numbers provided.
</span>
<br />
<span class="text-muted">
  - International investors do not need to include FFC information. SWIFT code,
  beneficiary information and account number is sufficient.
</span>
<br />
<span class="text-muted">
  - The amount below includes an administrative fee of {paymentInfo.ancillaryFee}
  {paymentInfo.currency} charged by the issuer.
</span>

<br />
<br />
<span class="text-muted">
  Beneficiary name: {instructions?.beneficiaryName}
</span>
<br />
<span class="text-muted">
  Beneficiary address: {instructions?.beneficiaryAddress}
</span>
<br />
<span class="text-muted">
  Bank name: {instructions?.bankName}
</span>
<br />
<span class="text-muted">
  Bank address: {instructions?.bankAddress}
</span>
<br />
<span class="text-muted">
  Account number: {instructions?.accountNumber}
</span>
<br />
<span class="text-muted">
  Swift code: {instructions?.swiftCode}
</span>
<br />
<span class="text-muted">
  ABA routing: {instructions?.abaRouting}
</span>
