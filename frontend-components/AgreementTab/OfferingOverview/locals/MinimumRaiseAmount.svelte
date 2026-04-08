<script lang="ts">
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import AgreementField from './AgreementField.svelte';
</script>

<AgreementField
  id="minimum-raise-amount"
  label="Target minimum"
  description="The minimum amount (in deal currency) of investments that you need"
  class="investment-amount"
  data-testid="agreement-minimum-raise-amount"
  bind:value={$offeringDetailsStore.minimum_raise_amount}
>
  <div slot="decoration" class="decoration">
    {$offeringDetailsStore.currency}
  </div>
</AgreementField>
