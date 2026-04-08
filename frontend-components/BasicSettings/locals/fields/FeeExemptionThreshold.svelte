<script lang="ts">
  import {ancillaryFeeSettingsStore} from '../ancillaryFeeSettingsStore';
  import AgreementField from 'Components/AgreementTab/OfferingOverview/locals/AgreementField.svelte';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';

  const currencies: string[] = $offeringDetailsStore.currencies;
</script>

<AgreementField
  id="fee-exemption-threshold"
  label="Fee exemption threshold (optional)"
  description="No fee will be applied if the purchase amount meets or exceeds this threshold."
  name="transaction_threshold_dollars"
  row
  bind:value={$ancillaryFeeSettingsStore.transaction_threshold}
  data-testid="fee-exemption-threshold"
>
  <select
    slot="decoration"
    class="select-currency decoration"
    bind:value={$offeringDetailsStore.currency}
  >
    {#each currencies as currency}
      <option value={currency}>
        {currency}
      </option>
    {/each}
  </select>
</AgreementField>

<style lang="scss">
  :global(#fee-exemption-threshold) {
    border-left: 0;
    border-radius: 0 4px 4px 0;
  }
</style>
