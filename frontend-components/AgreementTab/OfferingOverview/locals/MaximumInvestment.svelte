<script lang="ts">
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import AgreementField from './AgreementField.svelte';
</script>

<AgreementField
  label="Maximum investment"
  description="The maximum amount (in deal currency) that an investor can invest"
  class="investment-amount"
  data-testid="agreement-maximum-investment-amount"
  bind:value={$offeringDetailsStore.maximum_investment_amount}
>
  <div slot="decoration" class="decoration">
    {$offeringDetailsStore.currency}
  </div>
</AgreementField>
