<script lang="ts">
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import AgreementField from './AgreementField.svelte';
</script>

<AgreementField
  label="Funding goal"
  description="The maximum amount (in deal currency) that you are raising"
  class="investment-amount"
  data-testid="agreement-funding-goal"
  bind:value={$offeringDetailsStore.funding_goal}
>
  <div slot="decoration" class="decoration">
    {$offeringDetailsStore.currency}
  </div>
</AgreementField>
