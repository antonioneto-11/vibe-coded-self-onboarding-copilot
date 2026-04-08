<script lang="ts">
  import {ancillaryFeeSettingsStore} from '../ancillaryFeeSettingsStore';
  import AgreementField from 'Components/AgreementTab/OfferingOverview/locals/AgreementField.svelte';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import {FeeType} from 'Utility/deals/settings/AncillaryFees';

  const currencies: string[] = $offeringDetailsStore.currencies;
</script>

{#if $ancillaryFeeSettingsStore.fee_type !== FeeType.Flat}
  <AgreementField
    id="maximum-fee"
    label="Maximum fee (optional)"
    row
    bind:value={$ancillaryFeeSettingsStore.fee_maximum}
    data-testid="maximum-fee"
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
{/if}

<style lang="scss">
  :global(#maximum-fee) {
    border-left: 0;
    border-radius: 0 4px 4px 0;
  }
</style>
