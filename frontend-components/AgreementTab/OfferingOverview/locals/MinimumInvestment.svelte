<script lang="ts">
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import AgreementField from './AgreementField.svelte';
</script>

<AgreementField
  label="Minimum investment"
  description="The minimum amount (in deal currency) that an investor can invest"
  class="investment-amount"
  data-testid="agreement-minimum-investment-amount"
  bind:value={$offeringDetailsStore.minimum_investment_amount}
>
  <div slot="decoration" class="decoration">
    {$offeringDetailsStore.currency}
  </div>
</AgreementField>
