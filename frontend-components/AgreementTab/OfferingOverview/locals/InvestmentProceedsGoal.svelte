<script lang="ts">
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import AgreementField from './AgreementField.svelte';
</script>

<AgreementField
  label="Total investment proceeds"
  description="The maximum amount of investments (in deal currency) that you are raising"
  class="investment-amount"
  data-testid="agreement-investment-proceeds-goal"
  bind:value={$offeringDetailsStore.investment_proceeds_goal}
>
  <div slot="decoration" class="decoration">
    {$offeringDetailsStore.currency}
  </div>
</AgreementField>
