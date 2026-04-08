<script lang="ts">
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import PriceInput from './PriceInput.svelte';

  const currencies: string[] = $offeringDetailsStore.currencies;
</script>

<PriceInput
  id="secondary_preset_amount"
  name="secondary_preset_amount"
  label="Secondary purchase option"
  description="If you don’t want any secondary option, please leave this field empty"
  bind:value={$offeringDetailsStore.secondary_preset_amount}
  data-testid="secondary_preset_amount"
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
</PriceInput>

<style lang="scss">
  :global(#secondary_preset_amount) {
    border-left: 0;
    border-radius: 0 4px 4px 0;
  }

  .select-currency {
    align-self: flex-start;
  }
</style>
